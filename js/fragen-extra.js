/* Zusätzliche und schwerere Tierfragen. Stufe 4 = Kniffelfragen für die 10- bis 12-Jährigen.
   Aufbau wie in fragen.js. */
{
const dazu = (ziel, neu) => { for (const s in neu) (ziel[s] ||= []).push(...neu[s]); };

dazu(PASST_NICHT, {
  1: [
    { was: ['🐥 Küken', '🦆 Ente', '🐔 Huhn', '🦢 Schwan', '🐰 Hase'], warum: 'Der Hase hat Fell. Alle anderen haben Federn.' },
    { was: ['🦓 Zebra', '🐯 Tiger', '🐝 Biene', '🐠 Clownfisch', '🐘 Elefant'], warum: 'Der Elefant hat keine Streifen. Alle anderen sind gestreift.' },
    { was: ['🐌 Schnecke', '🐢 Schildkröte', '🐚 Muschel', '🦀 Krebs', '🐶 Hund'], warum: 'Der Hund hat weiches Fell. Die anderen schützt eine harte Schale oder ein Panzer.' }
  ],
  2: [
    { was: ['🐴 Pferd', '🐮 Kuh', '🐑 Schaf', '🐐 Ziege', '🐱 Katze'], warum: 'Die Katze hat weiche Pfoten mit Krallen. Die anderen haben Hufe oder Klauen.' },
    { was: ['🐝 Biene', '🦅 Adler', '🦋 Falter', '🦇 Fledermaus', '🐿️ Hörnchen'], warum: 'Das Eichhörnchen springt nur weit. Die anderen fliegen mit Flügeln.' },
    { was: ['🐸 Frosch', '🦘 Känguru', '🦗 Grille', '🐰 Hase', '🐌 Schnecke'], warum: 'Die Schnecke kriecht. Die anderen können weit springen.' },
    { was: ['🦉 Eule', '🦅 Adler', '🐺 Wolf', '🦈 Hai', '🐑 Schaf'], warum: 'Das Schaf frisst Gras. Die anderen jagen ihre Beute.' }
  ],
  3: [
    { was: ['🐳 Wal', '🐬 Delfin', '🐢 Schildkröte', '🐊 Krokodil', '🦈 Hai'], warum: 'Der Hai atmet mit Kiemen. Die anderen haben Lungen und holen an der Oberfläche Luft.' },
    { was: ['🐻 Braunbär', '🐷 Wildschwein', '🐀 Ratte', '🦝 Waschbär', '🐮 Kuh'], warum: 'Die Kuh frisst nur Pflanzen. Die anderen fressen Pflanzen und Tiere, sie sind Allesfresser.' },
    { was: ['🐼 Panda', '🐨 Koala', '🐰 Kaninchen', '🐘 Elefant', '🦊 Fuchs'], warum: 'Der Fuchs jagt Mäuse und frisst auch Beeren. Die anderen leben fast nur von Pflanzen.' }
  ],
  4: [
    { was: ['🐮 Kuh', '🐑 Schaf', '🐐 Ziege', '🦌 Hirsch', '🐴 Pferd'], warum: 'Das Pferd ist kein Wiederkäuer. Die anderen kauen ihr Futter ein zweites Mal.' },
    { was: ['🕷️ Spinne', '🦂 Skorpion', '🦀 Krebs', '🐜 Ameise', '🐌 Schnecke'], warum: 'Die Schnecke ist ein Weichtier. Die anderen sind Gliederfüßer mit einem festen Außenskelett.' },
    { was: ['🦇 Fledermaus', '🦔 Igel', '🐸 Frosch', '🐢 Landschildkröte', '🐿️ Eichhörnchen'], warum: 'Das Eichhörnchen hält nur Winterruhe: Es wacht oft auf und frisst. Die anderen schlafen oder erstarren monatelang.' },
    { was: ['🐸 Frosch', '🐍 Schlange', '🐟 Forelle', '🦎 Eidechse', '🐦 Amsel'], warum: 'Die Amsel ist gleichwarm. Die anderen sind wechselwarm, ihr Körper wird so warm wie die Umgebung.' },
    { was: ['🦋 Schmetterling', '🐝 Biene', '🐞 Käfer', '🐜 Ameise', '🦗 Grille'], warum: 'Die Grille verpuppt sich nie. Die anderen entwickeln sich über Ei, Larve und Puppe.' }
  ]
});

dazu(VERSTEHEN, {
  1: [
    ['🐕', 'Der Hund frisst gerade. Was machst du?', 'Ich lasse ihn in Ruhe fressen.', ['Ich nehme den Napf weg.', 'Ich streichle seinen Kopf.', 'Ich esse mit.', 'Ich setze mich auf ihn.'], 'Beim Fressen will kein Hund gestört werden. Er könnte sein Futter verteidigen.'],
    ['🐈', 'Die Katze läuft vor dir weg. Was heißt das?', 'Sie möchte jetzt allein sein.', ['Sie will gefangen werden.', 'Sie mag dich nie wieder.', 'Sie hat Durst.', 'Sie will ins Bett getragen werden.'], 'Warte, bis die Katze selbst zu dir kommt. Dann freut ihr euch beide.'],
    ['🐌', 'Eine Schnecke kriecht über den Gehweg. Wie hilfst du ihr?', 'Ich setze sie vorsichtig ins Gras.', ['Ich ziehe an ihrem Haus.', 'Ich stecke sie in die Tasche.', 'Ich lege sie in die Sonne.', 'Ich werfe sie über den Zaun.'], 'Im feuchten Gras ist sie sicher. Das Haus ist mit ihrem Körper verbunden, daran darf man nie ziehen.']
  ],
  2: [
    ['🐴', 'Du willst zu einem Pferd gehen. Wie machst du es richtig?', 'Von vorn an der Seite, und ich spreche ruhig.', ['Von hinten, damit es mich nicht sieht.', 'Schnell rennend und laut rufend.', 'Unter dem Bauch hindurch.', 'Mit einem aufgespannten Regenschirm.'], 'Direkt hinter sich sieht ein Pferd nichts. Wenn es erschrickt, kann es ausschlagen.'],
    ['🦆', 'Warum sollst du Enten nicht mit Brot füttern?', 'Es macht sie krank und das Wasser schmutzig.', ['Sie werden davon zu schnell.', 'Sie mögen nur Kuchen.', 'Sie verlieren sofort alle Federn.', 'Sie können dann nicht mehr quaken.'], 'Brot enthält zu viel Salz und zu wenig Nährstoffe. Reste lassen den Teich faulen.'],
    ['🐹', 'Ein Meerschweinchen sitzt starr und bewegt sich nicht. Was heißt das meistens?', 'Es hat Angst.', ['Es ist beleidigt.', 'Es spielt Verstecken.', 'Es ist besonders glücklich.', 'Es zählt bis zehn.'], 'In der Natur bleiben Meerschweinchen bei Gefahr still, damit niemand sie bemerkt.'],
    ['🐶', 'Ein Welpe hat auf den Teppich gepinkelt. Was hilft ihm?', 'Öfter mit ihm hinausgehen und loben', ['Laut mit ihm schimpfen', 'Ihn einen Tag allein lassen', 'Ihm nichts mehr zu trinken geben', 'Seine Nase hineindrücken'], 'Welpen müssen erst lernen, ihre Blase zu halten. Lob hilft, Strafe macht nur Angst.']
  ],
  3: [
    ['🐱', 'Eine Katze peitscht mit dem Schwanz hin und her. Was bedeutet das meistens?', 'Sie ist gereizt oder sehr angespannt.', ['Sie freut sich wie ein Hund.', 'Sie möchte gebadet werden.', 'Sie wird gleich einschlafen.', 'Sie vertreibt damit nur Fliegen.'], 'Hunde und Katzen sprechen verschieden. Bei der Katze heißt der peitschende Schwanz: Lass mich.'],
    ['🐇', 'Warum reicht ein Meerschweinchen als Freund für ein Kaninchen nicht aus?', 'Sie verstehen die Sprache des anderen nicht.', ['Sie fressen sich gegenseitig auf.', 'Sie schlafen beide im Winter.', 'Kaninchen leben nur im Wasser.', 'Meerschweinchen sind viel zu laut.'], 'Kaninchen kuscheln eng, Meerschweinchen reden mit Lauten. Beide brauchen Artgenossen.'],
    ['🦮', 'Ein Blindenführhund mit Geschirr kommt dir entgegen. Was machst du?', 'Ich lenke ihn nicht ab.', ['Ich rufe ihn zu mir.', 'Ich gebe ihm ein Leckerli.', 'Ich streichle ihn kurz.', 'Ich halte ihn am Geschirr fest.'], 'Mit Geschirr arbeitet der Hund. Sein Mensch verlässt sich ganz auf ihn.'],
    ['🐎', 'Ein Pferd legt die Ohren flach nach hinten. Was zeigt es?', 'Es droht, ich gehe auf Abstand.', ['Es hört besonders gut zu.', 'Es möchte geputzt werden.', 'Es ist neugierig auf mich.', 'Es schläft im Stehen ein.'], 'Spitze Ohren nach vorn zeigen Neugier, flach angelegte Ohren sind eine Warnung.']
  ],
  4: [
    ['🐈', 'Warum soll ein Kätzchen etwa 12 Wochen bei seiner Mutter bleiben?', 'Es lernt dort, wie Katzen miteinander umgehen.', ['Es kann vorher noch nicht laufen.', 'Es bekommt erst dann sein Fell.', 'Es würde sonst nie größer werden.', 'Es öffnet erst dann die Augen.'], 'Von Mutter und Geschwistern lernt es Spielregeln, Putzen und wie fest es beißen darf.'],
    ['🦎', 'Ein Freund möchte ein Wildtier als Haustier halten. Was ist der beste Einwand?', 'Wildtiere brauchen ein Leben, das wir ihnen nicht bieten können.', ['Wildtiere sind immer teurer als Hunde.', 'Wildtiere haben keine schönen Farben.', 'Wildtiere lernen keine Kunststücke.', 'Wildtiere passen nicht zu den Möbeln.'], 'Haustiere leben seit Tausenden Jahren mit Menschen. Wildtiere leiden in Gefangenschaft oft.'],
    ['🐶', 'Ein Hund gähnt, leckt sich die Nase und dreht den Kopf weg, wenn du ihn umarmst. Was sagt er?', 'Mir ist das zu eng.', ['Ich bin hungrig.', 'Drück mich fester.', 'Ich will ein Bad.', 'Ich bin stolz.'], 'Das sind Beschwichtigungssignale. Wer sie früh erkennt, gibt dem Hund Raum, bevor er knurren muss.'],
    ['🌱', 'Welche Idee hilft wilden Tieren im Garten am meisten?', 'Eine Ecke wild wachsen lassen', ['Den Rasen jede Woche mähen', 'Alles mit Kies bedecken', 'Nachts alle Lampen anlassen', 'Gift gegen Blattläuse sprühen'], 'Zwischen Brennnesseln, Laub und Totholz finden Insekten, Igel und Vögel Nahrung und Schutz.'],
    ['🐔', 'Auf dem Ei steht eine 0 am Anfang des Stempels. Was heißt das für die Hühner?', 'Sie leben auf einem Bio-Hof mit Auslauf.', ['Sie leben in kleinen Käfigen.', 'Sie haben null Futter bekommen.', 'Sie sind noch kein Jahr alt.', 'Sie legen nur ein Ei im Monat.'], '0 bedeutet Bio, 1 Freiland, 2 Bodenhaltung und 3 Käfighaltung.']
  ]
});

dazu(WISSEN, {
  1: [
    ['🐧', 'Welcher Vogel kann nicht fliegen, aber toll schwimmen?', 'Der Pinguin', ['Die Ente', 'Der Schwan', 'Die Möwe', 'Der Storch'], 'Der Pinguin benutzt seine Flügel wie Flossen.'],
    ['🐮', 'Welches Tier gibt uns Milch?', 'Die Kuh', ['Das Huhn', 'Die Biene', 'Der Hahn', 'Die Ente'], 'Auch Ziegen und Schafe geben Milch.'],
    ['🦔', 'Was macht ein Igel, wenn Gefahr kommt?', 'Er rollt sich ein.', ['Er klettert auf einen Baum.', 'Er fliegt weg.', 'Er bellt laut.', 'Er gräbt einen Teich.'], 'Zusammengerollt schützen ihn seine vielen Tausend Stacheln.']
  ],
  2: [
    ['🦉', 'Warum hört man eine Eule beim Fliegen kaum?', 'Sie hat besonders weiche Federn.', ['Sie fliegt nur bei Regen.', 'Sie hält die Luft an.', 'Sie hat keine Flügel.', 'Sie fliegt nur ganz hoch.'], 'So hören Mäuse die Eule nicht kommen.'],
    ['🐦', 'Welcher Vogel legt seine Eier in fremde Nester?', 'Der Kuckuck', ['Die Amsel', 'Der Specht', 'Der Storch', 'Die Meise'], 'Andere Vögel ziehen das Kuckuckskind groß.'],
    ['🐾', 'Wie nennt man eine Gruppe von Wölfen?', 'Rudel', ['Schwarm', 'Herde', 'Volk', 'Kolonie'], 'Wölfe leben im Rudel, Fische im Schwarm, Schafe in der Herde und Bienen im Volk.'],
    ['🐢', 'Was frisst eine Griechische Landschildkröte am liebsten?', 'Kräuter und Wildpflanzen', ['Fische', 'Mäuse', 'Käse', 'Nudeln'], 'Sie frisst Löwenzahn, Klee und andere Wildkräuter.']
  ],
  3: [
    ['🦩', 'Warum sind Flamingos rosa?', 'Wegen der Farbstoffe in ihrem Futter', ['Weil sie Sonnenbrand haben', 'Weil sie so schlüpfen', 'Weil ihr Blut durchscheint', 'Weil das Wasser rosa ist'], 'Küken sind grau. Erst Algen und kleine Krebse färben die Federn.'],
    ['🐋', 'Welches ist das größte Tier der Erde?', 'Der Blauwal', ['Der Afrikanische Elefant', 'Der Weiße Hai', 'Die Giraffe', 'Der Riesenkalmar'], 'Blauwale werden bis zu etwa 30 Meter lang und wiegen mehr als 20 Elefanten.'],
    ['🐠', 'Warum wohnen Clownfische zwischen den Tentakeln der Seeanemone?', 'Dort sind sie vor Feinden geschützt.', ['Dort ist das Wasser süß.', 'Dort finden sie Höhlen aus Sand.', 'Dort können sie besser atmen.', 'Dort legen sie ihre Schuppen ab.'], 'Beide helfen einander. So eine Partnerschaft heißt Symbiose.'],
    ['🦌', 'Was passiert jedes Jahr mit dem Geweih eines Hirsches?', 'Es fällt ab und wächst neu.', ['Es wird jedes Jahr kürzer.', 'Es färbt sich im Winter weiß.', 'Es wird im Wald abgesägt.', 'Es bleibt ein Leben lang gleich.'], 'Ein Geweih wird abgeworfen. Hörner wie bei der Kuh bleiben.']
  ],
  4: [
    ['🐬', 'Wie schläft ein Delfin, ohne zu ertrinken?', 'Nur eine Gehirnhälfte schläft.', ['Er schläft am Strand.', 'Er hält tagelang die Luft an.', 'Er atmet dann durch die Haut.', 'Er schläft überhaupt nie.'], 'Die wache Hälfte sorgt dafür, dass er zum Atmen auftaucht.'],
    ['🦎', 'Warum wechselt ein Chamäleon vor allem seine Farbe?', 'Es zeigt Stimmung und regelt seine Wärme.', ['Es kopiert genau jeden Hintergrund.', 'Es will Menschen erschrecken.', 'Es wird dadurch schneller.', 'Es hat dann etwas Neues gefressen.'], 'Tarnung spielt auch mit, aber vor allem spricht das Chamäleon über Farben mit Artgenossen.'],
    ['🌍', 'Was bedeutet „Artenschutz“?', 'Bedrohte Tier- und Pflanzenarten bewahren', ['Tiere in Käfigen sammeln', 'Nur schöne Tiere füttern', 'Haustiere mit Decken wärmen', 'Alle Raubtiere vertreiben'], 'Oft hilft es am meisten, den Lebensraum zu schützen.'],
    ['🦉', 'Warum muss eine Eule ihren Kopf so weit drehen können?', 'Sie kann ihre Augen kaum bewegen.', ['Sie hat nur ein Ohr.', 'Sie hat keinen Hals.', 'Sie ist auf einem Auge blind.', 'Sie trocknet so ihre Federn.'], 'Dafür dreht sie den Kopf um bis zu 270 Grad.'],
    ['🐝', 'Was würde ohne Bienen und andere Bestäuber stark zurückgehen?', 'Die Ernte von Obst', ['Die Zahl der Berge', 'Das Salz im Meer', 'Die Länge der Tage', 'Die Kälte im Winter'], 'Aus bestäubten Blüten werden Äpfel, Kirschen und Beeren.'],
    ['🐟', 'Was heißt „wechselwarm“?', 'Die Körperwärme richtet sich nach der Umgebung.', ['Das Tier wechselt jeden Tag das Fell.', 'Das Tier ist nur im Sommer wach.', 'Der Körper ist immer 37 Grad warm.', 'Das Tier friert niemals.'], 'Fische, Lurche und Reptilien sind wechselwarm. Darum sonnen sich Eidechsen morgens.']
  ]
});

const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
dazu(LOGIK, {
  1: [
    () => { const a = zufall(6, 10), b = zufall(2, 4), c = zufall(2, 4); return rechnung('🐑', `Im Stall sind ${a} Schafe. ${b} gehen hinaus. Dann kommen ${c} herein. Wie viele sind jetzt im Stall?`, a - b + c, `${a} − ${b} = ${a - b}, dann ${a - b} + ${c} = ${a - b + c}.`); },
    () => { const h = zufall(3, 6); return rechnung('🥕🐴', `Zwei Ponys teilen sich ${h * 2} Karotten gerecht. Wie viele bekommt jedes?`, h, `${h} + ${h} = ${h * 2}. Jedes Pony bekommt ${h}.`); }
  ],
  2: [
    () => { const v = zufall(3, 6), h = zufall(3, 6); return rechnung('🐸', `Tiere stehen in einer Reihe. Der Frosch ist von vorn der ${v}. und von hinten der ${h}. Wie viele Tiere stehen in der Reihe?`, v + h - 1, `Vor dem Frosch sind ${v - 1}, hinter ihm ${h - 1}, dazu der Frosch selbst: ${v + h - 1}.`); },
    () => { const a = zufall(3, 6), m = zufall(2, 3), d = zufall(2, 5); return rechnung('🐢', `Kater Leo ist ${a} Jahre alt. Schildkröte Emma ist ${m === 2 ? 'doppelt' : 'dreimal'} so alt. Wie alt ist Emma in ${d} Jahren?`, a * m + d, `Emma ist heute ${a} × ${m} = ${a * m}. In ${d} Jahren: ${a * m} + ${d} = ${a * m + d}.`); }
  ],
  3: [
    () => { const t = zufall(0, 6), n = zufall(9, 26), z = (t + n) % 7, l = TAGE[z], r = mische(TAGE.filter(x => x !== l)).slice(0, 4);
      return { bild: '📅🐕', frage: `Heute ist ${TAGE[t]}. In ${n} Tagen muss Bello zum Tierarzt. Welcher Wochentag ist das?`, antworten: TAGE.filter(x => x === l || r.includes(x)), richtig: l, warum: `${n} Tage sind ${Math.floor(n / 7)} ${n < 14 ? 'Woche' : 'Wochen'} und ${n % 7} ${n % 7 === 1 ? 'Tag' : 'Tage'}. Du zählst also nur ${n % 7} weiter.` }; },
    () => { const p = zufall(5, 9), a = zufall(2, 5); return rechnung('🐇', `Für einen geraden Zaun stehen ${p} Pfosten in einer Reihe, immer ${a} Meter auseinander. Wie lang ist der Zaun?`, (p - 1) * a, `Zwischen ${p} Pfosten sind nur ${p - 1} Lücken: ${p - 1} × ${a} = ${(p - 1) * a} Meter.`); }
  ],
  4: [
    () => { const n = zufall(3, 6); return rechnung('🐱🥫', `${n} Katzen fressen in ${n} Tagen ${n} Dosen Futter. Wie viele Dosen fressen ${2 * n} Katzen in ${2 * n} Tagen?`, 4 * n, `Doppelt so viele Katzen fressen doppelt so viel, in doppelt so vielen Tagen noch einmal doppelt so viel: ${n} × 2 × 2 = ${4 * n}.`, n); },
    () => { const k = zufall(5, 8), l = k * (k - 1) / 2; return rechnung('🐶🐾', `${k} Hunde treffen sich. Jeder beschnuppert jeden anderen genau einmal. Wie viele Begegnungen gibt es?`, l, `Der erste trifft ${k - 1}, der nächste noch ${k - 2} und so weiter: ${Array.from({ length: k - 1 }, (_, i) => k - 1 - i).join(' + ')} = ${l}.`, 2); },
    () => { const c = zufall(3, 6), d = zufall(4, 12), s = 2 * c + d; return rechnung('🐶🐱', `Hund und Katze wiegen zusammen ${s} Kilogramm. Der Hund wiegt ${d} Kilogramm mehr als die Katze. Wie viel wiegt die Katze?`, c, `Zieh erst den Unterschied ab: ${s} − ${d} = ${2 * c}. Die Hälfte davon ist die Katze: ${c} Kilogramm.`); },
    () => { const a = zufall(7, 14); return rechnung('🐘', `Eine Elefantenkuh ist ${a * 3} Jahre alt. Ihre Tochter ist ein Drittel so alt. Wie alt war die Mutter, als die Tochter auf die Welt kam?`, a * 2, `Die Tochter ist ${a * 3} : 3 = ${a}. Vor ${a} Jahren war die Mutter ${a * 3} − ${a} = ${a * 2}.`, 2); }
  ]
});
}
