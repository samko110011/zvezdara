{
const $ = id => document.getElementById(id);
const RUNDE = 10, PUNKTE = 5, PUNKTE_ZWEITER = 2;

/* Sternbilder: je 10 Sterne [x, y] und die Linien dazwischen */
const STERNBILDER = [
  { id: 'fuchs', name: 'Fuchs', der: 'Der Fuchs', p: [[15,6],[35,30],[65,30],[85,6],[92,44],[72,68],[50,94],[28,68],[8,44],[50,66]], l: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,0],[1,9],[2,9],[9,6]] },
  { id: 'wal', name: 'Wal', der: 'Der Wal', p: [[4,56],[14,34],[40,26],[64,42],[82,42],[80,16],[99,26],[76,64],[46,80],[16,76]], l: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,4],[4,7],[7,8],[8,9],[9,0]] },
  { id: 'hase', name: 'Hase', der: 'Der Hase', p: [[34,2],[56,2],[42,30],[24,42],[46,50],[72,56],[90,74],[74,94],[34,94],[34,68]], l: [[2,0],[2,1],[2,3],[3,4],[2,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,4]] },
  { id: 'schildkroete', name: 'Schildkröte', der: 'Die Schildkröte', p: [[22,56],[36,30],[62,30],[76,56],[96,40],[96,56],[30,78],[68,78],[4,64],[49,54]], l: [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,3],[0,6],[3,7],[0,8],[9,1],[9,2]] },
  { id: 'igel', name: 'Igel', der: 'Der Igel', p: [[3,76],[22,56],[26,30],[42,38],[50,14],[62,34],[80,22],[83,48],[98,56],[84,82]], l: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0]] },
  { id: 'schwan', name: 'Schwan', der: 'Der Schwan', p: [[4,24],[17,10],[30,24],[24,52],[32,78],[62,88],[96,52],[72,58],[48,54],[76,28]], l: [[0,1],[0,2],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,3],[8,9],[9,6]] }
];

/* Gesammelte Sternbilder merkt sich nur dieser Browser */
let gesammelt = [];
try { gesammelt = JSON.parse(localStorage.getItem('zvezdara') || '[]'); if (!Array.isArray(gesammelt)) gesammelt = []; } catch { gesammelt = []; }
const sichern = () => { try { localStorage.setItem('zvezdara', JSON.stringify(gesammelt)); } catch {} };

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
const baueRunde = s => mische([
  ...ziehe('l' + s, LOGIK[s], 3).map(f => f()),
  ...ziehe('p' + s, PASST_NICHT[s], 2).map(ausPasst),
  ...ziehe('v' + s, VERSTEHEN[s], 3).map(ausWissen),
  ...ziehe('w' + s, WISSEN[s], 2).map(ausWissen)
]);

let z = null; // laufendes Spiel
const zeige = id => { for (const s of ['start', 'spiel', 'fertig']) $(s).hidden = s !== id; document.body.dataset.seite = id; scrollTo(0, 0); };
const stumm = () => window.speechSynthesis?.cancel();

function startseite() {
  stumm(); z = null;
  $('album').innerHTML = STERNBILDER.map(b => {
    const da = gesammelt.includes(b.id);
    return `<li class="${da ? '' : 'zu'}"><svg class="sternbild" viewBox="-6 -4 112 108" aria-hidden="true" id="a-${b.id}"></svg>${da ? b.name : 'Noch dunkel'}</li>`;
  }).join('');
  for (const b of STERNBILDER) zeichne($('a-' + b.id), b, Array(RUNDE).fill(gesammelt.includes(b.id)));
  zeige('start');
}

function neuesSpiel(stufe) {
  const offen = STERNBILDER.filter(b => !gesammelt.includes(b.id));
  z = { stufe, fragen: baueRunde(stufe), an: Array(RUNDE).fill(false), punkte: 0, bild: waehle(offen.length ? offen : STERNBILDER), nr: 0 };
  z.reihe = z.fragen.map((_, i) => i);
  zeige('spiel'); frage();
}

function frage() {
  stumm();
  const i = z.reihe[z.nr], f = z.fragen[i];
  z.versuch = 1;
  $('nummer').textContent = `Frage ${z.nr + 1} von ${z.reihe.length}`;
  punkte();
  zeichne($('bild'), z.bild, z.an);
  $('emoji').textContent = f.reihe ? f.reihe.join('') + '❓' : f.bild || '';
  $('emoji').hidden = !$('emoji').textContent;
  $('emoji').classList.toggle('reihe', !!f.reihe);
  $('frage').textContent = f.frage;
  const box = $('antworten');
  box.className = 'antworten' + (f.bilder ? ' kacheln' : f.antworten.every(a => /^\d+$/.test(a)) ? ' kurz' : '');
  box.replaceChildren(...f.antworten.map(a => {
    const k = document.createElement('button');
    if (f.bilder) {
      const [e, ...w] = a.split(' '), b = document.createElement('i');
      b.textContent = e; b.ariaHidden = 'true'; k.append(b, w.join(' '));
    } else k.textContent = a;
    k.onclick = () => antwort(k, a);
    return k;
  }));
  $('rueck').replaceChildren();
  $('weiter').hidden = true;
  $('frage').focus({ preventScroll: true });
  scrollTo(0, 0);
}
const punkte = () => $('punkte').textContent = z.punkte === 1 ? '1 Punkt' : z.punkte + ' Punkte';

