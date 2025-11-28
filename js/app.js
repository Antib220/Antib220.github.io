const lodgings = [
  { id: 1, name: 'Duna Residence', city: 'Budapest', beds: 4, price: 18000, img: 'https://picsum.photos/seed/duna/600/400', desc: 'Belvárosi apartman, kilátással a Dunára.' },
  { id: 2, name: 'Fjord Lodge', city: 'Tihany', beds: 3, price: 15000, img: 'https://picsum.photos/seed/fjord/600/400', desc: 'Balatoni panoráma, saját stéggel.' },
  { id: 3, name: 'Pannon Terrace', city: 'Pécs', beds: 5, price: 17000, img: 'https://picsum.photos/seed/pannon/600/400', desc: 'Tetőteraszos lakás a történelmi belvárosban.' },
  { id: 4, name: 'Alföld Garden', city: 'Szeged', beds: 4, price: 14000, img: 'https://picsum.photos/seed/alfold/600/400', desc: 'Kertkapcsolatos, csendes környék.' },
  { id: 5, name: 'Mátra Chalet', city: 'Mátrafüred', beds: 6, price: 19000, img: 'https://picsum.photos/seed/matra/600/400', desc: 'Erdőszéli faház, kandallóval.' },
  { id: 6, name: 'Parti Studio', city: 'Siófok', beds: 2, price: 13000, img: 'https://picsum.photos/seed/part/600/400', desc: 'Vízközeli, modern stúdió.' },
  { id: 7, name: 'Rónaság Loft', city: 'Kecskemét', beds: 3, price: 12500, img: 'https://picsum.photos/seed/loft/600/400', desc: 'Tágas loft, ipari hangulat.' },
  { id: 8, name: 'Barokk Home', city: 'Győr', beds: 4, price: 16000, img: 'https://picsum.photos/seed/barokk/600/400', desc: 'Barokk belváros közepén.' },
  { id: 9, name: 'Hegyi Light', city: 'Miskolc', beds: 3, price: 13500, img: 'https://picsum.photos/seed/hegy/600/400', desc: 'Lágy hegyi levegő, modern enteriőr.' },
];

const sights = [
  { name: 'Halászbástya', city: 'Budapest', img: 'https://picsum.photos/seed/fisher/500/320', desc: 'Neoromán stílusú kilátó a Várnegyedben.' },
  { name: 'Apátság', city: 'Tihany', img: 'https://picsum.photos/seed/tihany/500/320', desc: 'Barokk apátság, balatoni panorámával.' },
  { name: 'Dóm', city: 'Pécs', img: 'https://picsum.photos/seed/pecs/500/320', desc: 'Négyezer éves történelmi rétegek felett álló bazilika.' },
  { name: 'Dóm tér', city: 'Szeged', img: 'https://picsum.photos/seed/szeged/500/320', desc: 'Impozáns tér, árkádokkal és zenélő órával.' },
  { name: 'Kékestető', city: 'Mátra', img: 'https://picsum.photos/seed/kekes/500/320', desc: 'Magyarország legmagasabb pontja, kilátóval.' },
  { name: 'Víztorony', city: 'Siófok', img: 'https://picsum.photos/seed/viztorony/500/320', desc: 'Ikonikus víztorony, panorámás kilátással.' },
  { name: 'Cifrapalota', city: 'Kecskemét', img: 'https://picsum.photos/seed/cifra/500/320', desc: 'Szecessziós remekmű, díszes homlokzattal.' },
  { name: 'Püspökvár', city: 'Győr', img: 'https://picsum.photos/seed/gyor/500/320', desc: 'Történelmi erőd és múzeum a Duna partján.' },
  { name: 'Lillafüredi vízesés', city: 'Miskolc', img: 'https://picsum.photos/seed/lilla/500/320', desc: 'Mesés vízesés és függőkert.' },
];

const grid = document.getElementById('lodging-grid');
const sightGrid = document.getElementById('sights-grid');
const detailSection = document.getElementById('reszletek');
const detailTitle = document.getElementById('detail-title');
const detailImg = document.getElementById('detail-img');
const detailLocation = document.getElementById('detail-location');
const detailCapacity = document.getElementById('detail-capacity');
const detailDesc = document.getElementById('detail-desc');
const alapar = document.getElementById('alapar');
const osszeg = document.getElementById('osszeg');
const napok = document.getElementById('napok');
const vendegek = document.getElementById('vendegek');
const closeDetail = document.getElementById('close-detail');

let activeLodging = lodgings[0];

