// Tartalom: szállások, látnivalók, kártyák, részletek, űrlap, hamburger, localStorage

const szallasok = [
  { id: 1, nev: 'Duna Panorama', varos: 'Budapest', ferohely: 4, ar: 18000, kep: 'images/szallas1M.jpg', leiras: 'Belvárosi apartman nagy ablakokkal és gyors wifivel, pároknak és családoknak.' },
  { id: 2, nev: 'Balaton Part', varos: 'Tihany', ferohely: 3, ar: 15000, kep: 'images/szallas2M.jpg', leiras: 'Stéges balatoni apartman naplemente-kilátással és közeli stranddal.' },
  { id: 3, nev: 'Pannon Terasz', varos: 'Pécs', ferohely: 5, ar: 17000, kep: 'images/szallas3M.jpg', leiras: 'Teraszos lakás a belvárosban, kávézókkal és múzeumokkal a sarkon.' },
  { id: 4, nev: 'Szegedi Liget', varos: 'Szeged', ferohely: 4, ar: 14000, kep: 'images/szallas4M.jpg', leiras: 'Kertkapcsolatos otthon csendes utcában, klímával és parkolóval.' },
  { id: 5, nev: 'Mátra Faház', varos: 'Mátrafüred', ferohely: 6, ar: 19000, kep: 'images/szallas5M.jpg', leiras: 'Hegyi faház kandallóval, túraösvények és sípályák közelében.' },
  { id: 6, nev: 'Siófoki Stúdió', varos: 'Siófok', ferohely: 2, ar: 13000, kep: 'images/szallas6M.jpg', leiras: 'Víz közeli stúdió erkéllyel, sétatávolságra a kikötőtől és a promenádtól.' },
  { id: 7, nev: 'Kecskeméti Loft', varos: 'Kecskemét', ferohely: 3, ar: 12500, kep: 'images/szallas7M.jpg', leiras: 'Loft stílus ipari hangulattal, tágas nappalival és gyors internettel.' },
  { id: 8, nev: 'Barokk Apartman', varos: 'Győr', ferohely: 4, ar: 16000, kep: 'images/szallas8M.jpg', leiras: 'Barokk belvárosi lakás, sétatávolságra a Széchenyi térről.' },
  { id: 9, nev: 'Miskolci Hegylak', varos: 'Miskolc', ferohely: 3, ar: 13500, kep: 'images/szallas9M.jpg', leiras: 'Hegyi levegő, modern enteriőr, a lillafüredi kirándulások bázisa.' },
  { id: 10, nev: 'Egri Vár Apartman', varos: 'Eger', ferohely: 4, ar: 15500, kep: 'images/szallas10M.jpg', leiras: 'Várközeli apartman borospincék és termálfürdő közelében.' },
  { id: 11, nev: 'Soproni Apartman', varos: 'Sopron', ferohely: 5, ar: 16500, kep: 'images/szallas11M.jpg', leiras: 'Jó elhelyezkedéssel, csendes környezetben.' },
  { id: 12, nev: 'Debreceni Park', varos: 'Debrecen', ferohely: 4, ar: 15000, kep: 'images/szallas12M.jpg', leiras: 'Parkszéli lakás villamosközelben, családbarát felszereltséggel.' },
];

