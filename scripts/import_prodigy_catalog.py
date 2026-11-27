"""Import current products with Scrapling while keeping their live catalog pages as source of truth.

Prerequisite: install Scrapling into .scrapling-lib (for example with uv pip install
--python <python.exe> --target .scrapling-lib 'scrapling[fetchers]').
"""
import hashlib, html, json, re, sys
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / '.scrapling-lib'))
from scrapling import Selector
from scrapling.fetchers import Fetcher

BASE = 'https://www.prodigyhealthcare.co.ke'
CACHE = ROOT / '.catalog-cache'
MANIFEST = CACHE / 'manifest.json'

def canonical(url):
    from urllib.parse import urljoin, urlunsplit
    parts = urlsplit(urljoin(BASE, url))
    return urlunsplit((parts.scheme, parts.netloc, parts.path.rstrip('/'), '', ''))

def page_for(url):
    path = CACHE / (hashlib.sha256(url.encode()).hexdigest() + '.html')
    if path.exists():
        return Selector(path.read_bytes(), url=url)
    response = Fetcher.get(url, timeout=45, retries=2)
    if response.status != 200:
        raise RuntimeError(f'{response.status}: {url}')
    path.write_bytes(response.body)
    return response

def slugify(value):
    value = html.unescape(value).lower().replace('®', '').replace('™', '')
    return re.sub(r'[^a-z0-9]+', '-', value).strip('-') or 'catalog-item'

def plain(node):
    if not node: return ''
    return re.sub(r'\s+', ' ', html.unescape(node[0].get_all_text(separator=' '))).strip()

def listing_categories(root, selector, prefix):
    categories = {}
    for card in root.css(selector):
        href = card.css('a::attr(href)').get()
        label = plain(card.css('h4')) or plain(card.css('.title'))
        if href and label:
            categories[canonical(href)] = {'id': slugify(label), 'name': label, 'description': f'{label} from Prodigy Healthcare.'}
    return categories

def detail_product(url, category_ids):
    p = page_for(url)
    products = []
    for raw in p.css('script[type="application/ld+json"]::text').getall():
        try: data = json.loads(raw)
        except (json.JSONDecodeError, TypeError): continue
        if data.get('@type') == 'Product': products.append(data)
    data = products[0] if products else {}
    name = data.get('name') or p.css('#productName::attr(value)').get() or plain(p.css('h1'))
    if not name: return None
    offer = data.get('offers') or {}
    amount = offer.get('price') or p.css('#productPrice::attr(data-price)').get()
    currency = offer.get('priceCurrency', 'KES')
    original = p.css('.original-product-data::attr(value)').get()
    original = json.loads(html.unescape(original)) if original else {}
    images = data.get('image') or []
    if isinstance(images, str): images = [images]
    images = list(dict.fromkeys(images + [img.get('n') or img.get('media_path') for img in original.get('images', []) if img.get('n') or img.get('media_path')]))
    image = images[0] if images else ''
    category = category_ids.get(canonical(url), [])
    ribbon = plain(p.css('.ribbonsLabels'))
    tags = list(category)
    if ribbon.lower() == 'new': tags.append('new')
    elif ribbon: tags.append('featured')
    availability = (offer.get('availability') or '').lower()
    gallery_settings = p.css('#galleriesSettings::attr(value)').get()
    is_available = json.loads(html.unescape(gallery_settings)).get('inStock') if gallery_settings else availability.endswith('instock')
    stock = 'in-stock' if is_available else 'limited' if availability.endswith('limitedavailability') else 'quote'
    gallery = [{'url': image_url, 'title': name} for image_url in images]
    price = float(amount) if amount is not None else 0
    description_blocks = p.css('#descriptionTab .product-details-box-content')
    detail_sections = []
    if description_blocks:
        current = {'title': 'Product information', 'items': []}
        for block in description_blocks[0].css('h2,h3,h4,h5,p,li'):
            text = plain([block])
            if not text: continue
            if block.tag.lower() in ('h2', 'h3', 'h4', 'h5'):
                if current['items']: detail_sections.append(current)
                current = {'title': text, 'items': []}
            elif text not in current['items']:
                current['items'].append(text)
        if current['items']: detail_sections.append(current)
    return {
        'id': 'wellness-' + slugify(urlsplit(url).path.rsplit('/', 1)[-1]),
        'slug': slugify(urlsplit(url).path.rsplit('/', 1)[-1]),
        'shop': 'wellness-products', 'name': name, 'kind': 'product',
        'unitLabel': 'per item', 'price': price, 'currency': currency,
        'description': data.get('description') or plain(p.css('.product-details .description')) or name,
        'image': image, 'imageGallery': gallery, 'tags': tags,
        'stockStatus': stock, 'domain': 'diabetes' if 'diabetes-care' in tags else 'wellness',
        'featured': 'featured' in tags, 'sourceUrl': url,
        'detailSections': detail_sections,
    }

