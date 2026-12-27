{
const $ = id => document.getElementById(id);
const RUNDE = 10, HALB = 5, PAUSE = 8, PUNKTE = 5, KNIFFEL = 10, PUNKTE_ZWEITER = 2;

/* Sternbilder: je 10 Sterne [x, y] und die Linien dazwischen */
const STERNBILDER = [
  { id: 'fuchs', name: 'Fuchs', der: 'Der Fuchs', p: [[15,6],[35,30],[65,30],[85,6],[92,44],[72,68],[50,94],[28,68],[8,44],[50,66]], l: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,0],[1,9],[2,9],[9,6]] },
  { id: 'wal', name: 'Wal', der: 'Der Wal', p: [[4,56],[14,34],[40,26],[64,42],[82,42],[80,16],[99,26],[76,64],[46,80],[16,76]], l: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,4],[4,7],[7,8],[8,9],[9,0]] },
  { id: 'hase', name: 'Hase', der: 'Der Hase', p: [[34,2],[56,2],[42,30],[24,42],[46,50],[72,56],[90,74],[74,94],[34,94],[34,68]], l: [[2,0],[2,1],[2,3],[3,4],[2,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,4]] },
  { id: 'schildkroete', name: 'Schildkröte', der: 'Die Schildkröte', p: [[22,56],[36,30],[62,30],[76,56],[96,40],[96,56],[30,78],[68,78],[4,64],[49,54]], l: [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,3],[0,6],[3,7],[0,8],[9,1],[9,2]] },
  { id: 'igel', name: 'Igel', der: 'Der Igel', p: [[3,76],[22,56],[26,30],[42,38],[50,14],[62,34],[80,22],[83,48],[98,56],[84,82]], l: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0]] },
  { id: 'schwan', name: 'Schwan', der: 'Der Schwan', p: [[4,24],[17,10],[30,24],[24,52],[32,78],[62,88],[96,52],[72,58],[48,54],[76,28]], l: [[0,1],[0,2],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,3],[8,9],[9,6]] },
  { id: 'schmetterling', name: 'Schmetterling', der: 'Der Schmetterling', p: [[50,30],[50,76],[12,10],[8,46],[20,88],[88,10],[92,46],[80,88],[40,6],[60,6]], l: [[0,1],[0,2],[2,3],[3,4],[4,1],[0,5],[5,6],[6,7],[7,1],[0,8],[0,9]] },
  { id: 'fisch', name: 'Fisch', der: 'Der Fisch', p: [[4,50],[28,28],[56,28],[76,50],[56,72],[28,72],[97,28],[97,72],[22,46],[44,8]], l: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[3,6],[6,7],[7,3],[1,9],[9,2]] },
  { id: 'eule', name: 'Eule', der: 'Die Eule', p: [[22,6],[78,6],[50,20],[14,52],[86,52],[32,92],[68,92],[35,38],[65,38],[50,54]], l: [[0,2],[2,1],[1,4],[4,6],[6,5],[5,3],[3,0],[7,9],[9,8]] },
  { id: 'elefant', name: 'Elefant', der: 'Der Elefant', p: [[4,88],[9,52],[24,26],[46,20],[80,26],[97,50],[91,92],[70,66],[46,92],[34,56]], l: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,1],[9,3]] },
  { id: 'pferd', name: 'Pferd', der: 'Das Pferd', p: [[3,32],[22,8],[38,34],[72,36],[97,58],[78,60],[82,95],[46,62],[38,95],[24,34]], l: [[0,1],[1,2],[2,3],[3,4],[3,5],[5,6],[5,7],[7,8],[7,9],[9,0]] },
  { id: 'schnecke', name: 'Schnecke', der: 'Die Schnecke', p: [[4,18],[24,16],[16,44],[16,84],[98,88],[62,54],[40,48],[60,22],[90,42],[80,78]], l: [[0,2],[1,2],[2,3],[3,4],[4,9],[9,8],[8,7],[7,6],[6,5]] }
];

