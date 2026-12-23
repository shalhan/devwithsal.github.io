const WA = 'https://wa.me/6287781821000';
const $ = selector => document.querySelector(selector);

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function link(label, href, className) {
  const a = el('a', label, className);
  a.href = href;
  return a;
}
const detailUrl = product => 'produk.html?id=' + encodeURIComponent(product.id);
const waUrl = message => WA + '?text=' + encodeURIComponent(message);

const rupiah = value => 'Rp' + value.toLocaleString('id-ID');
function priceRange(product) {
  const prices = product.variants.map(variant => variant.price).filter(Boolean);
  if (!prices.length) return 'Tanya harga';
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  return low === high ? rupiah(low) : rupiah(low) + '\u00a0- ' + rupiah(high);
}
function sizes(product) {
  const list = product.variants.map(variant => variant.kg);
  return list.join(', ').replace(/, (\d+)$/, ' dan $1') + ' kg';
}

function photo(product) {
  const box = el('div', '', product.cutout ? 'pic cut' : 'pic');
  const img = el('img');
  img.src = product.photo;
  img.alt = product.name;
  img.loading = 'lazy';
  box.append(img);
  return box;
}
function card(product) {
  const a = link('', detailUrl(product), 'card');
  a.append(photo(product), el('h3', product.name), el('p', priceRange(product), 'price'), el('p', product.origin + ' · ' + sizes(product)));
  return a;
}

const featured = $('#featured');
if (featured) {
  const ranked = products.filter(product => product.bestsellerRank)
    .sort((a, b) => a.bestsellerRank - b.bestsellerRank).slice(0, 3);
  featured.append(...ranked.map(product => {
    const item = el('li', '', 'rank-' + product.bestsellerRank);
    const a = link('', detailUrl(product));
    const name = el('div', '', 'name');
    name.append(el('h3', product.name), el('p', priceRange(product), 'price'), el('p', product.origin + ' · ' + sizes(product)), el('span', 'Lihat detail', 'more'));
    a.append(photo(product), name);
    item.append(a);
    return item;
  }));
}

const ledger = $('#ledger');
if (ledger) {
  ledger.append(...products.map(product => {
    const item = el('li');
    const a = link('', detailUrl(product));
    a.append(photo(product), el('strong', product.name), el('span', sizes(product)), el('b', priceRange(product)));
    item.append(a);
    return item;
  }));
}

const catalog = $('#catalog');
if (catalog) {
  const search = $('#search');
  $('#search-wrap').hidden = !products.length;
  const filter = $('#filter');
  let active = '';
  const choices = [['', 'Semua Produk'], ...shopCategories.map(name => [name, name])];
  for (const [value, label] of choices) {
    const count = products.filter(product => !value || product.shopCategories.includes(value)).length;
    if (!count) continue;
    const button = el('button', label);
    button.type = 'button';
    button.append(el('span', String(count)));
    button.setAttribute('aria-pressed', String(value === active));
    button.addEventListener('click', () => {
      active = value;
      for (const other of filter.children) other.setAttribute('aria-pressed', String(other === button));
      render();
    });
    filter.append(button);
  }
  const render = () => {
    const term = search.value.toLocaleLowerCase('id').trim();
    const results = products.filter(product =>
      (!active || product.shopCategories.includes(active))
      && [product.name, product.category, product.origin].join(' ').toLocaleLowerCase('id').includes(term));
    catalog.replaceChildren(...results.map(card));
    $('#status').textContent = results.length ? '' : 'Tidak ada bahan yang cocok. Coba kategori lain atau tanya lewat WhatsApp di bawah.';
  };
  search.addEventListener('input', render);
  render();
}

