//Adatforrások: kártyák és részletek tartalma
const szallasok = [
  { id: 1, nev: 'Duna Panorama', varos: 'Budapest', ferohely: 4, ar: 18000, kep: 'images/szallas1M.jpg', leiras: 'Belvárosi apartman nagy ablakokkal és gyors wifivel, pároknak és családoknak.' },
  { id: 2, nev: 'Balaton Part', varos: 'Tihany', ferohely: 3, ar: 15000, kep: 'images/szallas2M.jpg', leiras: 'Stéges balatoni apartman naplementés kilátással, strand pár percre.' },
  { id: 3, nev: 'Pannon Terasz', varos: 'Pécs', ferohely: 5, ar: 17000, kep: 'images/szallas3M.jpg', leiras: 'Teraszos lakás a belvárosban, kávézók és múzeumok szomszédságában.' },
  { id: 4, nev: 'Szegedi Liget', varos: 'Szeged', ferohely: 4, ar: 14000, kep: 'images/szallas4M.jpg', leiras: 'Kertkapcsolatos otthon csendes utcában, klímával és parkolóval.' },
  { id: 5, nev: 'Mátra Faház', varos: 'Mátrafüred', ferohely: 6, ar: 19000, kep: 'images/szallas5M.jpg', leiras: 'Hegyi faház kandallóval, túraútvonalakkal és sípályákkal közelben.' },
  { id: 6, nev: 'Siófoki Stúdió', varos: 'Siófok', ferohely: 2, ar: 13000, kep: 'images/szallas6M.jpg', leiras: 'Víz közeli stúdió erkéllyel, a kikötő és promenád sétatávolságra.' },
  { id: 7, nev: 'Kecskeméti Loft', varos: 'Kecskemét', ferohely: 3, ar: 12500, kep: 'images/szallas7M.jpg', leiras: 'Loft ipari hangulattal, tágas nappalival és gyors internettel.' },
  { id: 8, nev: 'Barokk Apartman', varos: 'Győr', ferohely: 4, ar: 16000, kep: 'images/szallas8M.jpg', leiras: 'Barokk belvárosi lakás, pár perc a Széchenyi tértől.' },
  { id: 9, nev: 'Miskolci Hegylak', varos: 'Miskolc', ferohely: 3, ar: 13500, kep: 'images/szallas9M.jpg', leiras: 'Hegyi levegő, modern enteriőr, lillafüredi kirándulások bázisa.' },
  { id: 10, nev: 'Egri Vár Apartman', varos: 'Eger', ferohely: 4, ar: 15500, kep: 'images/szallas10M.jpg', leiras: 'Várközeli apartman borospincékkel és termálfürdőkkel a közelben.' },
  { id: 11, nev: 'Soproni Apartman', varos: 'Sopron', ferohely: 5, ar: 16500, kep: 'images/szallas11M.jpg', leiras: 'Jó elhelyezkedésű, csendes környezetben, családbarát felszereltséggel.' },
  { id: 12, nev: 'Debreceni Park', varos: 'Debrecen', ferohely: 4, ar: 15000, kep: 'images/szallas12M.jpg', leiras: 'Parkszéli lakás villamosközelben, tágas nappalival és erkéllyel.' },
];

