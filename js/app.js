// Tartalom: szállások, látnivalók, kártyák, részletek, űrlap, hamburger, localStorage

const lodgings = [
  { id: 1, name: 'Duna Panorama', city: 'Budapest', beds: 4, price: 18000, img: 'https://picsum.photos/seed/duna/600/400', desc: 'Belvárosi apartman, kilátással a Dunára.' },
  { id: 2, name: 'Balaton Part', city: 'Tihany', beds: 3, price: 15000, img: 'https://picsum.photos/seed/fjord/600/400', desc: 'Balatoni panoráma, saját stéggel.' },
  { id: 3, name: 'Pannon Terasz', city: 'Pécs', beds: 5, price: 17000, img: 'https://picsum.photos/seed/pannon/600/400', desc: 'Tetőteraszos lakás a történelmi belvárosban.' },
  { id: 4, name: 'Szegedi Liget', city: 'Szeged', beds: 4, price: 14000, img: 'https://picsum.photos/seed/alfold/600/400', desc: 'Kertkapcsolatos, csendes környék.' },
  { id: 5, name: 'Mátra Faház', city: 'Mátrafüred', beds: 6, price: 19000, img: 'https://picsum.photos/seed/matra/600/400', desc: 'Erdőszéli faház, kandallóval.' },
  { id: 6, name: 'Siófoki Stúdió', city: 'Siófok', beds: 2, price: 13000, img: 'https://picsum.photos/seed/part/600/400', desc: 'Vízközeli, modern stúdió.' },
  { id: 7, name: 'Kecskeméti Loft', city: 'Kecskemét', beds: 3, price: 12500, img: 'https://picsum.photos/seed/loft/600/400', desc: 'Tágas loft, ipari hangulat.' },
  { id: 8, name: 'Barokk Apartman', city: 'Győr', beds: 4, price: 16000, img: 'https://picsum.photos/seed/barokk/600/400', desc: 'Barokk belváros közepén.' },
  { id: 9, name: 'Miskolci Hegylak', city: 'Miskolc', beds: 3, price: 13500, img: 'https://picsum.photos/seed/hegy/600/400', desc: 'Lágy hegyi levegő, modern enteriőr.' },
  { id: 10, name: 'Egri Vár Apartman', city: 'Eger', beds: 4, price: 15500, img: 'https://picsum.photos/seed/eger/600/400', desc: 'Várközeli apartman panorámával.' },
  { id: 11, name: 'Soproni Fenyves', city: 'Sopron', beds: 5, price: 16500, img: 'https://picsum.photos/seed/sopron/600/400', desc: 'Fenyves melletti villa, nagy terasszal.' },
  { id: 12, name: 'Debreceni Park', city: 'Debrecen', beds: 4, price: 15000, img: 'https://picsum.photos/seed/debrecen/600/400', desc: 'Parkszéli lakás, villamosközelben.' },
];

