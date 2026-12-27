/* Alle Fragen von Zvezdara.
   Stufe 1 = 6–7 Jahre, Stufe 2 = 8–9 Jahre, Stufe 3 = 10–12 Jahre.
   Neue Frage: einfach eine Zeile in der passenden Stufe ergänzen. */

/* WAS PASST NICHT?  Das LETZTE Tier/Ding in der Liste passt nicht dazu. */
const PASST_NICHT = {
  1: [
    { was: ['🐸 Kröte', '🐍 Schlange', '🐦 Vogel', '🐻 Bär', '🪑 Stuhl'], warum: 'Der Stuhl ist kein Tier. Alle anderen sind Lebewesen.' },
    { was: ['🐶 Hund', '🐱 Katze', '🐴 Pferd', '🐮 Kuh', '🚗 Auto'], warum: 'Das Auto ist kein Tier. Es atmet nicht und fühlt nichts.' },
    { was: ['🦁 Löwe', '🐘 Elefant', '🐵 Affe', '🦒 Giraffe', '🍎 Apfel'], warum: 'Der Apfel ist Obst und kein Tier.' },
    { was: ['🐟 Fisch', '🐳 Wal', '🦈 Hai', '🐙 Krake', '🐔 Huhn'], warum: 'Das Huhn lebt an Land. Die anderen leben im Wasser.' },
    { was: ['🐝 Biene', '🦋 Falter', '🐞 Käfer', '🐜 Ameise', '🐘 Elefant'], warum: 'Der Elefant ist riesig. Die anderen sind winzige Insekten.' },
    { was: ['🦆 Ente', '🦜 Papagei', '🦅 Adler', '🦉 Eule', '🐷 Schwein'], warum: 'Das Schwein hat keine Federn. Alle anderen sind Vögel.' },
    { was: ['🦔 Igel', '🐰 Hase', '🦊 Fuchs', '🐿️ Hörnchen', '⚽ Ball'], warum: 'Der Ball ist ein Spielzeug. Alle anderen sind Tiere.' },
    { was: ['🐑 Schaf', '🐮 Kuh', '🐐 Ziege', '🐔 Huhn', '🦁 Löwe'], warum: 'Der Löwe lebt nicht auf dem Bauernhof. Er ist ein Wildtier.' }
  ],
  2: [
    { was: ['🦅 Adler', '🦉 Eule', '🦜 Papagei', '🦆 Ente', '🐧 Pinguin'], warum: 'Der Pinguin ist ein Vogel, aber er kann nicht fliegen. Dafür schwimmt er wunderbar.' },
    { was: ['🐝 Biene', '🐜 Ameise', '🐞 Käfer', '🦋 Falter', '🕷️ Spinne'], warum: 'Insekten haben 6 Beine. Die Spinne hat 8 und ist kein Insekt.' },
    { was: ['🦈 Hai', '🐡 Kugelfisch', '🐠 Clownfisch', '🐟 Forelle', '🐬 Delfin'], warum: 'Der Delfin ist ein Säugetier. Er muss zum Atmen auftauchen.' },
    { was: ['🐮 Kuh', '🐴 Pferd', '🐰 Hase', '🐘 Elefant', '🐯 Tiger'], warum: 'Der Tiger frisst Fleisch. Die anderen fressen Pflanzen.' },
    { was: ['🐔 Huhn', '🐊 Krokodil', '🐢 Schildkröte', '🐸 Frosch', '🐶 Hund'], warum: 'Hundebabys kommen lebend zur Welt. Die anderen legen Eier.' },
    { was: ['🐴 Fohlen', '🐮 Kalb', '🐥 Küken', '🐶 Welpe', '🐄 Kuh'], warum: 'Die Kuh ist erwachsen. Alle anderen sind Tierkinder.' },
    { was: ['🦉 Waldkauz', '🦇 Fledermaus', '🦔 Igel', '🦝 Waschbär', '🐔 Huhn'], warum: 'Das Huhn schläft nachts. Die anderen werden dann erst munter.' },
    { frage: 'Was braucht ein glücklicher Hund NICHT?', was: ['💧 Wasser', '🌳 Auslauf', '❤️ Liebe', '🛏️ Schlaf', '🍫 Schokolade'], warum: 'Schokolade ist für Hunde giftig, auch in kleinen Mengen.' }
  ],
  3: [
    { was: ['🐳 Wal', '🦇 Fledermaus', '🦔 Igel', '🐬 Delfin', '🐧 Pinguin'], warum: 'Der Pinguin ist ein Vogel. Die anderen sind Säugetiere und säugen ihre Jungen mit Milch.' },
    { was: ['🐍 Schlange', '🐊 Krokodil', '🐢 Schildkröte', '🦎 Eidechse', '🐸 Frosch'], warum: 'Der Frosch ist ein Amphibium. Die anderen sind Reptilien.' },
    { was: ['🦁 Löwe', '🐯 Tiger', '🐆 Leopard', '🐱 Hauskatze', '🐺 Wolf'], warum: 'Der Wolf gehört zu den Hunden. Die anderen gehören zur Familie der Katzen.' },
    { was: ['🐝 Biene', '🦗 Grille', '🐜 Ameise', '🦋 Falter', '🦂 Skorpion'], warum: 'Der Skorpion hat 8 Beine und ist mit den Spinnen verwandt. Die anderen sind Insekten.' },
    { was: ['🦁 Löwe', '🦒 Giraffe', '🦓 Zebra', '🦛 Flusspferd', '🦘 Känguru'], warum: 'Das Känguru lebt in Australien. Die anderen leben in Afrika.' },
    { was: ['🐌 Schnecke', '🐙 Krake', '🦑 Kalmar', '🐚 Muschel', '🦀 Krebs'], warum: 'Der Krebs hat einen Panzer und Gelenkbeine. Die anderen sind Weichtiere.' },
    { was: ['🐿️ Hörnchen', '🐹 Hamster', '🐀 Ratte', '🐁 Maus', '🐰 Kaninchen'], warum: 'Das Kaninchen gehört zu den Hasenartigen. Die anderen sind Nagetiere.' },
    { was: ['🐘 Elefant', '🐺 Wolf', '🐴 Pferd', '🐝 Honigbiene', '🐯 Tiger'], warum: 'Der Tiger lebt meist allein. Die anderen brauchen ihre Gruppe.' }
  ]
};