const latnivalok = [
  {
    id: 'fisher',
    nev: 'Halászbástya',
    varos: 'Budapest',
    kep: 'images/latnivalo1M.jpg',
    leiras: 'Neoromán kilátó a Várnegyedben, ahonnan a Parlament és a Duna hídjai egyszerre látszanak. Esti kivilágításban különösen látványos, a macskaköves utcákon kávézók sorakoznak. A Mátyás-templom közvetlenül mellette áll, így egy rövid sétával két ikont is bejársz. A teraszokon több szint van, mindig találsz nyugodtabb pontot. Széles korlátok és lépcsők miatt fotózni is kényelmes. A környéken múzeumok és galériák is vannak, fél napra bőséges program.',
    tipp: 'Naplemente előtt 30-40 perccel érkezz, így nappali és esti fényt is látsz. A teraszok szabadon látogathatók, csak a lovagterem fizetős.',
  },
  {
    id: 'tihany',
    nev: 'Apátság',
    varos: 'Tihany',
    kep: 'images/latnivalo2M.jpg',
    leiras: 'Barokk apátság a félsziget tetején, ikonikus panorámával a Balatonra. A templom hűvös, csendes tere nyáron is pihentető, a domboldalon levendulás utak vezetnek le. A kilátóteraszról a tó nagy része belátható, a múzeumi rész rövid, de informatív. A falu éttermei és cukrászdái pár perc séta, így könnyű ebéddel vagy fagyival összekötni. Nyáron sok a bringás, az apátság előtt kerékpártámaszok vannak.',
    tipp: 'Délelőtt kisebb a buszos forgalom, könnyebb parkolni. Levendulaszezonban számolj fotóidővel, és hozz kényelmes cipőt a domboldalra.',
  },
  {
    id: 'pecs',
    nev: 'Dóm',
    varos: 'Pécs',
    kep: 'images/latnivalo3M.jpg',
    leiras: 'Ezeréves bazilika négy toronnyal, kívül-belül díszes homlokzattal. A belső freskók és az altemplom csendje nagy kontraszt a napsütötte térrel. A lépcsők és teraszok miatt több magasságból rálátsz a városra, fotóra ideális. A közelben a dzsámi és a Zsolnay negyed is bejárható egy nap alatt. A téren árnyékos padok és ivókutak segítenek megpihenni.',
    tipp: 'Toronylátogatásnál számolj sok lépcsővel, de a 360° kilátás megéri. A belépőnél legyen nálad készpénz vagy kártya, mindkettőt elfogadják.',
  },
  {
    id: 'szeged',
    nev: 'Dóm tér',
    varos: 'Szeged',
    kep: 'images/latnivalo4M.jpg',
    leiras: 'Monumentális tér árkádsorral és egyetemi hangulattal, hátterében a dóm tornyai. Nyáron szabadtéri programok, koncertek és fesztiválok váltják egymást. A Tisza-part pár perc séta, így könnyű vízparttal kombinálni. A tér tágas, mindig találsz ülőhelyet vagy árnyékot. Körben kávézók és fagylaltozók várnak, esti fényben különösen hangulatos.',
    tipp: 'Koncertnél érkezz korán, hogy jó helyet találj. Csendesebb élményhez válaszd a kora reggelt vagy a késő estét.',
  },
  {
    id: 'kekes',
    nev: 'Kékestető',
    varos: 'Mátra',
    kep: 'images/latnivalo5M.jpg',
    leiras: 'Magyarország legmagasabb pontja 1014 méteren, kilátóval és erdei sétákkal. Tiszta időben messzire ellátsz, télen havas táj és sípálya vár. Nyáron hűvösebb a levegő, jól esik a fenyőillat és a csend. A csúcsnál büfék és padok vannak, rövid pihenőre ideális. A parkolótól rövid, de emelkedős séta vezet fel, babakocsival is járható.',
    tipp: 'Öltözz rétegesen, fent 4-6 fokkal hűvösebb. Szeles időben a torony tetején is stabil a kilátó, de sapka jól jön.',
  },
  {
    id: 'viztorony',
    nev: 'Víztorony',
    varos: 'Siófok',
    kep: 'images/latnivalo6M.jpg',
    leiras: 'Felújított víztorony a város közepén, üveglifttel és körpanorámás kilátóval. Fentről a part, a kikötő és a sétány egyszerre látszik. A torony aljában kávézó és ajándékbolt működik, esős időben is menedék. Estére a környék megtelik utcazenészekkel és street food pultokkal. A belvárosból pár perc séta, biciklitámasz is van a bejáratnál.',
    tipp: 'Hétköznap délelőtt a legkisebb a sor. A zárt kilátó miatt szeles időben is komfortos program.',
  },
  {
    id: 'cifra',
    nev: 'Cifrapalota',
    varos: 'Kecskemét',
    kep: 'images/latnivalo7M.jpg',
    leiras: 'Szecessziós ékkő színes, hullámzó homlokzattal és mázas kerámiákkal. Minden oldalról más arcot mutat, érdemes körbejárni fotóval. Belül múzeum működik állandó és időszaki kiállításokkal. A főtér pár perc, sok kávézó és fagyizó van a közelben. Esti megvilágításban is különleges, ilyenkor kevesebb a látogató.',
    tipp: 'Fotózáshoz járd körbe az épületet, majd menj be a múzeumba. Hétvégén délelőtt a legcsendesebb.',
  },
  {
    id: 'gyor',
    nev: 'Püspökvár',
    varos: 'Győr',
    kep: 'images/latnivalo8M.jpg',
    leiras: 'Történelmi erőd a Mosoni-Duna partján, toronnyal és múzeummal. A várfalról és a sétányról szépen látszanak a folyók és hidak. Az udvar árnyas, padokkal és információs táblákkal. A torony kilátója kicsi, így érdemes türelmesen várni a sorodra. A környéken kávézók és vízparti padok vannak pihenéshez.',
    tipp: 'Naplemente előtt érkezz, a vízen szép narancs fény tükröződik. A torony lépcsői szűkek, kényelmes cipő ajánlott.',
  },
  {
    id: 'lilla',
    nev: 'Lillafüredi vízesés',
    varos: 'Miskolc',
    kep: 'images/latnivalo9M.jpg',
    leiras: 'Mesés vízesés a függőkert alatt, a Palotaszálló és a Hámori-tó közelségében. Rövid, de látványos séták vezetnek a vízpermethez, nyáron hűsítő. A közelben barlangok és erdei ösvények vannak, családbarát útvonalakkal. A függőkert teraszairól több szögből fotózható a vízesés. A kisvasút megállója is a közelben van, így kirándulással is összeköthető.',
    tipp: 'Kora délelőtt vagy késő délután kevésbé zsúfolt. Eső után csúszós lehet, hozz csúszásmentes cipőt.',
  },
  {
    id: 'eger',
    nev: 'Egri Vár',
    varos: 'Eger',
    kep: 'images/latnivalo10M.jpg',
    leiras: 'Történelmi vár kazamatákkal, bástyákkal és panorámás falakkal. A felső szintekről az egész város belátható, a kazamaták hűvösek nyáron. A kiállítások az ostrom történetét mesélik el, gyerekeknek is érdekes. A udvaron gyakran vannak bemutatók, hagyományőrzők. A vár nagy, kényelmes cipő ajánlott, árnyék kevés.',
    tipp: 'Délután melegednek a kőfalak, legyen víz és sapka. A kazamatákban alacsony a belmagasság, figyelj a fejre.',
  },
  {
    id: 'ferto',
    nev: 'Fertő-tó',
    varos: 'Sopron',
    kep: 'images/latnivalo11M.jpg',
    leiras: 'Világörökségi tó nádasokkal, madárlesekkel és kerékpárúttal. Tavasszal és ősszel madárvonulás színesíti, nyáron vízi sportokkal élénk. A stégek és kilátók jó fotópontok, teleobjektív jól jön. Több helyen lehet kenut vagy SUP-ot bérelni, sekély a víz. A határmenti falvakból több kilátópont is elérhető rövid sétával.',
    tipp: 'Bringával a legegyszerűbb bejárni; szeles időben vigyél szélálló felsőt. Naplemente különösen szép, számolj plusz idővel a fotókhoz.',
  },
  {
    id: 'nagyerdo',
    nev: 'Nagyerdő',
    varos: 'Debrecen',
    kep: 'images/latnivalo12M.jpg',
    leiras: 'Debrecen zöld tüdeje, park erdei hangulattal, tóval és játszóterekkel. Árnyas sétányai nyáron is hűvösek, babakocsival is járható. A szabadtéri színpad és az állatkert a közelben van, könnyű fél napot eltölteni. A tó körül kávézók és padok várnak, sok a piknikező hely. Ősszel különösen szép, amikor a fák aranyba borulnak.',
    tipp: 'Reggel a legnyugodtabb, később megtelnek a játszóterek. Piknikhez vigyél plédet, a tó körül sok árnyékos rész van.',
  },
];