/* Gespeichert wird nur in diesem Browser */
const lade = (k, sonst) => { try { return JSON.parse(localStorage.getItem(k)) ?? sonst; } catch { return sonst; } };
const merke = (k, wert) => { try { wert === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(wert)); } catch {} };
let gesammelt = lade('zvezdara', []);
if (!Array.isArray(gesammelt)) gesammelt = [];
/* Schulfragen, die noch nicht klappen, kommen in einer späteren Pause wieder */
let nochmalUeben = lade('zvezdara-ueben', []);
if (!Array.isArray(nochmalUeben)) nochmalUeben = [];
let offeneRunde = lade('zvezdara-runde', null);

const stern = (x, y, r, k) => {
  const d = Array.from({ length: 10 }, (_, i) => {
    const w = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .48 : r;
    return (x + Math.cos(w) * q).toFixed(1) + ' ' + (y + Math.sin(w) * q).toFixed(1);
  }).join('L');
  return `<path class="${k}" d="M${d}z"/>`;
};
function zeichne(svg, b, an, neu = -1) {
  svg.innerHTML = b.l.filter(([i, j]) => an[i] && an[j]).map(([i, j]) => `<line x1="${b.p[i][0]}" y1="${b.p[i][1]}" x2="${b.p[j][0]}" y2="${b.p[j][1]}"/>`).join('')
    + b.p.map(([x, y], i) => an[i] ? stern(x, y, 5.5, 'an' + (i === neu ? ' neu' : '')) : `<circle class="aus" cx="${x}" cy="${y}" r="2"/>`).join('');
  svg.setAttribute('aria-label', `${an.filter(Boolean).length} von ${RUNDE} Sternen leuchten`);
}

/* Der Mond wird mit jeder richtigen Schulantwort voller */
function mond(svg, an) {
  const n = an.filter(Boolean).length, k = n / an.length, rx = (44 * Math.abs(1 - 2 * k)).toFixed(2);
  svg.innerHTML = `<circle class="mondaus" cx="50" cy="50" r="44"/><path class="mondan" d="M50 6A44 44 0 0 1 50 94A${rx} 44 0 0 ${k > .5 ? 1 : 0} 50 6z"/>`
    + (k === 1 ? '<g class="gesicht"><path d="M28 44q7-8 14 0M58 44q7-8 14 0M34 62q16 15 32 0"/></g>' : '<g class="krater"><circle cx="66" cy="32" r="7"/><circle cx="72" cy="60" r="5"/><circle cx="54" cy="74" r="6"/><circle cx="36" cy="38" r="5"/><circle cx="28" cy="62" r="7"/></g>');
  svg.setAttribute('aria-label', `Der Mond ist zu ${n} von ${an.length} Teilen voll`);
}

