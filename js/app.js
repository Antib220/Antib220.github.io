// Tartalom: szállások, látnivalók, kártyák, részletek, űrlap, hamburger, localStorage

const lodgings = [
  { id: 1, name: 'Duna Panorama', city: 'Budapest', beds: 4, price: 18000, img: 'images/szallas1M.jpg', desc: 'Belvárosi apartman, nagy ablakokkal és gyors wifi, pároknak és családoknak.' },
  { id: 2, name: 'Balaton Part', city: 'Tihany', beds: 3, price: 15000, img: 'images/szallas2M.jpg', desc: 'Stéges balatoni apartman, naplemente kilátással és közeli stranddal.' },
  { id: 3, name: 'Pannon Terasz', city: 'Pécs', beds: 5, price: 17000, img: 'images/szallas3M.jpg', desc: 'Teraszos lakás a belvárosban, kávézókkal és múzeumokkal a sarkon.' },
  { id: 4, name: 'Szegedi Liget', city: 'Szeged', beds: 4, price: 14000, img: 'images/szallas4M.jpg', desc: 'Kertkapcsolatos otthon csendes utcában, klímával és parkolóval.' },
  { id: 5, name: 'Mátra Faház', city: 'Mátrafüred', beds: 6, price: 19000, img: 'images/szallas5M.jpg', desc: 'Hegyi faház kandallóval, túraösvények és sípályák közelében.' },
  { id: 6, name: 'Siófoki Stúdió', city: 'Siófok', beds: 2, price: 13000, img: 'images/szallas6M.jpg', desc: 'Víz közeli stúdió erkéllyel, sétatávolságra a kikötőtől és a promenádtól.' },
  { id: 7, name: 'Kecskeméti Loft', city: 'Kecskemét', beds: 3, price: 12500, img: 'images/szallas7M.jpg', desc: 'Loft stílus ipari hangulattal, tágas nappalival és gyors internettel.' },
  { id: 8, name: 'Barokk Apartman', city: 'Győr', beds: 4, price: 16000, img: 'images/szallas8M.jpg', desc: 'Barokk belvárosi lakás, sétatávolságra a Széchenyi térről.' },
  { id: 9, name: 'Miskolci Hegylak', city: 'Miskolc', beds: 3, price: 13500, img: 'images/szallas9M.jpg', desc: 'Hegyi levegő, modern enteriőr, a Lillafüredi kirándulások bázisa.' },
  { id: 10, name: 'Egri Vár Apartman', city: 'Eger', beds: 4, price: 15500, img: 'images/szallas10M.jpg', desc: 'Várközeli apartman borospincék és termálfürdő közelében.' },
  { id: 11, name: 'Soproni Apartman', city: 'Sopron', beds: 5, price: 16500, img: 'images/szallas11M.jpg', desc: 'Jó elhelyezkedéssel, csendes környezetben.' },
  { id: 12, name: 'Debreceni Park', city: 'Debrecen', beds: 4, price: 15000, img: 'images/szallas12M.jpg', desc: 'Parkszéli lakás villamosközelben, családbarát felszereltséggel.' },
];