/* TIERE VERSTEHEN  [Bild, Frage, richtige Antwort, 4 falsche Antworten, Erklärung] */
const VERSTEHEN = {
  1: [
    ['🐱', 'Eine Katze schnurrt auf deinem Schoß. Was heißt das meistens?', 'Sie fühlt sich wohl.', ['Sie ist wütend.', 'Sie will schwimmen.', 'Sie hat Angst.', 'Sie friert.'], 'Katzen schnurren oft, wenn sie sich sicher und wohl fühlen.'],
    ['🐶', 'Der Hund schläft in seinem Körbchen. Was machst du?', 'Ich lasse ihn schlafen.', ['Ich ziehe am Schwanz.', 'Ich rufe ganz laut.', 'Ich lege mich auf ihn.', 'Ich werfe einen Ball.'], 'Hunde brauchen viel Schlaf. Wer sie weckt, kann sie erschrecken.'],
    ['💧', 'Was braucht jedes Haustier jeden Tag?', 'Frisches Wasser', ['Eine neue Leine', 'Süßen Saft', 'Einen Hut', 'Laute Musik'], 'Ohne frisches Wasser werden Tiere schnell krank.'],
    ['🐕', 'Was darf ein Hund niemals fressen?', 'Schokolade', ['Hundefutter', 'Karotten', 'Gekochten Reis', 'Gekochtes Huhn'], 'Schokolade ist für Hunde giftig.'],
    ['🐰', 'Ein Kaninchen lebt ganz allein. Was macht es glücklicher?', 'Ein zweites Kaninchen', ['Ein Fernseher', 'Eine Katze', 'Ein kleinerer Käfig', 'Ein Teddybär'], 'Kaninchen kuscheln und spielen mit anderen Kaninchen. Allein sind sie einsam.'],
    ['🦮', 'Du möchtest einen fremden Hund streicheln. Was machst du zuerst?', 'Ich frage seinen Menschen.', ['Ich renne schnell hin.', 'Ich umarme ihn.', 'Ich fasse in sein Maul.', 'Ich schreie „Hallo!“.'], 'Der Mensch weiß, ob der Hund das mag. Danach darf der Hund an dir schnuppern.'],
    ['🥚', 'Du entdeckst ein Vogelnest mit Eiern. Was machst du?', 'Ich gehe leise weg.', ['Ich nehme ein Ei mit.', 'Ich schüttle den Ast.', 'Ich rufe alle Freunde.', 'Ich trage das Nest heim.'], 'Vogeleltern brauchen Ruhe zum Brüten. Gestörte Nester werden manchmal verlassen.'],
    ['☀️', 'Es ist ein heißer Sommertag. Wo darf ein Hund niemals warten?', 'Im Auto', ['Im Schatten', 'Im kühlen Haus', 'Unter einem Baum', 'Neben dem Wassernapf'], 'Ein Auto wird in der Sonne schnell so heiß wie ein Ofen. Das ist lebensgefährlich.'],
    ['🐹', 'Wie gehst du mit einem Meerschweinchen um?', 'Ruhig und sanft', ['Laut und schnell', 'Ich werfe es hoch.', 'Ich drücke es fest.', 'Ich jage es herum.'], 'Meerschweinchen erschrecken leicht. Bei ruhigen Kindern werden sie mutiger.']
  ],
  2: [
    ['🙀', 'Eine Katze legt die Ohren an und faucht. Was machst du?', 'Ich halte Abstand.', ['Ich streichle sie.', 'Ich fauche zurück.', 'Ich hebe sie hoch.', 'Ich halte sie fest.'], 'Fauchen heißt: „Komm mir nicht näher!“ Die Katze hat Angst oder fühlt sich bedroht.'],
    ['🐕', 'Ein Hund zieht den Schwanz zwischen die Beine. Wie fühlt er sich?', 'Ängstlich', ['Stolz', 'Gelangweilt', 'Fröhlich', 'Satt'], 'Hunde machen sich klein, wenn sie Angst haben. Dann hilft Ruhe.'],
    ['🦔', 'Ein Igel im Garten hat Durst. Was stellst du ihm hin?', 'Eine flache Schale Wasser', ['Eine Schale Milch', 'Ein Glas Limonade', 'Einen tiefen Eimer', 'Eine Tasse Kakao'], 'Von Milch bekommen Igel Bauchweh und Durchfall. Aus einem tiefen Eimer kommen sie nicht heraus.'],
    ['🐇', 'Ein Kaninchen klopft fest mit dem Hinterbein auf den Boden. Warum?', 'Es warnt vor Gefahr.', ['Es ruft den Briefträger.', 'Es tanzt zur Musik.', 'Es sucht Wasser.', 'Es schläft gerade ein.'], 'Mit dem Klopfen warnt es seine Gruppe: „Achtung, Gefahr!“'],
    ['🎆', 'An Silvester knallt es draußen. Wie hilfst du deinem Hund?', 'Ich bleibe drinnen bei ihm.', ['Ich nehme ihn zum Feuerwerk mit.', 'Ich lasse ihn in den Garten.', 'Ich schimpfe mit ihm.', 'Ich öffne alle Fenster.'], 'Hunde hören viel besser als wir. Drinnen, bei dir und mit geschlossenen Vorhängen, fühlt er sich sicherer.'],
    ['🐦', 'Es ist kalter Winter. Was legst du ins Vogelhäuschen?', 'Sonnenblumenkerne', ['Salzige Chips', 'Schokolade', 'Gewürzte Wurst', 'Gummibärchen'], 'Sonnenblumenkerne geben Vögeln viel Kraft. Salziges und Gewürztes macht sie krank.'],
    ['🐝', 'Wie hilfst du Bienen am besten?', 'Ich säe bunte Blumen.', ['Ich mähe alles kurz.', 'Ich fange sie im Glas.', 'Ich puste sie weg.', 'Ich pflücke alle Blüten.'], 'Bienen finden in Blüten Nektar und Pollen. Das ist ihr Essen.'],
    ['🐤', 'Ein junger Vogel mit Federn hüpft am Boden. Seine Eltern rufen in der Nähe. Was tust du?', 'Ich lasse ihn in Ruhe.', ['Ich nehme ihn mit heim.', 'Ich gebe ihm Milch.', 'Ich werfe ihn in die Luft.', 'Ich setze ihn in einen Käfig.'], 'Er übt gerade das Fliegen. Seine Eltern füttern ihn weiter, wenn niemand stört.'],
    ['🏠', 'Du wünschst dir einen Hund. Was ist am wichtigsten?', 'Dass wir viele Jahre Zeit haben', ['Dass er teuer war', 'Dass er zum Sofa passt', 'Dass er nie bellt', 'Dass meine Freunde staunen'], 'Ein Hund lebt oft 10 bis 15 Jahre. Er braucht jeden Tag Zeit, Futter und Liebe.']
  ],
  3: [
    ['🐕', 'Ein Hund wedelt mit dem Schwanz. Sein Körper ist aber steif und er knurrt. Was bedeutet das?', 'Er ist angespannt, ich halte Abstand.', ['Er freut sich, ich umarme ihn.', 'Er ist müde, ich trage ihn.', 'Er hat Hunger, ich füttere ihn.', 'Er will spielen, ich renne los.'], 'Wedeln heißt nur: Der Hund ist aufgeregt. Erst der ganze Körper verrät, wie es ihm geht.'],
    ['🦌', 'Ein Rehkitz liegt allein im hohen Gras. Was ist richtig?', 'Nicht anfassen und leise weggehen', ['Streicheln und trösten', 'Mit nach Hause nehmen', 'Mit Kuhmilch füttern', 'Auf den Weg tragen'], 'Die Mutter versteckt ihr Kitz und kommt zum Säugen zurück. Menschengeruch am Kitz kann sie abschrecken.'],
    ['🐹', 'Warum weckst du einen Goldhamster am Tag nicht auf?', 'Er ist nachts wach und schläft am Tag.', ['Er kann am Tag nichts sehen.', 'Er hält Winterschlaf im Sommer.', 'Er schläft das ganze Jahr durch.', 'Er verliert sonst seine Haare.'], 'Goldhamster werden abends munter. Ständiges Wecken macht sie krank.'],
    ['🐈', 'Eine Katze schaut dich an und blinzelt ganz langsam. Was sagt sie dir?', '„Ich vertraue dir.“', ['„Geh sofort weg.“', '„Ich bin krank.“', '„Ich will kämpfen.“', '„Ich sehe dich nicht.“'], 'Langsames Blinzeln ist freundlich gemeint. Du kannst genauso langsam zurückblinzeln.'],
    ['🩹', 'Du findest ein verletztes Wildtier. Was machst du zuerst?', 'Abstand halten und Erwachsene holen', ['Hochheben und festhalten', 'Sofort Futter geben', 'In der Badewanne waschen', 'Ein Foto aus der Nähe machen'], 'Verletzte Tiere haben große Angst und können beißen. Erwachsene rufen eine Wildtierstation oder Tierarztpraxis an.'],
    ['🐠', 'Warum gehört ein Goldfisch nicht in ein kleines, rundes Glas?', 'Es hat zu wenig Platz und Sauerstoff.', ['Das Glas ist zu schwer für ihn.', 'Er kann darin zu schnell schwimmen.', 'Darin verliert er seine Farbe.', 'Er wird darin zu schnell trocken.'], 'Goldfische werden groß und leben gern in Gruppen. Sie brauchen einen Teich oder ein sehr großes Becken.'],
    ['🦜', 'Ein Wellensittich lebt allein mit einem Spiegel. Was fehlt ihm wirklich?', 'Ein anderer Wellensittich', ['Ein größerer Spiegel', 'Eine zweite Glocke', 'Ein Bild von einem Vogel', 'Ein dunkles Zimmer'], 'Wellensittiche leben in Schwärmen. Ein Spiegelbild kann nicht antworten, putzen oder kuscheln.'],
    ['🍂', 'Wie hilfst du Igeln im Herbst am besten?', 'Einen Laubhaufen liegen lassen', ['Den Garten ganz leer räumen', 'Den Igel im Zimmer halten', 'Den Igel täglich baden', 'Alle Hecken abschneiden'], 'Im Laub bauen Igel ihr Nest für den Winterschlaf.'],
    ['🐾', 'Warum ist das Tierheim ein guter Ort, um ein Haustier zu finden?', 'Dort warten Tiere auf ein neues Zuhause.', ['Dort sind alle Tiere noch Babys.', 'Dort brauchen Tiere nie einen Arzt.', 'Dort kann man sie jeden Tag tauschen.', 'Dort sind alle Tiere schon erzogen.'], 'Viele Tiere dort haben ihr Zuhause verloren. Die Pfleger wissen, welches Tier zu dir passt.']
  ]
};