/* Fragen mischen: erst wenn alle einer Sorte dran waren, wiederholt sich etwas */
const stapel = {};
function ziehe(sorte, liste, n) {
  const s = stapel[sorte] ||= [], aus = [];
  while (aus.length < n) {
    if (!s.length) s.push(...mische(liste).filter(f => !aus.includes(f)));
    aus.push(s.pop());
  }
  return aus;
}
const ausWissen = ([bild, frage, richtig, falsch, warum]) => {
  const alle = [richtig, ...falsch];
  return { bild, frage, richtig, warum, antworten: alle.every(a => /^\d+$/.test(a)) ? alle.sort((a, b) => a - b) : mische(alle) };
};
const ausPasst = f => ({ frage: f.frage || 'Was passt nicht dazu?', richtig: f.was[4], warum: f.warum, antworten: mische(f.was), bilder: true });
const kniffel = f => ({ ...f, kniffel: true });
/* 10 Tierfragen: zwei Hälften, am Ende zwei Kniffelfragen aus der nächsten Stufe */
function baueRunde(s) {
  const h = s + 1, logik = ziehe('l' + s, LOGIK[s], 3).map(f => f()), passt = ziehe('p' + s, PASST_NICHT[s], 2).map(ausPasst),
    v = ziehe('v' + s, VERSTEHEN[s], 2).map(ausWissen), w = ziehe('w' + s, WISSEN[s], 1).map(ausWissen);
  const schwer = waehle([() => ausPasst(ziehe('p' + h, PASST_NICHT[h], 1)[0]), () => ausWissen(ziehe('v' + h, VERSTEHEN[h], 1)[0]), () => ausWissen(ziehe('w' + h, WISSEN[h], 1)[0])])();
  return [...mische([logik[0], logik[1], passt[0], v[0], w[0]]), ...mische([logik[2], passt[1], v[1]]), kniffel(schwer), kniffel(ziehe('l' + h, LOGIK[h], 1)[0]())];
}
/* n Schulfragen aus einem Fach, höchstens eine davon ist eine alte Übungsfrage */
function schulfragen(fach, n) {
  const alle = SCHULE[fach], alt = alle.find(f => nochmalUeben.includes(f[1] + f[2])), liste = alt ? [alt] : [];
  while (liste.length < n) {
    const f = ziehe('s' + fach, [...alle, ...(alle.neu || [])], 1)[0];
    if (!liste.includes(f)) liste.push(f);
  }
  return liste.map(f => typeof f === 'function' ? { ...f(), fach } : { ...ausWissen(f), fach, en: f[5] === 'en', id: f[1] + f[2] });
}
const bauePause = () => {
  const extra = waehle(['musik', 'kunst']);
  return [['deutsch', 2], ['mathe', 2], ['hsu', 2], ['englisch', 1], [extra, 1]].flatMap(([f, n]) => mische(schulfragen(f, n)));
};

/* z ist das laufende Spiel. Teile: tiere1 → pause → schule → pauseEnde → tiere2 → fertig (→ rest) */
let z = null;
const bildVon = () => STERNBILDER.find(b => b.id === z.bild);
const inSchule = () => z.teil === 'schule';
const fragen = () => inSchule() ? z.schule : z.fragen;
const leuchten = () => inSchule() ? z.mond : z.an;
const zeige = id => { for (const s of ['start', 'spiel', 'fertig']) $(s).hidden = s !== id; document.body.dataset.seite = id; scrollTo(0, 0); };
const stumm = () => window.speechSynthesis?.cancel();
const speichern = () => { if (!z.ueben) { offeneRunde = structuredClone(z); merke('zvezdara-runde', z); } };

function startseite() {
  stumm(); z = null;
  $('weiterspielen').hidden = !offeneRunde;
  $('album').innerHTML = STERNBILDER.map(b => {
    const da = gesammelt.includes(b.id);
    return `<li class="${da ? '' : 'zu'}"><svg class="sternbild" viewBox="-6 -4 112 108" aria-hidden="true" id="a-${b.id}"></svg>${da ? b.name : 'Noch dunkel'}</li>`;
  }).join('');
  for (const b of STERNBILDER) zeichne($('a-' + b.id), b, Array(RUNDE).fill(gesammelt.includes(b.id)));
  zeige('start');
}

function neuesSpiel(stufe) {
  const offen = STERNBILDER.filter(b => !gesammelt.includes(b.id));
  z = { stufe, fragen: baueRunde(stufe), an: Array(RUNDE).fill(false), schule: bauePause(), mond: Array(PAUSE).fill(false),
    punkte: 0, max: 0, bild: waehle(offen.length ? offen : STERNBILDER).id };
  teil('tiere1', [0, 1, 2, 3, 4]);
}
function uebeFach(fach) {
  z = { ueben: fach, schule: schulfragen(fach, PAUSE), mond: Array(PAUSE).fill(false), punkte: 0, max: 0 };
  teil('schule', [...Array(PAUSE).keys()]);
}
function teil(name, reihe) { z.teil = name; z.reihe = reihe; z.nr = 0; weiter(); }
/* Zeigt, was gerade dran ist. Damit lässt sich eine gespeicherte Runde auch fortsetzen. */
function weiter() {
  if (z.teil === 'pause') return pause();
  if (z.teil === 'pauseEnde') return pauseEnde();
  if (z.teil === 'fertig') return fertig();
  if (z.nr < z.reihe.length) { zeige('spiel'); return frage(); }
  if (z.teil === 'tiere1') return teil('pause', []);
  if (z.teil === 'schule') return teil('pauseEnde', []);
  teil('fertig', []);
}