function gallery(product) {
  const box = el('div', '', 'gallery');
  const main = photo(product);
  const img = main.querySelector('img');
  img.loading = 'eager';
  box.append(main);
  if (!product.gallery.length) return box;

  const thumbs = el('div', '', 'thumbs');
  [product.photo, ...product.gallery].forEach((src, index) => {
    const button = el('button');
    const thumb = el('img');
    const cut = index === 0 && product.cutout;
    button.type = 'button';
    button.className = cut ? 'cut' : '';
    button.setAttribute('aria-label', 'Tampilkan foto ' + (index + 1));
    button.setAttribute('aria-pressed', String(index === 0));
    thumb.src = src;
    thumb.alt = '';
    button.append(thumb);
    button.addEventListener('click', () => {
      img.src = src;
      img.alt = product.name + ', foto ' + (index + 1);
      main.className = index === 0 ? (cut ? 'pic cut' : 'pic') : 'pic extra';
      for (const other of thumbs.children) other.setAttribute('aria-pressed', String(other === button));
    });
    thumbs.append(button);
  });
  box.append(thumbs);
  return box;
}

// Produk dengan jenis atau kategori yang sama lebih dulu, lalu yang terlaris.
function related(product) {
  const score = other => (other.category === product.category ? 4 : 0)
    + (other.shopCategories.some(name => product.shopCategories.includes(name)) ? 2 : 0)
    + (other.bestsellerRank ? 1 : 0);
  return products.filter(other => other !== product).sort((a, b) => score(b) - score(a)).slice(0, 3);
}

const detail = $('#detail');
if (detail) {
  const id = new URLSearchParams(location.search).get('id');
  const product = products.find(entry => entry.id === id);
  if (product) {
    document.title = product.name + ' · Polar Chemical';
    const info = el('div', '', 'info');
    const price = el('p', '', 'big-price');
    const perKg = el('p', '', 'per-kg');
    const order = link('Pesan via WhatsApp', WA, 'btn gold');
    price.setAttribute('aria-live', 'polite');

    const weight = el('dd');

    const select = variant => {
      weight.textContent = variant.kg + ' kg';
      price.textContent = variant.price ? rupiah(variant.price) : 'Tanya harga';
      perKg.textContent = variant.price && variant.kg > 1
        ? 'Sekitar ' + rupiah(Math.round(variant.price / variant.kg)) + ' per kg'
        : '';
      order.href = waUrl('Halo, saya mau pesan ' + product.name + ' - ' + variant.name + '. Apakah stok masih ada?');
    };

    const variants = el('fieldset', '', 'variants');
    variants.append(el('legend', 'Pilih kemasan'));
    const first = product.variants.find(variant => variant.price) || product.variants[0];
    product.variants.forEach((variant, index) => {
      const label = el('label');
      const radio = el('input');
      radio.type = 'radio';
      radio.name = 'variant';
      radio.id = 'variant-' + index;
      radio.checked = variant === first;
      radio.addEventListener('change', () => select(variant));
      label.append(radio, el('span', variant.name));
      variants.append(label);
    });
    select(first);

    const specs = el('section', '', 'specs');
    const list = el('dl');
    const rows = [
      ['Kategori', product.shopCategories.join(', ')],
      ['Jenis Bahan', product.category],
      ['Berat Produk', weight],
      ...Object.entries(product.specs),
      ['Asal Produk', product.country ?? product.origin],
      ['Dikirim Dari', 'Jakarta Barat']
    ];
    for (const [term, value] of rows) {
      if (!value) continue;
      const row = el('div');
      row.append(el('dt', term), typeof value === 'string' ? el('dd', value) : value);
      list.append(row);
    }
    specs.append(el('h2', 'Spesifikasi produk'), list);
    info.append(el('h1', product.name), price, perKg, variants, order,
      el('p', 'Harga bisa berubah. Stok dan harga akhir dikonfirmasi lewat WhatsApp.', 'note'));
    detail.append(gallery(product), info, specs);

    const more = el('section', '', 'others');
    const head = el('div', '', 'others-head');
    const grid = el('div', '', 'grid');
    head.append(el('h2', 'Produk lainnya'), link('Lihat semua produk', 'katalog.html', 'txt'));
    grid.append(...related(product).map(card));
    more.append(head, grid);
    detail.after(more);
  } else {
    detail.append(el('h1', 'Produk tidak ditemukan.'));
  }
}