//DOM elemek cache-elése: későbbi gyors eléréshez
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
const reszletFoglalasGomb = document.getElementById('reszlet-foglalas');
const celValaszto = document.getElementById('cel');

const latnivaloRacs = document.getElementById('latnivalo-racs');
const latnivaloReszletSzekcio = document.getElementById('latnivalo-reszlet');
const latnivaloCim = document.getElementById('latnivalo-cim');
const latnivaloLeiras = document.getElementById('latnivalo-leiras');
const latnivaloKep = document.getElementById('latnivalo-kep');
const latnivaloVaros = document.getElementById('latnivalo-varos');
const latnivaloTipp = document.getElementById('latnivalo-tipp');

const foglalasUrlap = document.getElementById('foglalas-urlap');
const urlapUzenet = document.getElementById('urlap-uzenet');
const foglalasLista = document.getElementById('foglalas-lista');

// --- Hamburger menü: nav nyit/zár mobilon ---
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

// --- Szállás kártyák kirajzolása listanézetben ---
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

// --- Szállás részletek kitöltése és görgetés a blokkra ---
function megjelenitReszlet(szallas) {
  if (!reszletSzekcio) return;
  aktivSzallas = szallas;
  reszletCim.textContent = szallas.nev;
  reszletKep.src = szallas.kep;
  reszletHely.textContent = `Város: ${szallas.varos}`;
  reszletFerohely.textContent = `Férőhely: ${szallas.ferohely}`;
  reszletLeiras.textContent = szallas.leiras;
  alapArElem.textContent = szallas.ar.toLocaleString('hu-HU');
  if (reszletFoglalasGomb) {
    reszletFoglalasGomb.href = `foglalas.html?cel=${szallas.id}`;
  }
  osszegSzamol();
  reszletSzekcio.classList.remove('hidden');
  reszletSzekcio.scrollIntoView({ behavior: 'smooth' });
}

