"""Collect text, coordinates and photo candidates for every site in sites.txt.

    python tools/fetch_tourism.py <cache-dir>

Results are cached as JSON in <cache-dir>; delete a file there to fetch it again.
Requests are spaced out and Retry-After is honoured.
"""
import json, os, re, sys, time, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = sys.argv[1]
os.makedirs(CACHE, exist_ok=True)
UA = 'tourism-site-build/1.0 (static site content script)'
EN = 'https://en.wikipedia.org/w/api.php'
AR = 'https://ar.wikipedia.org/w/api.php'
COMMONS = 'https://commons.wikimedia.org/w/api.php'


def call(api, params, pause=1.5):
    params = {'format': 'json', 'formatversion': '2', 'action': 'query', **params}
    url = api + '?' + urllib.parse.urlencode(params)
    for attempt in range(6):
        time.sleep(pause)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60) as r:
                data = json.load(r)
        except urllib.error.HTTPError as e:
            wait = int(e.headers.get('Retry-After') or 20 * (attempt + 1))
            print('HTTP', e.code, 'waiting', wait, flush=True)
            time.sleep(min(wait, 180))
            continue
        except Exception as e:
            print('retry', e, flush=True)
            time.sleep(10 * (attempt + 1))
            continue
        if 'error' in data:
            print('api error', data['error'].get('code'), flush=True)
            time.sleep(20 * (attempt + 1))
            continue
        return data
    raise SystemExit('giving up: ' + url[:200])


def pages(api, params):
    """Run a query to the end of its continuations and merge the pages."""
    merged, renames, cont = {}, {}, {}
    while True:
        data = call(api, dict(params, **cont))
        q = data.get('query', {})
        for key in ('normalized', 'redirects'):
            for item in q.get(key, []):
                renames[item['from']] = item['to']
        for p in q.get('pages', []):
            old = merged.setdefault(p['title'], {})
            for k, v in p.items():
                if isinstance(v, list):
                    old.setdefault(k, []).extend(v)
                else:
                    old[k] = v
        if 'continue' not in data:
            return merged, renames
        cont = data['continue']


def resolve(title, renames):
    for _ in range(4):
        if title not in renames:
            break
        title = renames[title]
    return title


def chunks(seq, n):
    for i in range(0, len(seq), n):
        yield seq[i:i + n]


def cached(name, keys, make):
    """Fetch only the keys that are not in the cache yet."""
    path = os.path.join(CACHE, name + '.json')
    value = json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {}
    todo = [k for k in keys if k not in value]
    if todo:
        value.update(make(todo))
        json.dump(value, open(path, 'w', encoding='utf-8'), ensure_ascii=False)
    return value


def read_sites():
    """[(country, type, card-index-or-None, title)]"""
    out, country = [], None
    for line in open(os.path.join(HERE, 'sites.txt'), encoding='utf-8'):
        line = line.strip()
        if line.startswith('=='):
            country = line[2:].strip()
        elif line:
            kind, rest = line.split(':', 1)
            for part in rest.split(';'):
                m = re.match(r'^(?:#(\d+)=)?(.+)$', part.strip())
                out.append((country, kind.strip(), int(m[1]) if m[1] else None, m[2].strip()))
    return out


def fetch_en(titles):
    out = {}
    for n, batch in enumerate(chunks(titles, 20)):
        got, renames = pages(EN, {'titles': '|'.join(batch), 'redirects': 1,
                                  'prop': 'extracts|langlinks|coordinates|pageimages|images',
                                  'exintro': 1, 'explaintext': 1, 'exlimit': 20, 'lllang': 'ar', 'lllimit': 500,
                                  'colimit': 500, 'piprop': 'name', 'pilimit': 50, 'imlimit': 500})
        for t in batch:
            p = got.get(resolve(t, renames), {})
            out[t] = None if not p or p.get('missing') else {
                'title': p['title'],
                'extract': p.get('extract', ''),
                'ar': (p.get('langlinks') or [{}])[0].get('title'),
                'coord': [[c['lat'], c['lon']] for c in p.get('coordinates', [])][:1],
                'lead': p.get('pageimage'),
                'images': [i['title'][5:] for i in p.get('images', []) if re.search(r'\.jpe?g$', i['title'], re.I)],
            }
        print('en', n + 1, flush=True)
    return out


def fetch_ar(titles):
    out = {}
    for n, batch in enumerate(chunks(titles, 20)):
        got, renames = pages(AR, {'titles': '|'.join(batch), 'redirects': 1, 'prop': 'extracts',
                                  'exintro': 1, 'explaintext': 1, 'exlimit': 20})
        for t in batch:
            out[t] = got.get(resolve(t, renames), {}).get('extract', '')
        print('ar', n + 1, flush=True)
    return out


INFO = {'prop': 'imageinfo', 'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': 500,
        'iiextmetadatafilter': 'LicenseShortName|LicenseUrl|Artist|Categories'}