const nurZahlen = f => f.antworten.every(a => /^\d+$/.test(a));
function frage() {
  stumm(); speichern();
  const i = z.reihe[z.nr], f = fragen()[i];
  z.versuch = 1;
  $('nummer').textContent = inSchule() && !z.ueben ? `Pause ${z.nr + 1} von ${PAUSE}` : z.teil === 'rest' || z.ueben ? `Frage ${z.nr + 1} von ${z.reihe.length}` : `Frage ${i + 1} von ${RUNDE}`;
  punkte(); himmel();
  const e = $('etikett');
  e.hidden = !f.fach && !f.kniffel;
  e.textContent = f.fach ? FAECHER[f.fach].name : 'Kniffelfrage: 10 Punkte';
  $('emoji').textContent = f.reihe ? f.reihe.join('') + '❓' : f.bild || '';
  $('emoji').hidden = !$('emoji').textContent;
  $('emoji').classList.toggle('reihe', !!f.reihe);
  $('frage').textContent = f.frage;
  const box = $('antworten');
  box.className = 'antworten' + (f.bilder ? ' kacheln' : nurZahlen(f) ? ' kurz' : '');
  box.replaceChildren(...f.antworten.map(a => {
    const k = document.createElement('button');
    if (f.bilder) {
      const [bild, ...w] = a.split(' '), b = document.createElement('i');
      b.textContent = bild; b.ariaHidden = 'true'; k.append(b, w.join(' '));
    } else k.textContent = a;
    if (f.en) k.lang = 'en';
    k.onclick = () => antwort(k, a);
    return k;
  }));
  $('rueck').replaceChildren();
  $('weiter').hidden = true;
  $('frage').focus({ preventScroll: true });
  scrollTo(0, 0);
}
const punkte = () => $('punkte').textContent = z.punkte === 1 ? '1 Punkt' : z.punkte + ' Punkte';
const himmel = neu => inSchule() ? mond($('bild'), z.mond) : zeichne($('bild'), bildVon(), z.an, neu);

function melde(kopf, text, art) {
  const b = document.createElement('b'); b.className = art; b.textContent = kopf;
  $('rueck').replaceChildren(b, text);
}

function antwort(knopf, a) {
  const i = z.reihe[z.nr], f = fragen()[i], alle = [...$('antworten').children], richtig = a === f.richtig;
  if (f.id && z.versuch === 1) {
    nochmalUeben = nochmalUeben.filter(x => x !== f.id);
    if (!richtig) nochmalUeben = [...nochmalUeben, f.id].slice(-40);
    merke('zvezdara-ueben', nochmalUeben);
  }
  if (!richtig && z.versuch === 1) {
    z.versuch = 2; knopf.classList.add('schlecht'); knopf.disabled = true;
    melde('Noch nicht ganz.', 'Schau noch einmal genau hin. Du hast einen zweiten Versuch.', 'nein');
    $('rueck').scrollIntoView({ block: 'nearest' });
    return;
  }
  stumm();
  alle.forEach((k, n) => { k.disabled = true; if (f.antworten[n] === f.richtig) k.classList.add('gut'); });
  const wert = f.kniffel ? KNIFFEL : PUNKTE, nachholen = z.teil === 'rest';
  if (!nachholen) z.max += wert;
  if (richtig) {
    const plus = nachholen ? 0 : z.versuch === 1 ? wert : PUNKTE_ZWEITER;
    z.punkte += plus; leuchten()[i] = true; punkte(); himmel(i);
    melde(inSchule() ? `Richtig! ${plus} Punkte, der Mond wird voller.` : plus ? `Richtig! ${plus} Punkte und ein neuer Stern.` : 'Richtig! Der Stern leuchtet jetzt.', f.warum, 'ja');
  } else {
    knopf.classList.add('schlecht');
    melde('Das war knifflig.', f.warum + (inSchule() ? '' : ' Diesen Stern kannst du am Ende noch anzünden.'), 'nein');
  }
  const w = $('weiter'), letzte = z.nr + 1 === z.reihe.length;
  w.textContent = !letzte ? 'Nächste Frage' : z.teil === 'tiere1' ? 'Zur Schulpause' : inSchule() ? 'Zum Ergebnis' : 'Zum Sternbild';
  w.hidden = false; w.focus({ preventScroll: true });
  w.scrollIntoView({ block: 'nearest' });
}