const sights = [
  { id: 'fisher', name: 'Halászbástya', city: 'Budapest', img: 'https://picsum.photos/seed/fisher/500/320', desc: 'Neoromán kilátó a Várnegyedben, ahonnan a Duna és a Parlament panorámája tárul elénk. Esti kivilágításban különösen látványos, kávézók és sétányok övezik.' },
  { id: 'tihany', name: 'Apátság', city: 'Tihany', img: 'https://picsum.photos/seed/tihany/500/320', desc: 'Barokk apátság a félsziget tetején, ikonikus balatoni panorámával. A bazilika mellett levendulás és hangulatos kis utcák várnak.' },
  { id: 'pecs', name: 'Dóm', city: 'Pécs', img: 'https://picsum.photos/seed/pecs/500/320', desc: 'Négyezer éves történelmi rétegeket őrző bazilika, négy tornyával uralja a városképet. Belsejében freskók és kincstár is látogatható.' },
  { id: 'szeged', name: 'Dóm tér', city: 'Szeged', img: 'https://picsum.photos/seed/szeged/500/320', desc: 'Monumentális tér árkádokkal és zenélő órával, fesztiválok és egyetemi rendezvények központja. A dóm tornyaiból körpanoráma nyílik a Tiszára.' },
  { id: 'kekes', name: 'Kékestető', city: 'Mátra', img: 'https://picsum.photos/seed/kekes/500/320', desc: 'Magyarország legmagasabb pontja, kilátóval és sípályákkal. Tiszta időben a környező hegykoszorú teljes íve belátható.' },
  { id: 'viztorony', name: 'Víztorony', city: 'Siófok', img: 'https://picsum.photos/seed/viztorony/500/320', desc: 'Ikonikus, felújított víztorony panorámás kilátással és kávézóval. A belváros közepén, könnyen megközelíthető sétálóutcáról.' },
  { id: 'cifra', name: 'Cifrapalota', city: 'Kecskemét', img: 'https://picsum.photos/seed/cifra/500/320', desc: 'Szecessziós remekmű díszes homlokzattal, belül kiállításokkal. Színes mázas kerámiái és ornamentikája messziről felismerhetővé teszik.' },
  { id: 'gyor', name: 'Püspökvár', city: 'Győr', img: 'https://picsum.photos/seed/gyor/500/320', desc: 'Történelmi erőd a Duna partján, toronnyal és múzeummal. A várfalról és a sétányról szép kilátás nyílik a folyóágakra.' },
  { id: 'lilla', name: 'Lillafüredi vízesés', city: 'Miskolc', img: 'https://picsum.photos/seed/lilla/500/320', desc: 'Mesés vízesés a függőkert alatt, sétányokkal és barlangokkal a közelben. A Palotaszálló és a Hámori-tó együtt varázsolják teljessé a látványt.' },
  { id: 'eger', name: 'Egri Vár', city: 'Eger', img: 'https://picsum.photos/seed/egervar/500/320', desc: 'Történelmi várkomplexum, ahol a kazamaták és bástyák bejárhatók. A falakról belátható az egész város, múzeum és kiállítások egészítik ki.' },
  { id: 'ferto', name: 'Fertő-tó', city: 'Sopron', img: 'https://picsum.photos/seed/ferto/500/320', desc: 'Világörökségi tó nádasokkal, madármegfigyelő tornyokkal és kerékpárúttal. Nyáron vízi sportok, tavasszal és ősszel különleges madárvonulás figyelhető meg.' },
  { id: 'nagyerdo', name: 'Nagyerdő', city: 'Debrecen', img: 'https://picsum.photos/seed/nagyerdo/500/320', desc: 'Debrecen zöld tüdeje, parkerdő sétányokkal, állatkerttel és stranddal. A modern szabadtéri színpad és a Békás-tó környéke kedvelt pihenőhely.' },
];

// DOM elemek
const grid = document.getElementById('lodging-grid');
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
const detailBookBtn = document.getElementById('detail-book-btn');
const celSelect = document.getElementById('cel');

const sightGrid = document.getElementById('sights-grid');
const sightDetail = document.getElementById('sight-detail');
const sightTitle = document.getElementById('sight-title');
const sightDesc = document.getElementById('sight-desc');
const sightImg = document.getElementById('sight-img');
const sightCity = document.getElementById('sight-city');
const closeSight = document.getElementById('close-sight');

const form = document.getElementById('booking-form');
const formMsg = document.getElementById('form-msg');
const bookingList = document.getElementById('booking-list');

// Hamburger menü
const menuToggles = document.querySelectorAll('.menu-toggle');
menuToggles.forEach(btn => {
  const navLinks = btn.nextElementSibling;
  btn.addEventListener('click', () => {
    if (navLinks && navLinks.classList.contains('nav-links')) {
      navLinks.classList.toggle('open');
    }
  });
});

let activeLodging = lodgings[0];

function renderLodgings() {
  if (!grid) return;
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
    card.addEventListener('click', () => {
      window.location.href = `szallas-reszlet.html?id=${l.id}`;
    });
    grid.appendChild(card);
  });
}