const latnivalok = [
  {
    id: 'fisher',
    nev: 'Halászbástya',
    varos: 'Budapest',
    kep: 'images/latnivalo1M.jpg',
    leiras: 'Neoromán kilátó a Várnegyedben, ahonnan a Duna és a Parlament panorámája tárul elénk. Esti kivilágításban különösen látványos, a lépcsők és teraszok között fotópontok sorakoznak. A közeli macskaköves utcák miatt érdemes ráérős, 20-30 perces sétát beiktatni. A Halászbástya boltívei és szobrai a város egyik legromantikusabb része, a tér alatt hangulatos kávézók várnak. A Szentháromság tér és a Mátyás-templom két perc séta, így könnyen összeköthető egy fél napos kiruccanással.',
    tipp: 'Naplemente előtt fél órával érkezz, így látod nappal és a fénygyújtás utáni ragyogást is. A teraszok szabadon látogathatók. Ha fotózol, a korlátoknál mindig akad egy üres sarok, várj 1-2 percet.',
  },
  {
    id: 'tihany',
    nev: 'Apátság',
    varos: 'Tihany',
    kep: 'images/latnivalo2M.jpg',
    leiras: 'Barokk apátság a félsziget tetején, ikonikus balatoni panorámával. A templom csendes, hűvös belső tere jól esik a nyári melegben, a domboldalon levendulás és kis utcák vezetnek lefelé. A kilátóteraszról szinte az egész tavat látni. A múzeumi kiállítás rövid, de jó kontextust ad a bencések történetéről. A falu éttermei és cukrászdái pár perc sétára vannak, így könnyű ebédet is beiktatni.',
    tipp: 'A délelőtti órákban kevesebb a busz, ilyenkor a parkolók is kevésbé telnek meg. Levendulaszezonban hagyj időt fotózni és kóstolni. A domboldal lefelé meredekebb, kényelmes cipő jól jön.',
  },
  {
    id: 'pecs',
    nev: 'Dóm',
    varos: 'Pécs',
    kep: 'images/latnivalo3M.jpg',
    leiras: 'Ezeréves bazilika, négy tornyával uralja a városképet. A katedrális belsejében színes freskók és kincstár vár, az altemplom hűvösében római kövek rejtőznek. A környező tér tágas, így könnyű megállni és ránézni messziről is. A kert és a sétányok árnyékosak, nyáron is kellemes itt időzni. A közelben ott a Zsolnay Negyed és a dzsámi, így egy délután alatt több ikonikus pontot is bejárhatsz.',
    tipp: 'Ha felmész a toronyba, számolj lépcsőkkel, de a kilátás cserébe 360°. A belépőhöz legyen nálad egy kevés készpénz. Torony után ülj le a téren: naplemente előtt szép a fény a homlokzaton.',
  },
  {
    id: 'szeged',
    nev: 'Dóm tér',
    varos: 'Szeged',
    kep: 'images/latnivalo4M.jpg',
    leiras: 'Monumentális tér árkádokkal, zenélő órával és fesztiválokkal. A hatalmas felület miatt mindig van hely leülni, a Tisza-part pár perc séta. A dóm vörös téglái és a víz közelsége miatt fotózni is hálás hely. Adventkor forralt bor illata tölti be a teret, nyáron pedig szabadtéri koncertek szólnak. A környéken sok egyetemi kávézó van, így könnyű megpihenni a séta után.',
    tipp: 'Nyáron estefelé a legkellemesebb, a kőburkolat ilyenkor kevésbé forró. Koncertek idején érkezz korán ülőhelyért. Ha csendet szeretnél, válaszd a kora reggeli órákat.',
  },
  {
    id: 'kekes',
    nev: 'Kékestető',
    varos: 'Mátra',
    kep: 'images/latnivalo5M.jpg',
    leiras: 'Magyarország legmagasabb pontja, kilátóval és sípályákkal. Tiszta időben messze ellátni, télen havas táj, nyáron hűvös erdei ösvények várnak. A tetőn büfék és padok segítenek pihenni. A túraösvények rövidebb, családbarát körökben is bejárhatók, így nem csak profi túrázóknak élmény. Télen a sílift és a szánkópálya, nyáron a bringás szerpentin ad plusz programot.',
    tipp: 'Réteges öltözék jól jön: fent 4-6 fokkal hűvösebb. A parkolótól rövid kaptató vezet a csúcsig, de jól járható. Ha kilátóba mennél, szeles időben is stabil a torony, csak sapkát vigyél.',
  },
  {
    id: 'viztorony',
    nev: 'Vízitorony',
    varos: 'Siófok',
    kep: 'images/latnivalo6M.jpg',
    leiras: 'Ikonikus, felújított víztorony panorámás kilátással és kávézóval. Az üveglifttel gyorsan fent vagy, fentről a parti sáv és a kikötő is jól látszik. A belváros közepén áll, így könnyű beiktatni egy balatoni napba. A torony aljában infópult és ajándékbolt van, így eső esetén is jó menedék. A környező sétálóutca estére megtelik zenével és street fooddal.',
    tipp: 'Hétköznap délelőtt a legkisebb a sor. A kilátó szintje zárt, így szeles időben is kényelmes program. Ha bringával jössz, a torony mellett vannak támaszok és kamerás közterület.',
  },
  {
    id: 'cifra',
    nev: 'Cifrapalota',
    varos: 'Kecskemét',
    kep: 'images/latnivalo7M.jpg',
    leiras: 'Szecessziós remekmű díszes homlokzattal, belül kiállításokkal. A színes mázas kerámiák és hullámzó formák miatt minden oldalról más arcát mutatja. A belvárosban sétálva hamar ideérsz a főtérről. A belső termekben várostörténeti és néprajzi anyag is van, légkondicionált terekben. A homlokzat esti megvilágításban is fotózható, kevésbé zsúfolt.',
    tipp: 'Érdemes körbejárni az épületet fotóval, majd bemenni a múzeumba. Hétvégén délelőtt csendesebb. A főtéren parkolók hamar telnek, számolj plusz pár perces sétával.',
  },
  {
    id: 'gyor',
    nev: 'Püspökvár',
    varos: 'Győr',
    kep: 'images/latnivalo8M.jpg',
    leiras: 'Történelmi erőd a Duna partján, toronnyal és múzeummal. A várfalról és a sétányról szép kilátás nyílik a folyóágakra, a belső udvar árnyas. A környéken kávézók és vízparti padok vannak. A torony kilátója kis alapterületű, ezért érdemes várni, hogy legyen hely. A rakparti sétányon szobrok és infótáblák mesélnek a város múltjáról.',
    tipp: 'Naplemente előtt jó itt megállni, a víz felett narancs fény csillan. A torony lépcsői szűkek, kényelmes cipő ajánlott. A rakpart hűvösebb, vigyél egy vékony pulcsit, ha leülős programot tervezel.',
  },
  {
    id: 'lilla',
    nev: 'Lillafüredi vízesés',
    varos: 'Miskolc',
    kep: 'images/latnivalo9M.jpg',
    leiras: 'Mesés vízesés a függőkert alatt, sétautakkal és barlangokkal a közelben. A Palotaszálló és a Hámori-tó együtt adják a látványt, a vízpermet nyáron hűsít. Rövid, de látványos kiruccanás családdal is. A függőkert lépcsős szintjein kis pihenők vannak, ahonnan jól látszik a vízpermet. A kisvasút állomása pár percre van, így kombinálhatod egy erdei úttal is.',
    tipp: 'Kora délelőtt vagy késő délután kevésbé zsúfolt. A vízesés alá vigyél csúszásmentes cipőt. Eső után a sziklák csúszósabbak, ilyenkor a felső kilátópont biztonságosabb.',
  },
  {
    id: 'eger',
    nev: 'Egri Vár',
    varos: 'Eger',
    kep: 'images/latnivalo10M.jpg',
    leiras: 'Történelmi várkomplexum, bástyákkal és kazamatákkal. A falakról belátható az egész város, a kiállítások segítenek megérteni a török kori ostromot. Nagy terület, így érdemes kényelmes cipőben jönni. A kazamaták hűvösek, nyáron jó menedéket adnak a forróság elől. A várudvaron gyakran tartanak korhű bemutatót, érdemes ránézni a napi programra.',
    tipp: 'Délutánra a kőfalak átmelegszenek, árnyék kevés, ezért kalap és víz jól jön. A felső részekhez kisebb emelkedők vezetnek. A kazamatákban alacsonyabb a belmagasság, hajolj le a gerendáknál.',
  },
  {
    id: 'ferto',
    nev: 'Fertő-tó',
    varos: 'Sopron',
    kep: 'images/latnivalo11M.jpg',
    leiras: 'Világörökségi tó nádasokkal, madármegfigyelő tornyokkal és kerékpárúttal. Tavasztól őszig más arcát mutatja, a határmenti falvakból több kilátópont is elérhető. Nyáron vízi sportok, ősszel madárvonulás teszi izgalmassá. A szikes partok és stégek változatos fotótémát adnak, a nádasok között gyakran látni gémeket és récéket. Több helyen bérelhetsz kenut vagy SUP-ot, ha vízre mennél.',
    tipp: 'Bringával a legegyszerűbb körbejárni; a szél miatt szélálló felső jól jön. Figyelj a naplementére, nagyon szép fényt kap a víz. A madárlesekhez vigyél távcsövet vagy teleobjektívet, megtérül.',
  },
  {
    id: 'nagyerdo',
    nev: 'Nagyerdő',
    varos: 'Debrecen',
    kep: 'images/latnivalo12M.jpg',
    leiras: 'Debrecen zöld tüdeje, parkerdő sétányokkal, állatkerttel és stranddal. A modern szabadtéri színpad és a Békás-tó környéke sok árnyékot ad, így nyári melegben is jól esik itt lenni. Hosszabb sétához és családi programhoz is jó választás. Az Egyetem-tér felől érkezve széles, babakocsibarát utak vezetnek a tóig. Ősszel különösen szép, amikor a fák aranyba borulnak és a víztükör visszaveri a színeket.',
    tipp: 'Korai órákban a legnyugodtabb, délután a játszóterek telnek meg. A tó körül kávézók és padok várnak. Ha piknikeznél, a tó melletti füves részeken sok a pad és szemetes, könnyű helyet találni.',
  },
];