/* TIERWISSEN  gleicher Aufbau wie oben */
const WISSEN = {
  1: [
    ['🕷️', 'Wie viele Beine hat eine Spinne?', '8', ['2', '4', '6', '10'], 'Spinnen haben 8 Beine. Insekten haben nur 6.'],
    ['🐸', 'Aus einer Kaulquappe wird …', 'ein Frosch', ['ein Fisch', 'eine Ente', 'eine Schlange', 'ein Krebs'], 'Der Kaulquappe wachsen Beine, dann hüpft sie als kleiner Frosch an Land.'],
    ['🍯', 'Wer macht den Honig?', 'Die Honigbiene', ['Der Bär', 'Die Ameise', 'Der Marienkäfer', 'Die Kuh'], 'Bienen sammeln Nektar und machen daraus Honig.'],
    ['🐑', 'Wie heißt das Kind vom Schaf?', 'Lamm', ['Kalb', 'Küken', 'Fohlen', 'Welpe'], 'Ein Schafkind heißt Lamm.'],
    ['❄️', 'Wer schläft den ganzen Winter lang?', 'Der Igel', ['Der Hund', 'Das Huhn', 'Das Pferd', 'Die Kuh'], 'Der Igel frisst sich im Herbst satt und hält dann Winterschlaf.'],
    ['📏', 'Welches Tier ist am höchsten?', 'Die Giraffe', ['Der Löwe', 'Das Zebra', 'Der Elefant', 'Das Pferd'], 'Giraffen werden über 5 Meter hoch und fressen Blätter ganz oben am Baum.'],
    ['🐛', 'Was wird aus einer Raupe?', 'Ein Schmetterling', ['Eine Schlange', 'Ein Regenwurm', 'Eine Schnecke', 'Ein Vogel'], 'Die Raupe verpuppt sich und schlüpft als Schmetterling.'],
    ['🐿️', 'Wo schläft ein Eichhörnchen?', 'In einem Nest im Baum', ['In einem Teich', 'In einem Schneckenhaus', 'In einem Bienenstock', 'In einem Spinnennetz'], 'Das runde Nest vom Eichhörnchen heißt Kobel.']
  ],
  2: [
    ['🦇', 'Wie findet eine Fledermaus im Dunkeln ihren Weg?', 'Mit Rufen und Echo', ['Mit einer Lampe', 'Mit ihren Schnurrhaaren', 'Mit Leuchtaugen', 'Mit einer Duftspur'], 'Sie ruft sehr hoch und hört, wie der Schall zurückkommt.'],
    ['🐍', 'Warum streckt eine Schlange die Zunge heraus?', 'Sie riecht damit.', ['Sie ist frech.', 'Sie singt damit.', 'Sie putzt ihre Augen.', 'Sie zeigt den Weg.'], 'Mit der Zunge fängt sie Duftstoffe aus der Luft ein.'],
    ['🐫', 'Was steckt im Höcker eines Kamels?', 'Fett', ['Wasser', 'Sand', 'Milch', 'Luft'], 'Der Höcker ist ein Vorrat aus Fett. Davon lebt das Kamel, wenn es wenig Futter gibt.'],
    ['🏃', 'Welches Tier läuft am schnellsten?', 'Der Gepard', ['Der Elefant', 'Das Pferd', 'Der Hase', 'Der Wolf'], 'Der Gepard schafft für kurze Zeit rund 100 Kilometer pro Stunde.'],
    ['🌺', 'Welcher Vogel kann rückwärts fliegen?', 'Der Kolibri', ['Der Adler', 'Die Ente', 'Der Strauß', 'Das Huhn'], 'Kolibris schlagen so schnell mit den Flügeln, dass sie in der Luft stehen und rückwärts fliegen können.'],
    ['🐟', 'Womit atmet ein Fisch?', 'Mit Kiemen', ['Mit Flossen', 'Mit Schuppen', 'Mit den Augen', 'Mit dem Schwanz'], 'Kiemen holen den Sauerstoff aus dem Wasser.'],
    ['🐮', 'Wovon ernährt sich ein Kälbchen zuerst?', 'Von der Milch der Mutter', ['Von Äpfeln', 'Von kleinen Fischen', 'Von Nüssen', 'Von Regenwürmern'], 'Kühe sind Säugetiere. Ihre Kinder trinken zuerst Milch.'],
    ['🐜', 'Was können Ameisen besonders gut?', 'Schwere Lasten tragen', ['Laut singen', 'Lange tauchen', 'Honig kochen', 'Netze weben'], 'Ameisen tragen ein Vielfaches ihres eigenen Gewichts und helfen sich dabei.']
  ],
  3: [
    ['🐙', 'Wie viele Herzen hat ein Krake?', '3', ['1', '2', '5', '8'], 'Zwei Herzen pumpen Blut durch die Kiemen, eines durch den übrigen Körper.'],
    ['🌊', 'Wer trägt bei den Seepferdchen die Jungen aus?', 'Das Männchen', ['Das Weibchen', 'Die Großmutter', 'Eine Muschel', 'Niemand, sie legen Eier im Sand ab'], 'Das Weibchen legt die Eier in die Bauchtasche des Männchens. Dort wachsen die Jungen heran.'],
    ['🐋', 'Warum muss ein Wal auftauchen?', 'Er atmet Luft mit Lungen.', ['Er sucht die Sterne.', 'Er trocknet seine Haut.', 'Er hat sonst Durst.', 'Er wärmt seine Kiemen.'], 'Wale sind Säugetiere und haben Lungen statt Kiemen.'],
    ['🥚', 'Welches Säugetier legt Eier?', 'Das Schnabeltier', ['Der Delfin', 'Das Känguru', 'Die Fledermaus', 'Der Biber'], 'Das Schnabeltier lebt in Australien. Es legt Eier und säugt danach seine Jungen.'],
    ['🦒', 'Wie viele Halswirbel hat eine Giraffe?', '7, genau wie wir', ['3, weil sie so groß sind', '14, doppelt so viele wie wir', '25, wie ein Schwan', '50, einen je Fleck'], 'Fast alle Säugetiere haben 7 Halswirbel. Bei der Giraffe ist jeder einzelne sehr lang.'],
    ['🐧', 'Warum frisst ein Eisbär in der Natur keine Pinguine?', 'Sie leben an verschiedenen Polen.', ['Er mag keine Federn.', 'Pinguine sind zu schnell.', 'Pinguine sind giftig.', 'Er frisst nur Pflanzen.'], 'Eisbären leben rund um den Nordpol, Pinguine fast nur auf der Südhalbkugel.'],
    ['🐦', 'Warum fliegen viele Störche im Herbst nach Süden?', 'Hier finden sie im Winter zu wenig Futter.', ['Sie wollen das Meer sehen.', 'Ihre Federn frieren sonst fest.', 'Sie legen nur in der Wüste Eier.', 'Sie fliehen vor den Igeln.'], 'Frösche, Mäuse und Insekten sind im Winter schwer zu finden.'],
    ['🐝', 'Wie zeigt eine Honigbiene anderen den Weg zu Blüten?', 'Mit einem Tanz', ['Mit einer Farbe', 'Mit einem Lied', 'Mit einem Faden', 'Mit einem Stich'], 'Der Schwänzeltanz verrät Richtung und Entfernung der Blüten.']
  ]
};