function showDetail(l) {
  if (!detailSection) return;
  activeLodging = l;
  detailTitle.textContent = l.name;
  detailImg.src = l.img;
  detailLocation.textContent = `Város: ${l.city}`;
  detailCapacity.textContent = `Férőhely: ${l.beds}`;
  detailDesc.textContent = l.desc;
  alapar.textContent = l.price.toLocaleString();
  if (detailBookBtn) {
    detailBookBtn.href = `foglalas.html?cel=${l.id}`;
  }
  calcTotal();
  detailSection.classList.remove('hidden');
  detailSection.scrollIntoView({ behavior: 'smooth' });
}

function calcTotal() {
  if (!napok || !vendegek || !osszeg) return;
  const days = Math.max(1, Number(napok.value) || 1);
  const people = Math.max(1, Number(vendegek.value) || 1);
  const total = days * activeLodging.price * people;
  osszeg.textContent = total.toLocaleString();
}

if (napok) napok.addEventListener('input', calcTotal);
if (vendegek) vendegek.addEventListener('input', calcTotal);
if (closeDetail && detailSection) closeDetail.addEventListener('click', () => detailSection.classList.add('hidden'));

function renderSights() {
  if (!sightGrid) return;
  sightGrid.innerHTML = '';
  sights.forEach(s => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${s.img}" alt="${s.name}" loading="lazy">
      <h3>${s.name}</h3>
      <p class="meta">${s.city}</p>
    `;
    card.addEventListener('click', () => {
      window.location.href = `latnivalo-reszlet.html?id=${s.id}`;
    });
    sightGrid.appendChild(card);
  });
}

function showSight(s) {
  if (!sightTitle) return;
  sightTitle.textContent = `${s.name} – ${s.city}`;
  if (sightDesc) sightDesc.textContent = s.desc;
  if (sightImg) sightImg.src = s.img;
  if (sightCity) sightCity.textContent = s.city;
  if (sightDetail) sightDetail.classList.remove('hidden');
  if (sightDetail) sightDetail.scrollIntoView({ behavior: 'smooth' });
}

if (closeSight && sightDetail) closeSight.addEventListener('click', () => sightDetail.classList.add('hidden'));

function populateDestinationSelect() {
  if (!celSelect) return;
  lodgings.forEach(l => {
    const opt = document.createElement('option');
    opt.value = String(l.id);
    opt.textContent = `${l.name} – ${l.city}`;
    celSelect.appendChild(opt);
  });
  const params = new URLSearchParams(window.location.search);
  const preselectId = params.get('cel');
  if (preselectId) {
    celSelect.value = preselectId;
  }
}

if (form) {
  populateDestinationSelect();
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formMsg.textContent = '';
    const selectedId = form.cel.value;
    const selectedLodging = lodgings.find(l => String(l.id) === selectedId);
    const selectedName = selectedLodging ? `${selectedLodging.name} (${selectedLodging.city})` : '';
    const data = {
      celId: selectedId,
      celName: selectedName,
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
    if (!data.celId) errors.push('Válassz úti célt / szállást.');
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
      summary: `${data.nev} · ${data.vendegek} fő · ${data.ejszakak} éj · érk.: ${data.erkezes} · cél: ${data.celName}`
    };
    saveBooking(booking);
    form.reset();
    formMsg.style.color = '#34d399';
    formMsg.textContent = 'Foglalás mentve (helyben tárolva).';
    renderBookings();
  });
}

function saveBooking(b) {
  const list = JSON.parse(localStorage.getItem('bookings') || '[]');
  list.push(b);
  localStorage.setItem('bookings', JSON.stringify(list));
}

function renderBookings() {
  if (!bookingList) return;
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

function loadLodgingDetailFromQuery() {
  if (!detailSection) return;
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const item = lodgings.find(l => l.id === id) || lodgings[0];
  showDetail(item);
}

function loadSightDetailFromQuery() {
  if (!sightDetail) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const item = sights.find(s => s.id === id) || sights[0];
  showSight(item);
}

renderLodgings();
renderSights();
renderBookings();
if (detailSection) loadLodgingDetailFromQuery();
if (sightDetail) loadSightDetailFromQuery();