// DOM elemek
const szallasRacs = document.getElementById('szallas-racs');
const reszletSzekcio = document.getElementById('reszletek');
const reszletCim = document.getElementById('reszlet-cim');
const reszletKep = document.getElementById('reszlet-kep');
const reszletHely = document.getElementById('reszlet-hely');
const reszletFerohely = document.getElementById('reszlet-ferohely');
const reszletLeiras = document.getElementById('reszlet-leiras');
const alapArElem = document.getElementById('alapar');
const osszegElem = document.getElementById('osszeg');
const napokMezo = document.getElementById('napok');
const vendegekMezo = document.getElementById('vendegek');
const reszletZaro = document.getElementById('reszlet-bezar');
const reszletFoglalasGomb = document.getElementById('reszlet-foglalas');
const celValaszto = document.getElementById('cel');

const latnivaloRacs = document.getElementById('latnivalo-racs');
const latnivaloReszletSzekcio = document.getElementById('latnivalo-reszlet');
const latnivaloCim = document.getElementById('latnivalo-cim');
const latnivaloLeiras = document.getElementById('latnivalo-leiras');
const latnivaloKep = document.getElementById('latnivalo-kep');
const latnivaloVaros = document.getElementById('latnivalo-varos');
const latnivaloTipp = document.getElementById('latnivalo-tipp');
const latnivaloZaro = document.getElementById('latnivalo-bezar');