/* LOGIK & RECHNEN  Diese Aufgaben werden jedes Mal mit neuen Zahlen gebaut. */
const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const waehle = liste => liste[zufall(0, liste.length - 1)];
const mische = liste => {
  const l = [...liste];
  for (let i = l.length - 1; i > 0; i--) { const j = zufall(0, i); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
};
const jahre = n => n === 1 ? '1 Jahr' : n + ' Jahre';
const vorJahren = n => n === 1 ? '1 Jahr' : n + ' Jahren';
const TIERE = [
  ['🐶', 'Welpe Bello', 'er'], ['🐱', 'Katze Mia', 'sie'], ['🐴', 'Pony Max', 'es'],
  ['🐢', 'Schildkröte Emma', 'sie'], ['🦜', 'Papagei Rudi', 'er'], ['🐐', 'Ziege Lotte', 'sie']
];

/* Baut 5 verschiedene Zahlen rund um die Lösung */
function zahlen(loesung, schritt = 1) {
  const s = new Set([loesung]);
  let weite = 2;
  while (s.size < 5) {
    const z = loesung + zufall(-weite, weite) * schritt;
    if (z >= 0) s.add(z);
    weite = Math.min(weite + 1, 5);
  }
  return [...s].sort((a, b) => a - b).map(String);
}
const rechnung = (bild, frage, loesung, warum, schritt) =>
  ({ bild, frage, antworten: zahlen(loesung, schritt), richtig: String(loesung), warum });

const LOGIK = {
  1: [
    () => { const [b, n, p] = waehle(TIERE), a = zufall(1, 3), d = zufall(1, 3);
      return rechnung(b, `${n} kam vor ${vorJahren(a)} auf die Welt. Jetzt ${d === 1 ? 'ist noch 1 Jahr' : `sind noch ${d} Jahre`} vergangen. Wie alt ist ${p} jetzt?`, a + d, `${a} + ${d} = ${a + d}. ${p[0].toUpperCase() + p.slice(1)} ist jetzt ${jahre(a + d)} alt.`); },
    () => { const n = zufall(2, 3);
      return rechnung('🐶'.repeat(n), `Hier sind ${n} Hunde. Wie viele Beine haben sie zusammen?`, n * 4, `Jeder Hund hat 4 Beine: ${Array(n).fill(4).join(' + ')} = ${n * 4}.`); },
    () => { const a = zufall(5, 10), b = zufall(1, 4);
      return rechnung('🐿️', `Ein Eichhörnchen hat ${a} Nüsse. Es frisst ${b === 1 ? 'eine' : b}. Wie viele Nüsse sind noch da?`, a - b, `${a} − ${b} = ${a - b}.`); },
    () => { const a = zufall(2, 5), b = zufall(1, 4);
      return rechnung('🦆', `${a} Enten schwimmen auf dem Teich. ${b === 1 ? '1 Ente kommt' : `${b} Enten kommen`} dazu. Wie viele sind es jetzt?`, a + b, `${a} + ${b} = ${a + b}.`); },
    () => { const [x, y, ...rest] = mische(['🐱 Katze', '🐶 Hund', '🐰 Hase', '🐸 Frosch', '🐷 Schwein']), e = t => t.split(' ')[0];
      return { reihe: [x, y, x, y, x].map(e), frage: 'Welches Tier kommt als Nächstes?', antworten: mische([x, y, ...rest]), richtig: y, bilder: true, warum: `Die beiden wechseln sich immer ab. Nach ${e(x)} kommt ${e(y)}.` }; }
  ],
  2: [
    () => { const [b, n, p] = waehle(TIERE), a = zufall(3, 7), d = zufall(3, 6);
      return rechnung(b, `${n} ist heute ${jahre(a)} alt. Wie alt ist ${p} in ${d} Jahren?`, a + d, `${a} + ${d} = ${a + d}.`); },
    () => { const h = zufall(2, 4), v = zufall(2, 5);
      return rechnung('🐶🐦', `Im Garten sind ${h} Hunde und ${v} Vögel. Wie viele Beine sind das zusammen?`, h * 4 + v * 2, `Hunde: ${h} × 4 = ${h * 4}. Vögel: ${v} × 2 = ${v * 2}. Zusammen: ${h * 4 + v * 2}.`, 2); },
    () => { const m = zufall(3, 6), g = zufall(2, 5);
      return rechnung('🐹🥒', `${m} Meerschweinchen bekommen je ${g} Gurkenscheiben. Wie viele Scheiben schneidest du?`, m * g, `${m} × ${g} = ${m * g}.`); },
    () => { const h = zufall(3, 5), t = zufall(3, 6);
      return rechnung('🐔🥚', `${h} Hühner legen jeden Tag je 1 Ei. Wie viele Eier sind es nach ${t} Tagen?`, h * t, `Jeden Tag sind es ${h} Eier: ${h} × ${t} = ${h * t}.`); },
    () => reihenfolge(4),
    () => { const [x, y, ...rest] = mische(['🐱 Katze', '🐶 Hund', '🦊 Fuchs', '🐸 Frosch', '🐷 Schwein']), e = t => t.split(' ')[0];
      return { reihe: [x, y, y, x, y].map(e), frage: 'Welches Tier kommt als Nächstes?', antworten: mische([x, y, ...rest]), richtig: y, bilder: true, warum: `Das Muster heißt: einmal ${e(x)}, dann zweimal ${e(y)}.` }; }
  ],
  3: [
    () => { const f = zufall(2, 5), x = zufall(2, 6), p = 2 * f + x;
      return rechnung('🐴', `Die Stute ist ${p} Jahre alt, ihr Fohlen ${f}. In wie vielen Jahren ist die Stute genau doppelt so alt wie ihr Fohlen?`, x, `In ${x} Jahren ist die Stute ${p + x} und das Fohlen ${f + x}. ${f + x} × 2 = ${p + x}.`); },
    () => { const s = zufall(2, 5), h = zufall(2, 6), k = s + h, b = 4 * s + 2 * h;
      return rechnung('🐑🐔', `Auf der Wiese stehen Schafe und Hühner. Du zählst ${k} Köpfe und ${b} Beine. Wie viele Schafe sind es?`, s, `${k} Tiere mit je 2 Beinen wären ${k * 2} Beine. Es sind ${b - k * 2} mehr. Jedes Schaf hat 2 Beine mehr als ein Huhn: ${b - k * 2} : 2 = ${s}.`); },
    () => { const g = waehle([200, 250, 300, 500]), t = waehle([10, 20, 30]), kg = String(g * t / 1000).replace('.', ',');
      return rechnung('🐕', `Ein Hund frisst jeden Tag ${g} Gramm Futter. Im Sack sind ${kg} Kilogramm. Für wie viele Tage reicht er?`, t, `${kg} Kilogramm sind ${g * t} Gramm. ${g * t} : ${g} = ${t}.`, 5); },
    () => { const a = zufall(2, 4), l = [a, a * 2, a * 4, a * 8];
      return rechnung('🐸', `Ein Frosch springt immer weiter: ${l.join(', ')} … Welche Zahl kommt als Nächstes?`, a * 16, `Die Zahl verdoppelt sich jedes Mal: ${a * 8} × 2 = ${a * 16}.`, 4); },
    () => reihenfolge(5),
    () => { const auf = zufall(3, 5), ab = zufall(1, 2), n = zufall(3, 5), h = (auf - ab) * n + auf;
      return rechnung('🐌', `Eine Schnecke will auf eine ${h} Meter hohe Mauer. Am Tag kriecht sie ${auf} Meter hoch, nachts rutscht sie ${ab} Meter zurück. Am wievielten Tag ist sie oben?`, n + 1, `Nach ${n} Tagen und Nächten ist sie auf ${(auf - ab) * n} Metern. An Tag ${n + 1} schafft sie die letzten ${auf} Meter.`); }
  ]
};

/* „Wer ist älter?“ – n Tiere werden verglichen, es stehen immer 5 Namen zur Wahl */
function reihenfolge(n) {
  const namen = mische(['Bello', 'Mia', 'Flocke', 'Rudi', 'Nala']);
  const kette = namen.slice(0, n), aelter = Math.random() < .5;
  const saetze = kette.slice(1).map((k, i) => `${kette[i]} ist älter als ${k}.`);
  if (n < 5) saetze.push(`${namen[4]} ist jünger als ${kette[1]}, aber älter als ${kette[2]}.`);
  const richtig = aelter ? kette[0] : kette[n - 1];
  const ordnung = n < 5 ? [kette[0], kette[1], namen[4], kette[2], kette[3]] : kette;
  return { bild: '🐶🐱🐰🦜🐴', frage: `${mische(saetze).join(' ')} Wer ist am ${aelter ? 'ältesten' : 'jüngsten'}?`,
    antworten: mische(namen), richtig, warum: `Von alt nach jung: ${ordnung.join(', ')}.` };
}
