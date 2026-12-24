"""Search Unsplash for the places listed in unsplash_queries.txt.

    python tools/fetch_unsplash.py <cache-dir>          search
    python tools/fetch_unsplash.py <cache-dir> track    report the photos in unsplash.json
                                                        as used, which Unsplash requires

The access key is read from the UNSPLASH_ACCESS_KEY environment variable and is never
written anywhere. Answers are cached, so a second run only asks for what is missing.
A new key allows 50 requests an hour: the script stops before the limit.
"""
import json, os, re, sys, urllib.error, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
API = 'https://api.unsplash.com'


def call(url):
    """One API request. Returns (answer, requests left this hour)."""
    req = urllib.request.Request(url, headers={'Authorization': 'Client-ID ' + os.environ['UNSPLASH_ACCESS_KEY'],
                                               'Accept-Version': 'v1', 'User-Agent': 'tourism-site-build/1.0'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r), int(r.headers.get('X-Ratelimit-Remaining', 0))


def queries():
    for line in open(os.path.join(HERE, 'unsplash_queries.txt'), encoding='utf-8'):
        if line.strip():
            yield line.strip().split('|')


def slim(p):
    return {'id': p['id'], 'w': p['width'], 'h': p['height'], 'raw': p['urls']['raw'],
            'text': ' / '.join(filter(None, (p.get('description'), p.get('alt_description')))),
            'a': p['user']['name'], 'au': p['user']['links']['html'],
            'page': p['links']['html'], 'dl': p['links']['download_location']}


def track(cache):
    """One call to each chosen photo's download address, remembered so it is sent once."""
    log = os.path.join(cache, 'tracked.txt')
    done = set(open(log, encoding='utf-8').read().split()) if os.path.exists(log) else set()
    with open(os.path.join(HERE, 'unsplash.json'), encoding='utf-8') as f:
        todo = [p for c in json.load(f).values() for v in c.values() for p in v if p['id'] not in done]
    for p in todo:
        # the key goes to the API and nowhere else
        assert p['dl'].startswith(API + '/photos/'), p['dl']
        try:
            left = call(p['dl'])[1]
        except urllib.error.HTTPError as e:
            print('stopped:', e.code, e.reason)
            break
        with open(log, 'a', encoding='utf-8') as f:
            f.write(p['id'] + '\n')
        done.add(p['id'])
        if left <= 1:
            break
    print('still to report:', sum(p['id'] not in done for p in todo))


def main(cache):
    os.makedirs(cache, exist_ok=True)
    left = None
    for country, place, query in queries():
        path = os.path.join(cache, re.sub(r'\W+', '_', f'{country} {query}') + '.json')
        if os.path.exists(path):
            continue
        if left is not None and left <= 2:
            print('stopping: hourly limit nearly used')
            break
        try:
            data, left = call(f'{API}/search/photos?' + urllib.parse.urlencode(
                {'query': query, 'per_page': 24, 'orientation': 'landscape', 'content_filter': 'high'}))
        except urllib.error.HTTPError as e:
            print('stopped:', e.code, e.reason)
            break
        # free-licence photos only, large enough for a full screen
        found = [slim(p) for p in data['results']
                 if p['width'] >= 3000 and p['urls']['raw'].startswith('https://images.unsplash.com/')]
        with open(path, 'w', encoding='utf-8') as f:
            json.dump({'country': country, 'place': place, 'query': query, 'total': data['total'],
                       'photos': found}, f, ensure_ascii=False)
        print(f'{country:11} {query:32} total={data["total"]:6} kept={len(found):2} left={left}')


if __name__ == '__main__':
    os.makedirs(sys.argv[1], exist_ok=True)
    (track if sys.argv[2:] == ['track'] else main)(sys.argv[1])