const foglalasUrlap = document.getElementById('foglalas-urlap');
const urlapUzenet = document.getElementById('urlap-uzenet');
const foglalasLista = document.getElementById('foglalas-lista');

// Hamburger menü
const menuKapcsolok = document.querySelectorAll('.menu-toggle');
menuKapcsolok.forEach(gomb => {
  const navigaciosLinkek = gomb.nextElementSibling;
  gomb.addEventListener('click', () => {
    if (navigaciosLinkek && navigaciosLinkek.classList.contains('nav-links')) {
      navigaciosLinkek.classList.toggle('open');
    }
  });
});

let aktivSzallas = szallasok[0];

function megjelenitSzallasok() {
  if (!szallasRacs) return;
  szallasRacs.innerHTML = '';
  szallasok.forEach(szallas => {
    const kartya = document.createElement('article');
    kartya.className = 'card';
    kartya.innerHTML = `
      <img src="${szallas.kep}" alt="${szallas.nev}" loading="lazy">
      <div>
        <h3>${szallas.nev}</h3>
        <p class="meta">${szallas.varos} · ${szallas.ferohely} férőhely</p>
        <p class="muted">${szallas.leiras}</p>
      </div>
    `;
    kartya.addEventListener('click', () => {
      window.location.href = `szallas-reszlet.html?id=${szallas.id}`;
    });
    szallasRacs.appendChild(kartya);
  });
}

