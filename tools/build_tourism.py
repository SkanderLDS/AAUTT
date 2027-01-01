"""Write src/tourism/<country>.json from the site list and the fetched cache.

    python tools/build_tourism.py <cache-dir>

Inputs beside this file: sites.txt, intros.txt, curated.json (hand-picked lead photos),
overrides.json (photos to leave out, replacement names and texts), copy/<country>.txt (the
travel copy, "name|headline|text|headline_ar|text_ar") and
unsplash.json (hand-picked photos, which lead the gallery of their place). gallery.json, the
hand-checked final gallery of each place, is applied last.
"""
import json, os, re, sys, unicodedata
from fetch_tourism import read_sites, HERE

CACHE = sys.argv[1]
ROOT = os.path.dirname(HERE)
ORDER = ['cul', 'rel', 'arc', 'des', 'sea', 'nat', 'urb']
load = lambda *p: json.load(open(os.path.join(*p), encoding='utf-8'))
maybe = lambda name, default: load(CACHE, name) if os.path.exists(os.path.join(CACHE, name)) else default

en, ar, info = load(CACHE, 'en.json'), load(CACHE, 'ar.json'), load(CACHE, 'info.json')
searched = maybe('search.json', {})
curated = load(HERE, 'curated.json')
over = load(HERE, 'overrides.json') if os.path.exists(os.path.join(HERE, 'overrides.json')) else {}
stock = load(HERE, 'unsplash.json') if os.path.exists(os.path.join(HERE, 'unsplash.json')) else {}

BAD_NAME = re.compile(r'map|plan\b|flag|coat of|emblem|logo|seal\b|stamp|banknote|coin|diagram|chart|drawing|engraving|'
                      r'painting|lithograph|postcard|satellite|iss0|nasa|sentinel|landsat|portrait|president|minister|'
                      r'\b1[5-9]\d\d\b|soldier|army|military|war\b|protest|plaque|\bsign\b|panneau|astronaut|\bISS\d|'
                      r'\bUSMC\b|\bU\.?S\.? (Navy|Marine|Army|Air)|Marines|\b\d{6}-[A-Z]-[A-Z0-9]{5}-\d{3}|خريطة', re.I)
ARMED = re.compile(r'U\.?S\.? (Navy|Marine|Army|Air Force)|United States (Navy|Marine|Army|Air Force)|Sgt\.|Petty Officer|Lance Cpl|Airman', re.I)
FREE = re.compile(r'^(cc|public domain|pdm|fal|attribution)', re.I)
STOP = {'the', 'of', 'and', 'al', 'el', 'national', 'park', 'mosque', 'museum', 'old', 'city', 'great', 'lake', 'mount',
        'jebel', 'fort', 'temple', 'island', 'islands', 'church', 'grand', 'reserve', 'beach', 'oasis', 'desert', 'sea'}


def fold(s):
    return ''.join(c for c in unicodedata.normalize('NFKD', s.lower()) if not unicodedata.combining(c))


def tokens(title):
    return [t for t in re.findall(r'[a-z]{3,}', fold(title)) if t not in STOP]


def drop_parens(text, test):
    """Remove the bracketed asides (spellings, pronunciations) that test() matches."""
    out, depth, buf = [], 0, []
    for ch in text:
        if ch in '([':
            depth += 1
        if depth:
            buf.append(ch)
        else:
            out.append(ch)
        if ch in ')]' and depth:
            depth -= 1
            if not depth:
                piece = ''.join(buf)
                if not test(piece):
                    out.append(piece)
                buf = []
    out.extend(buf)
    text = ''.join(out)
    text = re.sub(r'\s+([,،.;:])', r'\1', text)
    text = re.sub(r'\(\s*\)', '', text)
    return re.sub(r'[ \t]{2,}', ' ', text).strip()


# sentences about war and territorial disputes do not belong on a tourism page
OFF_TOPIC = {'en': re.compile(r'civil war|invasion of|looted|war-damaged|destruction during|intense fighting|displaced|'
                              r'disputed territory|rebel.held|resistance|territorial dispute|occupied by Morocco|Polisario|Israeli-occupied|Iraqi invasion|Republic of Somaliland', re.I),
             'ar': re.compile('الحرب الأهلية|نهب|النازحين|المتنازع|المحتل|المستوطنين|داعش|تنظيم الدولة|القصف|مستوطنة|عسكرية|جمهورية أرض الصومال|دولة أرض الصومال')}