const sights = [
  {
    id: 'fisher',
    name: 'Halászbástya',
    city: 'Budapest',
    img: 'images/latnivalo1M.jpg',
    desc: 'Neoromán kilátó a Várnegyedben, ahonnan a Duna és a Parlament panorámája tárul elénk. Esti kivilágításban különösen látványos, a lépcsők és teraszok között fotópontok sorakoznak. A közeli macskaköves utcák miatt érdemes ráérős, 20–30 perces sétát beiktatni. A Halászbástya boltívei és szobrai a város egyik legromantikusabb része, a tér alatt hangulatos kávézók várnak. A Szentháromság tér és a Mátyás-templom két perc séta, így könnyen összeköthető egy fél napos kiruccanással.',
    tip: 'Naplemente előtt fél órával érkezz, így látod nappal és a fénygyújtás utáni ragyogást is. A teraszok szabadon látogathatók. Ha fotózol, a korlátokhoz közel mindig akad egy üres sarok, várj 1-2 percet.',
  },
  {
    id: 'tihany',
    name: 'Apátság',
    city: 'Tihany',
    img: 'images/latnivalo2M.jpg',
    desc: 'Barokk apátság a félsziget tetején, ikonikus balatoni panorámával. A templom csendes, hűvös belső tere jól esik a nyári melegben, a domboldalon levendulás és kis utcák vezetnek lefelé. A kilátóteraszról szinte az egész tó ívét látni. A múzeumi kiállítás rövid, de jó kontextust ad a bencések történetéről. A falu éttermei és cukrászdái pár perc sétára vannak, így könnyű ebédet is beiktatni.',
    tip: 'A délelőtti órákban kevesebb a busz, ilyenkor a parkolók is kevésbé telnek meg. Levendulaszezonban hagyj időt fotózni és kóstolni. A domboldal lefelé meredekebb, kényelmes cipő jól jön.',
  },
  {
    id: 'pecs',
    name: 'Dóm',
    city: 'Pécs',
    img: 'images/latnivalo3M.jpg',
    desc: 'Ezeréves bazilika, négy tornyával uralja a városképet. A katedrális belsejében színes freskók és kincstár vár, az altemplom hűvösében római kövek rejtőznek. A környező tér tágas, így könnyű megállni és ránézni messziről is. A kert és a sétányok árnyékosak, nyáron is kellemes itt időzni. A közelben ott a Zsolnay Negyed és a dzsámi, így egy délután alatt több ikonikus pontot is bejárhatsz.',
    tip: 'Ha felmész a toronyba, számolj lépcsőkkel, de a kilátás cserébe 360°. A belépőhöz legyen nálad egy kevés készpénz. Torony után ülj le a téren: naplemente előtt szép a fény a homlokzaton.',
  },
  {
    id: 'szeged',
    name: 'Dóm tér',
    city: 'Szeged',
    img: 'images/latnivalo4M.jpg',
    desc: 'Monumentális tér árkádokkal, zenélő órával és fesztiválokkal. A hatalmas felület miatt mindig van hely leülni, a Tisza-part pár perc séta. A dóm vörös téglái és a víz közelsége miatt fotózni is hálás hely. Adventkor forralt bor illata tölti be a teret, nyáron pedig szabadtéri koncertek szólnak. A környéken sok egyetemi kávézó van, így könnyű megpihenni a séta után.',
    tip: 'Nyáron estefelé a legkellemesebb, a kőburkolat ilyenkor kevésbé forró. Koncertek idején érkezz korán ülőhelyért. Ha csendet szeretnél, válaszd a kora reggeli órákat.',
  },
  {
    id: 'kekes',
    name: 'Kékestető',
    city: 'Mátra',
    img: 'images/latnivalo5M.jpg',
    desc: 'Magyarország legmagasabb pontja, kilátóval és sípályákkal. Tiszta időben messze ellátni, télen havas táj, nyáron hűvös erdei ösvények várnak. A tetőn büfék és padok segítenek pihenni. A túraösvények rövidebb, családbarát körökben is bejárhatók, így nem csak profi túrázóknak élmény. Télen a sílift és a szánkópálya, nyáron a bringás szerpentin ad plusz programot.',
    tip: 'Réteges öltözék jól jön: fent 4–6 fokkal hűvösebb. A parkolótól rövid kaptató vezet a csúcsig, de jól járható. Ha kilátóba mennél, szeles időben is stabil a torony, csak sapkát vigyél.',
  },
  {
    id: 'viztorony',
    name: 'Víztorony',
    city: 'Siófok',
    img: 'images/latnivalo6M.jpg',
    desc: 'Ikonikus, felújított víztorony panorámás kilátással és kávézóval. Az üveglifttel gyorsan fent vagy, fentről a parti sáv és a kikötő is jól látszik. A belváros közepén áll, így könnyű beiktatni egy balatoni napba. A torony aljában infópult és ajándékbolt van, így eső esetén is jó menedék. A környező sétálóutca estékre megtelik zenével és street fooddal.',
    tip: 'Hétköznap délelőtt a legkisebb a sor. A kilátó szintje zárt, így szeles időben is kényelmes program. Ha bringával jössz, a torony mellett vannak támaszok és kamerás közterület.',
  },
  {
    id: 'cifra',
    name: 'Cifrapalota',
    city: 'Kecskemét',
    img: 'images/latnivalo7M.jpg',
    desc: 'Szecessziós remekmű díszes homlokzattal, belül kiállításokkal. A színes mázas kerámiák és hullámzó formák miatt minden oldalról más arcát mutatja. A belvárosban sétálva hamar ideérsz a főtérről. A belső termekben várostörténeti és néprajzi anyag is van, légkondicionált terekben. A homlokzat esti megvilágításban is fotózható, kevésbé zsúfolt.',
    tip: 'Érdemes körbejárni az épületet fotóval, majd bemenni a múzeumba. Hétvégén délelőtt csendesebb. A főtéren parkolók hamar telnek, számolj plusz pár perces sétával.',
  },
  {
    id: 'gyor',
    name: 'Püspökvár',
    city: 'Győr',
    img: 'images/latnivalo8M.jpg',
    desc: 'Történelmi erőd a Duna partján, toronnyal és múzeummal. A várfalról és a sétányról szép kilátás nyílik a folyóágakra, a belső udvar árnyas. A környéken kávézók és vízparti padok vannak. A torony kilátója kis alapterületű, ezért érdemes várni, hogy legyen hely. A rakparti sétányon szobrok és infótáblák mesélnek a város múltjáról.',
    tip: 'Naplemente előtt jó itt megállni, a víz felett narancs fény csillan. A torony lépcsői szűkek, kényelmes cipő ajánlott. A rakpart hűvösebb, vigyél egy vékony pulcsit, ha leülős programot tervezel.',
  },
  {
    id: 'lilla',
    name: 'Lillafüredi vízesés',
    city: 'Miskolc',
    img: 'images/latnivalo9M.jpg',
    desc: 'Mesés vízesés a függőkert alatt, sétautakkal és barlangokkal a közelben. A Palotaszálló és a Hámori-tó együtt adják a látványt, a vízpermet nyáron hűsít. Rövid, de látványos kiruccanás családdal is. A függőkert lépcsős szintjein kis pihenők vannak, ahonnan jól látszik a vízpermet. A kisvasút állomása pár percre van, így kombinálhatod egy erdei úttal is.',
    tip: 'Kora délelőtt vagy késő délután kevésbé zsúfolt. A vízesés alá vigyél csúszásmentes cipőt. Eső után a sziklák csúszósabbak, ilyenkor a felső kilátópont biztonságosabb.',
  },
  {
    id: 'eger',
    name: 'Egri Vár',
    city: 'Eger',
    img: 'images/latnivalo10M.jpg',
    desc: 'Történelmi várkomplexum, bástyákkal és kazamatákkal. A falakról belátható az egész város, a kiállítások segítenek megérteni a török kori ostromot. Nagy terület, így érdemes kényelmes cipőben jönni. A kazamaták hűvösek, nyáron jó menedéket adnak a forróság elől. A várudvaron gyakran tartanak korhű bemutatót, érdemes ránézni a napi programra.',
    tip: 'Délutánra a kőfalak átmelegszenek, árnyék kevés, ezért kalap és víz jól jön. A felső részekhez kisebb emelkedők vezetnek. A kazamatákban alacsonyabb a belmagasság, hajolj le a gerendáknál.',
  },
  {
    id: 'ferto',
    name: 'Fertő-tó',
    city: 'Sopron',
    img: 'images/latnivalo11M.jpg',
    desc: 'Világörökségi tó nádasokkal, madármegfigyelő tornyokkal és kerékpárúttal. Tavasztól őszig más arcát mutatja, a határmenti falvakból több kilátópont is elérhető. Nyáron vízi sportok, ősszel madárvonulás teszi izgalmassá. A szikes partok és stégek változatos fotótémát adnak, a nádasok között gyakran látni gémeket és récéket. Több helyen bérelhetsz kenut vagy SUP-ot, ha vízre mennél.',
    tip: 'Bringával a legegyszerűbb körbejárni; a szél miatt szélálló felső jól jön. Figyelj a naplementére, nagyon szép fényt kap a víz. A madárlesekhez vigyél távcsövet vagy teleobjektívet, megtérül.',
  },
  {
    id: 'nagyerdo',
    name: 'Nagyerdő',
    city: 'Debrecen',
    img: 'images/latnivalo12M.jpg',
    desc: 'Debrecen zöld tüdeje, parkerdő sétányokkal, állatkerttel és stranddal. A modern szabadtéri színpad és a Békás-tó környéke sok árnyékot ad, így nyári melegben is jól esik itt lenni. Hosszabb sétához és családi programhoz is jó választás. Az Egyetem-tér felől érkezve széles, babakocsibarát utak vezetnek a tóig. Ősszel különösen szép, amikor a fák aranyba borulnak és a víztükör visszaveri a színeket.',
    tip: 'Korai órákban a legnyugodtabb, délután a játszóterek telnek meg. A tó körül kávézók és padok várnak. Ha piknikeznél, a tó melletti füves részeken sok a pad és szemetes, könnyű helyet találni.',
  },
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
const sightTip = document.getElementById('sight-tip');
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
  sightTitle.textContent = `${s.name} - ${s.city}`;
  if (sightDesc) sightDesc.textContent = s.desc;
  if (sightTip) sightTip.textContent = s.tip || '';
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
    opt.textContent = `${l.name} - ${l.city}`;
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
      summary: `${data.nev} · ${data.vendegek} fő · ${data.ejszakak} éj · Érk.: ${data.erkezes} · cél: ${data.celName}`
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