function megjelenitReszlet(szallas) {
  if (!reszletSzekcio) return;
  aktivSzallas = szallas;
  reszletCim.textContent = szallas.nev;
  reszletKep.src = szallas.kep;
  reszletHely.textContent = `Város: ${szallas.varos}`;
  reszletFerohely.textContent = `Férőhely: ${szallas.ferohely}`;
  reszletLeiras.textContent = szallas.leiras;
  alapArElem.textContent = szallas.ar.toLocaleString();
  if (reszletFoglalasGomb) {
    reszletFoglalasGomb.href = `foglalas.html?cel=${szallas.id}`;
  }
  osszegSzamol();
  reszletSzekcio.classList.remove('hidden');
  reszletSzekcio.scrollIntoView({ behavior: 'smooth' });
}

function osszegSzamol() {
  if (!napokMezo || !vendegekMezo || !osszegElem) return;
  const napokSzama = Math.max(1, Number(napokMezo.value) || 1);
  const vendegekSzama = Math.max(1, Number(vendegekMezo.value) || 1);
  const vegosszeg = napokSzama * aktivSzallas.ar * vendegekSzama;
  osszegElem.textContent = vegosszeg.toLocaleString();
}

if (napokMezo) napokMezo.addEventListener('input', osszegSzamol);
if (vendegekMezo) vendegekMezo.addEventListener('input', osszegSzamol);
if (reszletZaro && reszletSzekcio) reszletZaro.addEventListener('click', () => reszletSzekcio.classList.add('hidden'));

function megjelenitLatnivalok() {
  if (!latnivaloRacs) return;
  latnivaloRacs.innerHTML = '';
  latnivalok.forEach(latnivalo => {
    const kartya = document.createElement('article');
    kartya.className = 'card';
    kartya.innerHTML = `
      <img src="${latnivalo.kep}" alt="${latnivalo.nev}" loading="lazy">
      <h3>${latnivalo.nev}</h3>
      <p class="meta">${latnivalo.varos}</p>
    `;
    kartya.addEventListener('click', () => {
      window.location.href = `latnivalo-reszlet.html?id=${latnivalo.id}`;
    });
    latnivaloRacs.appendChild(kartya);
  });
}

function megjelenitLatnivalo(latnivalo) {
  if (!latnivaloCim) return;
  latnivaloCim.textContent = `${latnivalo.nev} - ${latnivalo.varos}`;
  if (latnivaloLeiras) latnivaloLeiras.textContent = latnivalo.leiras;
  if (latnivaloTipp) latnivaloTipp.textContent = latnivalo.tipp || '';
  if (latnivaloKep) latnivaloKep.src = latnivalo.kep;
  if (latnivaloVaros) latnivaloVaros.textContent = latnivalo.varos;
  if (latnivaloReszletSzekcio) latnivaloReszletSzekcio.classList.remove('hidden');
  if (latnivaloReszletSzekcio) latnivaloReszletSzekcio.scrollIntoView({ behavior: 'smooth' });
}

if (latnivaloZaro && latnivaloReszletSzekcio) latnivaloZaro.addEventListener('click', () => latnivaloReszletSzekcio.classList.add('hidden'));

function toltiCelValaszto() {
  if (!celValaszto) return;
  szallasok.forEach(szallas => {
    const opcio = document.createElement('option');
    opcio.value = String(szallas.id);
    opcio.textContent = `${szallas.nev} - ${szallas.varos}`;
    celValaszto.appendChild(opcio);
  });
  const parameterek = new URLSearchParams(window.location.search);
  const elovalasztottId = parameterek.get('cel');
  if (elovalasztottId) {
    celValaszto.value = elovalasztottId;
  }
}