/* Zwischenseiten: Bild, Überschrift, Text, bis zu zwei Knöpfe */
function seite({ male, titel, text, liste = [], ja, jaTun, nein, neinTun }) {
  stumm();
  male($('grossbild'));
  $('ergebnis').textContent = titel;
  $('ergebnistext').textContent = text;
  $('liste').replaceChildren(...liste.map(([name, wert]) => {
    const li = document.createElement('li'), b = document.createElement('b');
    b.textContent = wert; li.append(name, b); return li;
  }));
  $('liste').hidden = !liste.length;
  $('nochmal').textContent = ja; $('nochmal').onclick = jaTun;
  $('heim').hidden = !nein; $('heim').textContent = nein || ''; $('heim').onclick = neinTun;
  zeige('fertig'); $('ergebnis').focus({ preventScroll: true });
}
const BEWEGUNG = ['Streck dich einmal wie eine Katze.', 'Hüpf fünfmal wie ein Frosch.', 'Steh zehn Sekunden auf einem Bein wie ein Storch.', 'Schüttel dich wie ein nasser Hund.', 'Mach dich groß wie eine Giraffe.', 'Trink einen Schluck Wasser wie ein durstiges Kamel.'];

function pause() {
  speichern();
  seite({ male: s => mond(s, z.mond), titel: 'Schulpause!',
    text: `${waehle(BEWEGUNG)} Dann kommen ${PAUSE} Fragen aus der Schule. Mit jeder richtigen Antwort wird der Mond voller.`,
    ja: 'Schulfragen starten', jaTun: () => teil('schule', [...Array(PAUSE).keys()]),
    /* Der Stoff ist aus der 3. Klasse, darum dürfen die Jüngsten ihn auslassen */
    nein: z.stufe === 1 && 'Weiter mit Tieren', neinTun: () => teil('tiere2', [5, 6, 7, 8, 9]) });
}

function pauseEnde() {
  if (!z.ueben) speichern();
  const n = z.mond.filter(Boolean).length, voll = n === PAUSE, je = {};
  z.schule.forEach((f, i) => { const x = je[f.fach] ||= [0, 0]; x[1]++; if (z.mond[i]) x[0]++; });
  const basis = { male: s => mond(s, z.mond), titel: voll ? 'Vollmond!' : `${n} von ${PAUSE} richtig`,
    text: voll ? 'Du hast alle Schulfragen gelöst.' : 'Was noch nicht geklappt hat, kommt später wieder. So lernst du es.' };
  if (z.ueben) seite({ ...basis, text: `${basis.text} Du hast ${z.punkte} von ${z.max} Punkten.`, ja: `Noch einmal ${FAECHER[z.ueben].name}`, jaTun: () => uebeFach(z.ueben), nein: 'Zur Startseite', neinTun: startseite });
  else seite({ ...basis, liste: Object.entries(je).map(([f, [r, g]]) => [FAECHER[f].name, `${r} von ${g}`]), ja: 'Zurück zu den Tieren', jaTun: () => teil('tiere2', [5, 6, 7, 8, 9]) });
}