def wellness_inventory(category_pages):
    card_categories = {}
    candidates = {}
    for category_url, category in category_pages.items():
        p = page_for(category_url)
        for card in p.css('.e-commerce-product-box'):
            href = card.css('.product-title a::attr(href)').get()
            if not href: continue
            product_url = canonical(href)
            card_categories.setdefault(product_url, set()).add(category['id'])
            candidates[product_url] = None
    for url in sorted(candidates):
        item = detail_product(url, {url: card_categories.get(url, set())})
        if item: candidates[url] = item
    return [item for item in candidates.values() if item]

def hospital_inventory(categories):
    items = []
    for url, category in categories.items():
        p = page_for(url)
        for section in p.css('.portfolio-section'):
            name = plain(section.css('h4'))
            if not name: continue
            paragraphs = [re.sub(r'\n+', ' ', plain([node])) for node in section.css('p')]
            description = ' '.join(paragraphs).strip() or name
            images = list(dict.fromkeys(section.css('.p-image-wrapper::attr(data-mfp-src)').getall()))
            images = images or section.css('img::attr(data-src)').getall() or section.css('img::attr(src)').getall()
            slug = slugify(urlsplit(url).path.rsplit('/', 1)[-1] + '-' + name)
            items.append({
                'id': 'hospital-' + slug, 'slug': slug, 'shop': 'hospital-services',
                'name': name, 'kind': 'product', 'unitLabel': 'Contact for pricing',
                'price': 0, 'currency': 'KES', 'description': description,
                'image': images[0] if images else '',
                'imageGallery': [{'url': image, 'title': name} for image in images],
                'tags': [category['id'], 'quote-request'], 'stockStatus': 'quote',
                'domain': 'hospital', 'featured': False, 'sourceUrl': url,
                'highlights': [line.strip(' •✓\t') for line in re.split(r'\n|(?<=\.) (?=[A-Z])', description) if line.strip()][:12],
            })
    return items

def main():
    if not MANIFEST.exists(): raise SystemExit('Run scripts/scrape-catalog.py first.')
    manifest = json.loads(MANIFEST.read_text(encoding='utf-8'))
    root_shop, root_hospital = page_for(BASE + '/online-shop'), page_for(BASE + '/hospital')
    wellness_categories = listing_categories(root_shop, '.e-c-box', '/online-shop/')
    hospital_categories = {}
    for link in root_hospital.css('a.portfolio-image-link'):
        href, label = link.attrib.get('href'), plain([link])
        label = re.sub(r'\s*View\s*$', '', label, flags=re.I).strip()
        if href and label:
            hospital_categories[canonical(href)] = {'id': slugify(label), 'name': label, 'description': f'{label} from Prodigy Healthcare.'}
    if not wellness_categories or not hospital_categories:
        raise SystemExit(f'Category extraction failed: personal={len(wellness_categories)}, hospital={len(hospital_categories)}')
    wellness_categories = {url: cat for url, cat in wellness_categories.items() if url.startswith(BASE + '/online-shop/') and url in manifest}
    hospital_categories = {url: cat for url, cat in hospital_categories.items() if url.startswith(BASE + '/hospital/') and url in manifest}
    wellness = wellness_inventory(wellness_categories)
    hospital = hospital_inventory(hospital_categories)
    if not wellness or not hospital: raise SystemExit(f'Empty catalog: personal={len(wellness)}, hospital={len(hospital)}')
    (ROOT / 'src/app/shop/data/wellness-products.json').write_text(json.dumps(wellness, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    (ROOT / 'src/app/shop/data/hospital-services.json').write_text(json.dumps(hospital, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print(json.dumps({'personal_care_categories': len(wellness_categories), 'personal_care_products': len(wellness), 'hospital_categories': len(hospital_categories), 'hospital_products': len(hospital), 'personal_categories': [{'id': c['id'], 'name': c['name']} for c in wellness_categories.values()], 'hospital_category_list': [{'id': c['id'], 'name': c['name']} for c in hospital_categories.values()]}, indent=2, ensure_ascii=False))

if __name__ == '__main__': main()