def info_of(p):
    ii = (p.get('imageinfo') or [None])[0]
    if not ii or not ii.get('thumburl'):
        return None
    m = ii.get('extmetadata', {})
    val = lambda k: m.get(k, {}).get('value', '')
    return {'u': ii['thumburl'], 'w': ii['width'], 'h': ii['height'], 'mime': ii['mime'],
            'l': val('LicenseShortName'), 'lu': val('LicenseUrl'),
            'a': re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', val('Artist'))).strip()[:80],
            'cat': val('Categories')[:600]}


def fetch_info(files):
    out = {}
    for n, batch in enumerate(chunks(files, 40)):
        got, renames = pages(COMMONS, dict(INFO, titles='|'.join('File:' + f for f in batch)))
        for f in batch:
            out[f] = info_of(got.get(resolve('File:' + f, renames), {}))
        print('info', n + 1, 'of', (len(files) + 39) // 40, flush=True)
    return out


def commons_categories(titles):
    """{article title: its Commons category}, from Wikidata."""
    items = {}
    for batch in chunks(titles, 40):
        got, renames = pages(EN, {'titles': '|'.join(batch), 'redirects': 1, 'prop': 'pageprops', 'ppprop': 'wikibase_item'})
        for title in batch:
            item = got.get(resolve(title, renames), {}).get('pageprops', {}).get('wikibase_item')
            if item:
                items[title] = item
    out = {}
    for batch in chunks(sorted(set(items.values())), 40):
        data = call('https://www.wikidata.org/w/api.php',
                    {'action': 'wbgetentities', 'ids': '|'.join(batch), 'props': 'claims'}, pause=3)
        for item, ent in data.get('entities', {}).items():
            claim = ent.get('claims', {}).get('P373')
            if claim:
                out[item] = claim[0]['mainsnak']['datavalue']['value']
    return {title: out[item] for title, item in items.items() if item in out}


def category_files(category):
    """Photos filed directly in one Commons category."""
    data = call(COMMONS, dict(INFO, generator='categorymembers', gcmtitle='Category:' + category,
                              gcmtype='file', gcmlimit=50))
    found = {}
    for p in data.get('query', {}).get('pages', []):
        info = info_of(p)
        if info:
            found[p['title'][5:]] = info
    return found


def fetch_clips(files):
    """The playable versions Commons actually holds for each clip."""
    out = {}
    for n, batch in enumerate(chunks(files, 40)):
        got, renames = pages(COMMONS, {'titles': '|'.join('File:' + f for f in batch), 'prop': 'videoinfo',
                                       'viprop': 'derivatives|extmetadata', 'viextmetadatafilter': 'Artist'})
        for f in batch:
            vi = (got.get(resolve('File:' + f, renames), {}).get('videoinfo') or [{}])[0]
            artist = vi.get('extmetadata', {}).get('Artist', {}).get('value', '')
            out[f] = {'a': re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', artist)).strip()[:80],
                      'v': [{'src': d['src'], 'type': d.get('type', ''), 'h': d.get('height', 0)} for d in vi.get('derivatives', [])]}
        print('clips', n + 1, 'of', (len(files) + 39) // 40, flush=True)
    return out


def all_clips():
    catalog = json.load(open(os.path.join(HERE, '..', 'media-catalog', 'catalog.json'), encoding='utf-8'))['countries']
    files = sorted({v['id'][5:] for c in catalog.values() for v in c['videos']['wikimedia_commons']
                    if 3 <= (v.get('duration_s') or 0) <= 120})
    cached('clips', files, fetch_clips)


def search_all():
    """More photos, from Commons categories, for the sites build_tourism.py listed as short of them."""
    wanted = json.load(open(os.path.join(CACHE, 'wanted.json'), encoding='utf-8'))
    path = os.path.join(CACHE, 'search.json')
    found = json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {}
    todo = [t for t in wanted if t not in found]
    names = commons_categories(todo)
    for n, title in enumerate(todo):
        category = names.get(title) or re.sub(r' \(.*\)$', '', title)
        found[title] = category_files(category)
        json.dump(found, open(path, 'w', encoding='utf-8'), ensure_ascii=False)
        print('category', n + 1, 'of', len(todo), title, len(found[title]), flush=True)


if __name__ == '__main__':
    if sys.argv[2:] == ['clips']:
        all_clips()
        sys.exit()
    if sys.argv[2:] == ['search']:
        search_all()
        sys.exit()
    sites = read_sites()
    titles = sorted({s[3] for s in sites})
    print(len(sites), 'entries,', len(titles), 'articles', flush=True)
    en = cached('en', titles, fetch_en)
    print('missing:', [t for t in titles if not en.get(t)], flush=True)
    cached('ar', sorted({v['ar'] for v in en.values() if v and v['ar']}), fetch_ar)
    files = sorted({f.replace('_', ' ') for v in en.values() if v
                    for f in ([v['lead']] if v['lead'] else []) + v['images'][:60]})
    print(len(files), 'article files', flush=True)
    cached('info', files, fetch_info)
    print('done', flush=True)