function melde(kopf, text, art) {
  const b = document.createElement('b'); b.className = art; b.textContent = kopf;
  $('rueck').replaceChildren(b, text);
}

function antwort(knopf, a) {
  const i = z.reihe[z.nr], f = z.fragen[i], alle = [...$('antworten').children];
  if (a !== f.richtig && z.versuch === 1) {
    z.versuch = 2; knopf.classList.add('schlecht'); knopf.disabled = true;
    melde('Noch nicht ganz.', 'Schau noch einmal genau hin. Du hast einen zweiten Versuch.', 'nein');
    return;
  }
  stumm();
  alle.forEach((k, n) => { k.disabled = true; if (f.antworten[n] === f.richtig) k.classList.add('gut'); });
  if (a === f.richtig) {
    const plus = z.nachholen ? 0 : z.versuch === 1 ? PUNKTE : PUNKTE_ZWEITER;
    z.punkte += plus; z.an[i] = true; punkte();
    zeichne($('bild'), z.bild, z.an, i);
    melde(plus ? `Richtig! ${plus} Punkte und ein neuer Stern.` : 'Richtig! Der Stern leuchtet jetzt.', f.warum, 'ja');
  } else {
    knopf.classList.add('schlecht');
    melde('Das war knifflig.', f.warum + ' Diesen Stern kannst du am Ende noch anzünden.', 'nein');
  }
  const w = $('weiter');
  w.textContent = z.nr + 1 < z.reihe.length ? 'Nächste Frage' : 'Zum Sternbild';
  w.hidden = false; w.focus({ preventScroll: true });
  w.scrollIntoView({ block: 'nearest' });
}

function fertig() {
  stumm();
  const fehlt = z.an.filter(x => !x).length, b = z.bild;
  zeichne($('grossbild'), b, z.an);
  if (fehlt) {
    $('ergebnis').textContent = `${RUNDE - fehlt} Sterne leuchten`;
    if (RUNDE - fehlt === 1) $('ergebnis').textContent = '1 Stern leuchtet';
    $('ergebnistext').textContent = `Du hast ${z.punkte} Punkte. ${fehlt === 1 ? 'Ein Stern fehlt' : fehlt + ' Sterne fehlen'} noch, dann siehst du das ganze Tier.`;
    $('nochmal').textContent = fehlt === 1 ? 'Letzten Stern anzünden' : 'Fehlende Sterne anzünden';
  } else {
    if (!gesammelt.includes(b.id)) { gesammelt.push(b.id); sichern(); }
    $('ergebnis').textContent = `${b.der} leuchtet!`;
    $('ergebnistext').textContent = `Du hast ${z.punkte} von ${RUNDE * PUNKTE} Punkten. Das Sternbild gehört jetzt dir.`;
    $('nochmal').textContent = 'Neues Sternbild suchen';
  }
  zeige('fertig'); $('ergebnis').focus({ preventScroll: true });
}

$('weiter').onclick = () => { z.nr++; z.nr < z.reihe.length ? frage() : fertig(); };
$('nochmal').onclick = () => {
  const offen = z.an.flatMap((x, i) => x ? [] : [i]);
  if (!offen.length) return neuesSpiel(z.stufe);
  z.reihe = offen; z.nr = 0; z.nachholen = true; zeige('spiel');
  for (const i of offen) z.fragen[i].antworten = z.fragen[i].antworten.every(a => /^\d+$/.test(a)) ? z.fragen[i].antworten : mische(z.fragen[i].antworten);
  frage();
};
$('ende').onclick = $('heim').onclick = startseite;
document.querySelectorAll('[data-stufe]').forEach(k => k.onclick = () => neuesSpiel(+k.dataset.stufe));

/* Vorlesen für Kinder, die noch nicht sicher lesen */
if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) $('vorlesen').hidden = true;
else $('vorlesen').onclick = () => {
  if (speechSynthesis.speaking) return stumm();
  const f = z.fragen[z.reihe[z.nr]], namen = f.antworten.map(a => f.bilder ? a.split(' ').slice(1).join(' ') : a);
  for (const t of [f.frage, ...namen, $('rueck').textContent]) if (t) {
    const s = new SpeechSynthesisUtterance(t); s.lang = 'de-DE'; s.rate = .9; speechSynthesis.speak(s);
  }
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