def lead_text(text, lang, target=460, limit=760):
    """The first few sentences of an article introduction."""
    if not text or 'may refer to' in text[:120]:
        return ''
    if lang == 'en':
        junk = lambda p: bool(re.search(r'[\u0250-\u02ff\u0370-\u1fff\u2100-\uffff\U00010000-\U0010ffff]|-[A-Z]{3,}|[A-Z]{3,}-|Arabic|French|romanized|Sumerian|'
                                        r'pronounced|listen|lit\.|Berber|Hebrew|Somali|Kurdish|Syriac|;', p))
    else:
        junk = lambda p: bool(re.search(r'[A-Za-zÀ-ɏ]', p) or OFF_TOPIC['ar'].search(p))
    text = drop_parens(text.split('\n==')[0].replace('\n', ' '), junk)
    parts = re.split(r'(?<=[.!؟])\s+(?=[A-Z\u0600-\u06ff"«])', text)
    out = ''
    for s in parts:
        if OFF_TOPIC[lang].search(s):
            continue
        # keep abbreviations (c. 2000, St. Paul, Mt. Sinai) with the sentence that follows
        joined = (out + ' ' + s).strip()
        short_end = re.search(r'(\b(St|Mt|c|ca|Dr|Lt|vs|approx|ق|م)\.)$', joined)
        if out and len(joined) > limit:
            break
        out = joined
        if len(out) >= target and not short_end:
            break
    if len(out) > limit:
        out = out[:limit].rsplit(' ', 1)[0].rstrip(',،;') + '…'
    return out


def good(name, m):
    return (m and m['mime'] == 'image/jpeg' and m['w'] >= 1800 and 1.1 <= m['w'] / m['h'] <= 2.7
            and FREE.match(m['l']) and not re.search(r'\b(nc|nd)\b', m['l'], re.I)
            and not BAD_NAME.search(name) and not ARMED.search(m['a']) and name not in over.get('exclude', []))


def score(name, m, lead, title):
    cat = m.get('cat', '')
    return (5 * ('Featured pictures' in cat) + 3 * ('Quality images' in cat) + ('Valued images' in cat)
            + 4 * (m['w'] >= 3840) + 2 * (m['w'] >= 2560) + 4 * (name == lead)
            + 2 * any(t in fold(name) for t in tokens(title)))


def author(text):
    m = re.match(r'No machine-readable author provided\.\s*(.+?) assumed', text)
    return m[1] if m else text


def web(url):
    """Links shown on the page are https or nothing."""
    url = re.sub(r'^(http:)?//', 'https://', url or '')
    return url if url.startswith('https://') else ''


def photo(name, m):
    return {'u': m['u'].split('?')[0], 'w': m['w'], 'f': name, 'a': author(m['a']), 'l': m['l'], 'lu': web(m['lu'])}


def photos(title, page, used, want):
    pool = {}
    lead = (page.get('lead') or '').replace('_', ' ')
    for f in ([lead] if lead else []) + page.get('images', [])[:60]:
        f = f.replace('_', ' ')
        if good(f, info.get(f)):
            pool[f] = info[f]
    for f, m in searched.get(title, {}).items():
        if good(f, m):
            pool.setdefault(f, m)
    ranked = sorted(pool, key=lambda f: -score(f, pool[f], lead, title))
    out = []
    for f in ranked:
        # skip near-identical shots from one series (same name apart from a number)
        stem = re.sub(r'[\d_\-()., ]+', '', fold(f))
        if f in used or stem in used:
            continue
        used.update((f, stem))
        out.append(photo(f, pool[f]))
        if len(out) == want:
            break
    return out


def travel_copy(country):
    path = os.path.join(HERE, 'copy', country + '.txt')
    out = {}
    if os.path.exists(path):
        for line in open(path, encoding='utf-8'):
            if line.strip():
                name, h_en, d_en, h_ar, d_ar = line.rstrip('\n').split('|')
                out[name] = {'h': [h_en, h_ar], 'd': [d_en, d_ar]}
    return out