function fertig() {
  const fehlt = z.an.filter(x => !x).length, b = bildVon(), hell = RUNDE - fehlt, stufe = z.stufe;
  const stand = `Du hast ${z.punkte} von ${z.max} Punkten.`, male = s => zeichne(s, b, z.an);
  if (fehlt) {
    speichern();
    seite({ male, titel: hell === 1 ? '1 Stern leuchtet' : `${hell} Sterne leuchten`,
      text: `${stand} ${fehlt === 1 ? 'Ein Stern fehlt' : fehlt + ' Sterne fehlen'} noch, dann siehst du das ganze Tier.`,
      ja: fehlt === 1 ? 'Letzten Stern anzünden' : 'Fehlende Sterne anzünden',
      jaTun: () => {
        const offen = z.an.flatMap((x, i) => x ? [] : [i]);
        for (const i of offen) if (!nurZahlen(z.fragen[i])) z.fragen[i].antworten = mische(z.fragen[i].antworten);
        teil('rest', offen);
      }, nein: 'Zur Startseite', neinTun: startseite });
    return;
  }
  if (!gesammelt.includes(b.id)) { gesammelt.push(b.id); merke('zvezdara', gesammelt); }
  offeneRunde = null; merke('zvezdara-runde', null);
  seite({ male, titel: `${b.der} leuchtet!`, text: `${stand} Das Sternbild gehört jetzt dir.`,
    ja: 'Neues Sternbild suchen', jaTun: () => neuesSpiel(stufe), nein: 'Zur Startseite', neinTun: startseite });
}

$('weiter').onclick = () => { z.nr++; weiter(); };
$('ende').onclick = startseite;
$('weiterspielen').onclick = () => {
  try { z = structuredClone(offeneRunde); if (!bildVon()) throw 0; weiter(); }
  catch { offeneRunde = null; merke('zvezdara-runde', null); startseite(); }
};
document.querySelectorAll('[data-stufe]').forEach(k => k.onclick = () => neuesSpiel(+k.dataset.stufe));
$('faecher').replaceChildren(...Object.entries(FAECHER).map(([id, f]) => {
  const k = document.createElement('button'), i = document.createElement('i');
  i.textContent = f.bild; i.ariaHidden = 'true'; k.append(i, f.name); k.dataset.fach = id;
  k.onclick = () => uebeFach(id); return k;
}));

/* Vorlesen für Kinder, die noch nicht sicher lesen */
if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) $('vorlesen').hidden = true;
else $('vorlesen').onclick = () => {
  if (speechSynthesis.speaking) return stumm();
  const f = fragen()[z.reihe[z.nr]], namen = f.antworten.map(a => f.bilder ? a.split(' ').slice(1).join(' ') : a);
  const sprich = (t, lang) => { if (!t.trim()) return; const s = new SpeechSynthesisUtterance(t); s.lang = lang; s.rate = .9; speechSynthesis.speak(s); };
  /* Bei Englisch wird alles in „…“ englisch vorgelesen */
  if (f.fach === 'englisch') f.frage.split(/„(.*?)“/).forEach((t, i) => sprich(t, i % 2 ? 'en-GB' : 'de-DE'));
  else sprich(f.frage.replaceAll(' · ', ' mal ').replaceAll(' : ', ' geteilt durch ').replaceAll('−', 'minus'), 'de-DE');
  for (const n of namen) sprich(n, f.en ? 'en-GB' : 'de-DE');
  sprich($('rueck').textContent, 'de-DE');
};
/* Tasten 1 bis 5 wählen eine Antwort */
addEventListener('keydown', e => { if (!$('spiel').hidden && e.key >= '1' && e.key <= '5') { const k = $('antworten').children[e.key - 1]; if (k && !k.disabled) k.click(); } });

/* Hintergrund: kleine Sterne und Bäume */
$('himmelspunkte').innerHTML = Array.from({ length: 70 }, (_, i) => `<circle cx="${i * 397 % 1200}" cy="${i * 211 % 460}" r="${1 + i % 3 * .6}" opacity="${.3 + i % 4 * .15}"/>`).join('');
$('baeume').innerHTML = Array.from({ length: 26 }, (_, i) => {
  const x = i * 49 - 10, h = 90 + i * 37 % 70, y = 735;
  return x > 390 && x < 600 || x > 760 && x < 910 ? '' : `<path d="M${x} ${y - h}l26 ${h * .45}h-12l20 ${h * .55}h-68l20-${h * .55}h-12z"/>`;
}).join('');
startseite();
}