if (foglalasUrlap) {
  toltiCelValaszto();
  foglalasUrlap.addEventListener('submit', (e) => {
    e.preventDefault();
    urlapUzenet.textContent = '';
    const celAzonosito = foglalasUrlap.cel.value;
    const valasztottSzallas = szallasok.find(szallas => String(szallas.id) === celAzonosito);
    const celMegnevezes = valasztottSzallas ? `${valasztottSzallas.nev} (${valasztottSzallas.varos})` : '';
    const adat = {
      celAzonosito,
      celMegnevezes,
      nev: foglalasUrlap.nev.value.trim(),
      email: foglalasUrlap.email.value.trim(),
      erkezes: foglalasUrlap.erkezes.value,
      ejszakak: Number(foglalasUrlap.ejszakak.value),
      vendegek: Number(foglalasUrlap.vendegszam.value),
      fizetes: foglalasUrlap.fizetes.value,
      megjegyzes: foglalasUrlap.megjegyzes.value.trim(),
      adatkezeles: foglalasUrlap.adatkezeles.checked,
    };

    const hibak = [];
    if (!adat.celAzonosito) hibak.push('Válassz úti célt / szállást.');
    if (!adat.nev) hibak.push('Név kötelező.');
    if (!adat.email || !/^\S+@\S+\.\S+$/.test(adat.email)) hibak.push('Valós email cím kell.');
    if (!adat.erkezes) hibak.push('Érkezés dátuma kötelező.');
    if (!adat.ejszakak || adat.ejszakak < 1) hibak.push('Legalább 1 éjszaka.');
    if (!adat.vendegek || adat.vendegek < 1) hibak.push('Legalább 1 vendég.');
    if (!adat.fizetes) hibak.push('Válassz fizetési módot.');
    if (!adat.adatkezeles) hibak.push('Fogadd el az adatkezelést.');

    if (hibak.length) {
      urlapUzenet.style.color = '#f87171';
      urlapUzenet.textContent = hibak.join(' ');
      return;
    }

    const foglalas = {
      ...adat,
      id: Date.now(),
      osszefoglalo: `${adat.nev} · ${adat.vendegek} fő · ${adat.ejszakak} éj · Érk.: ${adat.erkezes} · cél: ${adat.celMegnevezes}`,
      summary: `${adat.nev} · ${adat.vendegek} fő · ${adat.ejszakak} éj · Érk.: ${adat.erkezes} · cél: ${adat.celMegnevezes}`,
    };
    foglalastMent(foglalas);
    foglalasUrlap.reset();
    urlapUzenet.style.color = '#34d399';
    urlapUzenet.textContent = 'Foglal s mentve (helyben t rolva).';
    megjelenitFoglalasok();
  });
}

function foglalastMent(foglalas) {
  const lista = JSON.parse(localStorage.getItem('bookings') || '[]');
  lista.push(foglalas);
  localStorage.setItem('bookings', JSON.stringify(lista));
}

function megjelenitFoglalasok() {
  if (!foglalasLista) return;
  const lista = JSON.parse(localStorage.getItem('bookings') || '[]');
  foglalasLista.innerHTML = '';
  if (!lista.length) {
    foglalasLista.innerHTML = '<li class="muted">M‚g nincs leadott foglal s.</li>';
    return;
  }
  lista.forEach(foglalas => {
    const osszefoglalo = foglalas.osszefoglalo || foglalas.summary;
    const elem = document.createElement('li');
    elem.textContent = osszefoglalo;
    foglalasLista.appendChild(elem);
  });
}

function betoltSzallasReszletUrlbol() {
  if (!reszletSzekcio) return;
  const parameterek = new URLSearchParams(window.location.search);
  const id = Number(parameterek.get('id'));
  const talalat = szallasok.find(szallas => szallas.id === id) || szallasok[0];
  megjelenitReszlet(talalat);
}

function betoltLatnivaloReszletUrlbol() {
  if (!latnivaloReszletSzekcio) return;
  const parameterek = new URLSearchParams(window.location.search);
  const id = parameterek.get('id');
  const talalat = latnivalok.find(latnivalo => latnivalo.id === id) || latnivalok[0];
  megjelenitLatnivalo(talalat);
}

megjelenitSzallasok();
megjelenitLatnivalok();
megjelenitFoglalasok();
if (reszletSzekcio) betoltSzallasReszletUrlbol();
if (latnivaloReszletSzekcio) betoltLatnivaloReszletUrlbol();
