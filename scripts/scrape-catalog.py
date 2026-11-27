"""Fetch the public Prodigy catalogs with Scrapling; cache pages for reproducible imports."""
from pathlib import Path
import hashlib
import json
import sys
import time
from urllib.parse import urljoin, urlsplit, urlunsplit

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / '.scrapling-lib'))
from scrapling import Selector
from scrapling.fetchers import Fetcher

BASE = 'https://www.prodigyhealthcare.co.ke'
CACHE = ROOT / '.catalog-cache'
CACHE.mkdir(exist_ok=True)

def canonical(url):
    parts = urlsplit(urljoin(BASE, url))
    return urlunsplit((parts.scheme, parts.netloc, parts.path.rstrip('/'), '', ''))

def fetch(url):
    path = CACHE / (hashlib.sha256(url.encode()).hexdigest() + '.html')
    if path.exists():
        return Selector(path.read_bytes(), url=url)
    response = Fetcher.get(url, timeout=45, retries=2)
    if response.status != 200:
        raise RuntimeError(f'{response.status}: {url}')
    path.write_bytes(response.body)
    time.sleep(0.2)
    return response

def main():
    queue = [BASE + '/online-shop', BASE + '/hospital']
    visited = {}
    while queue:
        url = queue.pop(0)
        if url in visited:
            continue
        page = fetch(url)
        links = sorted({canonical(a) for a in page.css('a::attr(href)').getall()
                        if urlsplit(urljoin(BASE, a)).netloc == urlsplit(BASE).netloc
                        and urlsplit(urljoin(BASE, a)).path.startswith(('/online-shop/', '/hospital/'))})
        visited[url] = {'title': page.css('title::text').get(), 'links': links}
        queue.extend(link for link in links if link not in visited and link not in queue)
        print(f'{len(visited)} pages, {len(queue)} pending: {url}', flush=True)
        (CACHE / 'manifest.json').write_text(json.dumps(visited, indent=2), encoding='utf-8')
    print(f'Complete: {len(visited)} pages', flush=True)

if __name__ == '__main__':
    main()