// --- Ár kalkuláció: napok × ár × vendégek ---
function osszegSzamol() {
  if (!napokMezo || !vendegekMezo || !osszegElem) return;
  const napokSzama = Math.max(1, Number(napokMezo.value) || 1);
  const vendegekSzama = Math.max(1, Number(vendegekMezo.value) || 1);
  const vegosszeg = napokSzama * aktivSzallas.ar * vendegekSzama;
  osszegElem.textContent = vegosszeg.toLocaleString('hu-HU');
}

if (napokMezo) napokMezo.addEventListener('input', osszegSzamol);
if (vendegekMezo) vendegekMezo.addEventListener('input', osszegSzamol);

// --- Látnivaló kártyák kirajzolása listanézetben ---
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

// --- Látnivaló részletek kitöltése és görgetés ---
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

// --- Foglalási cél select feltöltése + URL paraméter előválasztás ---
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
  // --- Űrlapkezelés: validálás + mentés localStorage-ba ---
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
    };
    foglalastMent(foglalas);
    foglalasUrlap.reset();
    urlapUzenet.style.color = '#34d399';
    urlapUzenet.textContent = 'Foglalás mentve (helyben tárolva).';
    megjelenitFoglalasok();
  });
}

// --- LocalStorage mentés foglalásokhoz ---
function foglalastMent(foglalas) {
  const lista = JSON.parse(localStorage.getItem('bookings') || '[]');
  lista.push(foglalas);
  localStorage.setItem('bookings', JSON.stringify(lista));
}

// --- LocalStorage-ból foglalások listázása (régi summary mezőt is kezeli) ---
function megjelenitFoglalasok() {
  if (!foglalasLista) return;
  const lista = JSON.parse(localStorage.getItem('bookings') || '[]');
  foglalasLista.innerHTML = '';
  if (!lista.length) {
    foglalasLista.innerHTML = '<li class="muted">Még nincs leadott foglalás.</li>';
    return;
  }
  lista.forEach(foglalas => {
    const osszefoglalo = foglalas.osszefoglalo || foglalas.summary || '';
    const elem = document.createElement('li');
    elem.textContent = osszefoglalo;
    foglalasLista.appendChild(elem);
  });
}

// --- Részletoldalak adatbetöltése URL paraméterből ---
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

// --- Inicializálások: listák + részletek (ha van id paraméter) ---
megjelenitSzallasok();
megjelenitLatnivalok();
megjelenitFoglalasok();
if (reszletSzekcio) betoltSzallasReszletUrlbol();
if (latnivaloReszletSzekcio) betoltLatnivaloReszletUrlbol();