def intros():
    out, country = {}, None
    for line in open(os.path.join(HERE, 'intros.txt'), encoding='utf-8'):
        line = line.strip()
        if line.startswith('=='):
            country = line[2:].strip()
        elif line:
            kind, e, a = line.split('|')
            out.setdefault(country, {})[kind] = [e, a]
    return out


def main():
    words, sites, out, report = intros(), read_sites(), {}, []
    wanted = []
    for country in dict.fromkeys(s[0] for s in sites):
        used, items, copy = set(), [], travel_copy(country)
        picked = dict(stock.get(country, {}))
        cards = curated.get(country, [])
        mine = [s for s in sites if s[0] == country]
        # hand-picked leads first, so no other site borrows them
        for _, _, idx, _ in mine:
            if idx is not None:
                f = cards[idx]['f']
                used.update((f, re.sub(r'[\d_\-()., ]+', '', fold(f))))
        for _, kind, idx, title in sorted(mine, key=lambda s: ORDER.index(s[1])):
            page = en.get(title) or {}
            card = cards[idx] if idx is not None else None
            arabic = page.get('ar')
            name = [card['n'][0] if card else re.sub(r' \(.*\)$|, (Tunisia|Algeria|Libya|Sudan|Oman|Yemen|Lebanon|Jordan|Somaliland)$',
                                                     '', page.get('title', title)),
                    card['n'][1] if card else re.sub(r' \(.*\)$', '', arabic or '')]
            if title in over.get('name', {}):
                name = over['name'][title]
            text = over.get('text', {}).get(title) or [lead_text(page.get('extract', ''), 'en'),
                                                       lead_text(ar.get(arabic, ''), 'ar')]
            written = copy.pop(name[0], None)
            if written:
                text = written['d']
            gallery = photos(title, page, used, 3 if card else 4)
            if card:
                gallery = [{**{k: card[k] for k in ('u', 'w', 'f', 'a', 'l')}, 'lu': web(card['lu'])}] + gallery
            if len(gallery) < 4 and title not in searched:
                wanted.append(title)
            # a new entry needs a picture, a text and both names
            if not card and not (gallery and text[0] and text[1] and name[1]):
                report.append(f'{country}/{kind} left out {title}: photo={bool(gallery)} en={bool(text[0])} ar={bool(text[1])}')
                continue
            gallery = [{'u': p['raw'], 'w': p['w'], 'a': p['a'], 'au': p['au']} for p in picked.pop(name[0], [])] + gallery
            item = {'k': kind, 'n': name, 'd': text, 'g': gallery}
            if card:
                item['h'] = card['d']
            if written:
                item['h'], item['own'] = written['h'], 1
            elif title in over.get('text', {}):
                item['own'] = 1
            if not written:
                report.append(f'{country}: no travel copy for {name[0]}')
            if page.get('coord'):
                item['c'] = [round(x, 4) for x in page['coord'][0]]
            if page.get('title'):
                item['s'] = [page['title'], arabic]
            items.append(item)
        report += [f'{country}: copy for unknown place {n}' for n in copy]
        report += [f'{country}: photo for unknown place {n}' for n in picked]
        kinds = [k for k in ORDER if any(i['k'] == k for i in items)]
        missing = [k for k in kinds if k not in words.get(country, {})]
        assert not missing, (country, missing)
        out[country] = {'intro': {k: words[country][k] for k in kinds}, 'sites': items}
    # galleries checked by eye replace the automatic ones
    chosen = load(HERE, 'gallery.json') if os.path.exists(os.path.join(HERE, 'gallery.json')) else {}
    for country, data in out.items():
        for item in data['sites']:
            item['g'] = chosen.get(country, {}).get(item['n'][0], item['g'])
    os.makedirs(os.path.join(ROOT, 'src', 'tourism'), exist_ok=True)
    for country, data in out.items():
        with open(os.path.join(ROOT, 'src', 'tourism', country + '.json'), 'w', encoding='utf-8', newline='\n') as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
    json.dump(wanted, open(os.path.join(CACHE, 'wanted.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    all_items = [i for d in out.values() for i in d['sites']]
    print(len(out), 'countries,', len(all_items), 'sites,', sum(len(i['g']) for i in all_items), 'photos')
    print('\n'.join(report))
    print('few photos:', [f"{c}:{i['n'][0]}({len(i['g'])})" for c, d in out.items() for i in d['sites'] if len(i['g']) < 3])


if __name__ == '__main__':
    main()