function renderLodgings() {
  grid.innerHTML = '';
  lodgings.forEach(l => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${l.img}" alt="${l.name}" loading="lazy">
      <div>
        <h3>${l.name}</h3>
        <p class="meta">${l.city} · ${l.beds} férőhely</p>
        <p class="muted">${l.desc}</p>
      </div>
    `;
    card.addEventListener('click', () => showDetail(l));
    grid.appendChild(card);
  });
}

function showDetail(l) {
  activeLodging = l;
  detailTitle.textContent = l.name;
  detailImg.src = l.img;
  detailLocation.textContent = `Város: ${l.city}`;
  detailCapacity.textContent = `Férőhely: ${l.beds}`;
  detailDesc.textContent = l.desc;
  alapar.textContent = l.price.toLocaleString();
  calcTotal();
  detailSection.classList.remove('hidden');
  detailSection.scrollIntoView({ behavior: 'smooth' });
}

function calcTotal() {
  const days = Math.max(1, Number(napok.value) || 1);
  const people = Math.max(1, Number(vendegek.value) || 1);
  const total = days * activeLodging.price * people;
  osszeg.textContent = total.toLocaleString();
}

napok.addEventListener('input', calcTotal);
vendegek.addEventListener('input', calcTotal);
closeDetail.addEventListener('click', () => detailSection.classList.add('hidden'));

function renderSights() {
  sightGrid.innerHTML = '';
  sights.forEach(s => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${s.img}" alt="${s.name}" loading="lazy">
      <h3>${s.name}</h3>
      <p class="meta">${s.city}</p>
    `;
    card.addEventListener('click', () => showSight(s));
    sightGrid.appendChild(card);
  });
}

const sightDetail = document.getElementById('sight-detail');
const sightTitle = document.getElementById('sight-title');
const sightDesc = document.getElementById('sight-desc');
const closeSight = document.getElementById('close-sight');
function showSight(s) {
  sightTitle.textContent = `${s.name} – ${s.city}`;
  sightDesc.textContent = s.desc;
  sightDetail.classList.remove('hidden');
  sightDetail.scrollIntoView({ behavior: 'smooth' });
}
closeSight.addEventListener('click', () => sightDetail.classList.add('hidden'));

const form = document.getElementById('booking-form');
const formMsg = document.getElementById('form-msg');
const bookingList = document.getElementById('booking-list');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formMsg.textContent = '';
  const data = {
    nev: form.nev.value.trim(),
    email: form.email.value.trim(),
    erkezes: form.erkezes.value,
    ejszakak: Number(form.ejszakak.value),
    vendegek: Number(form.vendegszam.value),
    fizetes: form.fizetes.value,
    megjegyzes: form.megjegyzes.value.trim(),
    adatkezeles: form.adatkezeles.checked,
  };

  const errors = [];
  if (!data.nev) errors.push('Név kötelező.');
  if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email)) errors.push('Valós email kell.');
  if (!data.erkezes) errors.push('Érkezés dátuma kötelező.');
  if (!data.ejszakak || data.ejszakak < 1) errors.push('Legalább 1 éjszaka.');
  if (!data.vendegek || data.vendegek < 1) errors.push('Legalább 1 vendég.');
  if (!data.fizetes) errors.push('Válassz fizetési módot.');
  if (!data.adatkezeles) errors.push('Fogadd el az adatkezelést.');

  if (errors.length) {
    formMsg.style.color = '#f87171';
    formMsg.textContent = errors.join(' ');
    return;
  }

  const booking = {
    ...data,
    id: Date.now(),
    summary: `${data.nev} · ${data.vendegek} fő · ${data.ejszakak} éj · érk.: ${data.erkezes}`
  };
  saveBooking(booking);
  form.reset();
  formMsg.style.color = '#34d399';
  formMsg.textContent = 'Foglalás mentve (helyben tárolva).';
  renderBookings();
});

function saveBooking(b) {
  const list = JSON.parse(localStorage.getItem('bookings') || '[]');
  list.push(b);
  localStorage.setItem('bookings', JSON.stringify(list));
}

function renderBookings() {
  const list = JSON.parse(localStorage.getItem('bookings') || '[]');
  bookingList.innerHTML = '';
  if (!list.length) {
    bookingList.innerHTML = '<li class="muted">Még nincs leadott foglalás.</li>';
    return;
  }
  list.forEach(b => {
    const li = document.createElement('li');
    li.textContent = b.summary;
    bookingList.appendChild(li);
  });
}

// Init
renderLodgings();
renderSights();
renderBookings();
showDetail(activeLodging); // alapértelmezett részlet
