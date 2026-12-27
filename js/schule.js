/* Fragen für die Schulpause, angelehnt an den LehrplanPLUS Grundschule Bayern (Jahrgangsstufen 3/4).
   Aufbau: [Bild, Frage, richtige Antwort, 4 falsche Antworten, Erklärung]
   Bei Englisch steht am Ende 'en', wenn die Antworten englisch sind (wichtig fürs Vorlesen). */
const FAECHER = {
  deutsch: { name: 'Deutsch', bild: '✏️' },
  mathe: { name: 'Mathe', bild: '📐' },
  hsu: { name: 'HSU', bild: '🌍' },
  englisch: { name: 'Englisch', bild: '💬' },
  musik: { name: 'Musik', bild: '🎵' },
  kunst: { name: 'Kunst', bild: '🎨' }
};

const SCHULE = {
  deutsch: [
    ['🐱', 'Welches Wort ist ein Adjektiv?', 'flauschig', ['die Pfote', 'schnurren', 'die Katze', 'wir'], 'Adjektive sagen, wie etwas ist: Wie ist die Katze? Flauschig.'],
    ['🦔', '„Der kleine Igel raschelt im Laub.“ Welches Wort ist das Verb?', 'raschelt', ['kleine', 'Igel', 'Laub', 'im'], 'Das Verb sagt, was jemand tut: Der Igel raschelt.'],
    ['🔠', 'Welches Wort musst du großschreiben?', 'freundschaft', ['freundlich', 'befreundet', 'anfreunden', 'freundlicher'], 'Freundschaft ist ein Nomen. Du erkennst es am Baustein -schaft und am Artikel: die Freundschaft.'],
    ['🐕', '„Der Hund läuft.“ Wie heißt der Satz im Präteritum?', 'Der Hund lief.', ['Der Hund laufte.', 'Der Hund ist gelaufen.', 'Der Hund wird laufen.', 'Der Hund läufte.'], 'Laufen ist unregelmäßig: ich laufe, ich lief, ich bin gelaufen.'],
    ['🐴', '„Das Pferd frisst Heu.“ Wie heißt der Satz im Perfekt?', 'Das Pferd hat Heu gefressen.', ['Das Pferd fraß Heu.', 'Das Pferd wird Heu fressen.', 'Das Pferd hat Heu gefresst.', 'Das Pferd fresste Heu.'], 'Das Perfekt bildest du mit haben oder sein: hat gefressen.'],
    ['🔮', 'Welcher Satz steht im Futur?', 'Wir werden den Hund füttern.', ['Wir füttern den Hund.', 'Wir fütterten den Hund.', 'Wir haben den Hund gefüttert.', 'Wir hatten den Hund gefüttert.'], 'Das Futur bildest du mit werden: Wir werden füttern.'],
    ['🦢', '„Die Vögel flogen nach Süden.“ In welcher Zeitform steht der Satz?', 'Präteritum', ['Präsens', 'Perfekt', 'Futur', 'Grundform'], 'Flogen ist das Präteritum von fliegen.'],
    ['🐇', '„Am Abend füttert Lena die Hasen.“ Was ist das Subjekt?', 'Lena', ['die Hasen', 'Am Abend', 'füttert', 'Abend'], 'Frage: Wer oder was füttert? Lena.'],
    ['🐈', '„Die Katze jagt am Morgen eine Maus.“ Was ist das Prädikat?', 'jagt', ['Die Katze', 'am Morgen', 'eine Maus', 'Morgen'], 'Das Prädikat sagt, was jemand tut: Die Katze jagt.'],
    ['🦊', '„Der Fuchs schläft seit heute früh im Bau.“ Was ist die Ortsangabe?', 'im Bau', ['Der Fuchs', 'schläft', 'seit heute früh', 'früh'], 'Frage: Wo schläft der Fuchs? Im Bau.'],
    ['✂️', '„Der alte Hund schläft im Körbchen.“ Wie viele Satzglieder hat der Satz?', '3', ['1', '2', '5', '6'], 'Der alte Hund / schläft / im Körbchen. Was beim Umstellen zusammenbleibt, ist ein Satzglied.'],
    ['🐆', 'schnell, schneller, … Was fehlt?', 'am schnellsten', ['am schnellersten', 'sehr schnell', 'mehr schnell', 'ganz schnell'], 'Adjektive kannst du steigern: schnell, schneller, am schnellsten.'],
    ['⭐', 'gut, …, am besten. Was fehlt?', 'besser', ['guter', 'güter', 'mehr gut', 'bester'], 'Gut wird unregelmäßig gesteigert: gut, besser, am besten.'],
    ['👪', 'Welches Wort gehört NICHT zur Wortfamilie „fahren“?', 'Fahne', ['Fahrrad', 'Abfahrt', 'Fahrer', 'Vorfahrt'], 'Der Wortstamm heißt fahr. In Fahne steckt er nicht.'],
    ['🏠', 'Hund + Hütte. Wie heißt das zusammengesetzte Nomen?', 'die Hundehütte', ['die Hundhütte', 'der Hundehütte', 'die Hunderhütte', 'das Hüttenhund'], 'Hier kommt ein e dazwischen. Der Artikel richtet sich nach dem letzten Wort: die Hütte.'],
    ['🐯', 'Welches Wort ist richtig geschrieben?', 'Tiger', ['Tieger', 'Tihger', 'Tigger', 'Thiger'], 'Das i klingt lang, trotzdem schreibt man nur i. Tiger ist ein Merkwort.'],
    ['🐌', 'Welches Wort ist richtig geschrieben?', 'Schnecke', ['Schneke', 'Schnekke', 'Schnäcke', 'Schnegge'], 'Nach einem kurzen Vokal schreibst du ck.'],
    ['🦶', 'Welches Wort ist richtig geschrieben?', 'der Fuß', ['der Fuss', 'der Fus', 'der Vuß', 'der Fuhß'], 'Nach einem langen Vokal steht ß: Fuß. Nach einem kurzen steht ss: Fluss.'],
    ['🌳', 'Warum schreibt man „Bäume“ mit äu?', 'Weil es von Baum kommt', ['Weil es ein Verb ist', 'Weil es kurz ist', 'Weil es am Satzanfang steht', 'Weil es sich auf Träume reimt'], 'Suche ein verwandtes Wort: Baum wird zu Bäume, aus au wird äu.'],
    ['🔎', 'Schreibt man „Hund“ mit d oder t? Wie findest du es heraus?', 'Ich verlängere: die Hunde.', ['Ich spreche es leise.', 'Ich zähle die Buchstaben.', 'Ich suche einen Reim.', 'Ich schreibe es klein.'], 'In die Hunde hörst du das d deutlich.'],
    ['💬', 'Wo stehen die Zeichen richtig?', 'Tom sagt: „Der Hase schläft.“', ['Tom sagt „Der Hase schläft“', 'Tom sagt, „Der Hase schläft.', '„Tom sagt: Der Hase schläft.“', 'Tom „sagt“: Der Hase schläft.'], 'Nach dem Begleitsatz steht ein Doppelpunkt. Nur was Tom spricht, steht in Anführungszeichen.'],
    ['❓', '„Wo schläft der Igel“ Welches Satzzeichen fehlt am Ende?', 'Fragezeichen', ['Punkt', 'Komma', 'Doppelpunkt', 'Anführungszeichen'], 'Der Satz beginnt mit dem Fragewort wo.'],
    ['❗', 'Welcher Satz ist ein Aufforderungssatz?', 'Gib dem Hund Wasser!', ['Der Hund trinkt Wasser.', 'Trinkt der Hund Wasser?', 'Wo ist das Wasser?', 'Das Wasser ist frisch.'], 'Ein Aufforderungssatz sagt jemandem, was er tun soll.'],
    ['👧', '„Mia hat einen Hund. … geht mit ihm spazieren.“ Welches Pronomen passt für Mia?', 'Sie', ['Er', 'Es', 'Ihr', 'Wir'], 'Mia ist ein Mädchen, also: sie.'],
    ['📖', 'Welches Wort steht im Wörterbuch zuerst?', 'Adler', ['Affe', 'Ahorn', 'Ameise', 'Amsel'], 'Alle beginnen mit A, darum zählt der zweite Buchstabe: d kommt vor f, h und m.'],
    ['🦋', 'Wie trennst du „Schmetterling“ richtig?', 'Schmet-ter-ling', ['Schme-tter-ling', 'Schmett-er-ling', 'Schm-etter-ling', 'Schmette-rling'], 'Doppelte Mitlaute werden getrennt: Schmet-ter-ling.'],
    ['🧩', 'Welcher Baustein macht aus „Freund“ ein Adjektiv?', '-lich', ['-ung', '-heit', '-keit', '-schaft'], 'Freundlich ist ein Adjektiv. Die anderen Bausteine bilden Nomen.'],
    ['🚶', 'Welches Wort gehört zum Wortfeld „gehen“?', 'schleichen', ['flüstern', 'naschen', 'grübeln', 'basteln'], 'Schleichen ist eine Art zu gehen, nämlich ganz leise.'],
    ['🦁', 'Welches Wort ist das Gegenteil von „mutig“?', 'ängstlich', ['tapfer', 'kühn', 'stark', 'furchtlos'], 'Tapfer, kühn und furchtlos bedeuten fast das Gleiche wie mutig.']
  ],

  hsu: [
    ['🌲', 'Welcher Nadelbaum verliert im Herbst seine Nadeln?', 'Lärche', ['Fichte', 'Tanne', 'Kiefer', 'Eibe'], 'Die Nadeln der Lärche werden im Herbst goldgelb und fallen ab.'],
    ['🍃', 'Welcher Baum ist ein Laubbaum?', 'Buche', ['Fichte', 'Tanne', 'Kiefer', 'Lärche'], 'Die Buche hat Blätter statt Nadeln. Ihre Früchte heißen Bucheckern.'],
    ['🌳', 'Was geben Bäume an die Luft ab, das wir zum Atmen brauchen?', 'Sauerstoff', ['Rauch', 'Stickstoff', 'Staub', 'Salz'], 'Grüne Blätter bilden mit Sonnenlicht Sauerstoff.'],
    ['🐸', 'In welcher Reihenfolge entwickelt sich ein Frosch?', 'Laich, Kaulquappe, Frosch', ['Kaulquappe, Laich, Frosch', 'Laich, Puppe, Frosch', 'Larve, Puppe, Frosch', 'Laich, Fisch, Frosch'], 'Aus dem Laich schlüpfen Kaulquappen. Ihnen wachsen Beine, und sie werden zu Fröschen.'],
    ['🐞', 'Was schlüpft aus dem Ei eines Marienkäfers?', 'Eine Larve', ['Ein fertiger Käfer', 'Eine Kaulquappe', 'Ein Küken', 'Eine Puppe'], 'Ei, Larve, Puppe, Käfer: Die Larve sieht noch ganz anders aus als der Käfer.'],
    ['🌼', 'Welche Pflanze wächst im Teich?', 'Seerose', ['Löwenzahn', 'Efeu', 'Sonnenblume', 'Farn'], 'Die Seerose wurzelt am Grund. Ihre Blätter schwimmen auf dem Wasser.'],
    ['🧊', 'Bei wie viel Grad gefriert Wasser?', 'Bei 0 Grad', ['Bei 10 Grad', 'Bei 37 Grad', 'Bei 50 Grad', 'Bei 100 Grad'], 'Bei 0 Grad Celsius wird aus flüssigem Wasser festes Eis.'],
    ['♨️', 'Wie heißt Wasser, wenn es gasförmig ist?', 'Wasserdampf', ['Eis', 'Tau', 'Hagel', 'Schnee'], 'Wasser gibt es fest als Eis, flüssig als Wasser und gasförmig als Wasserdampf.'],
    ['☀️', 'Die Sonne scheint und die Pfütze verschwindet. Was ist passiert?', 'Das Wasser ist verdunstet.', ['Das Wasser ist gefroren.', 'Das Wasser ist verbrannt.', 'Das Wasser ist geschmolzen.', 'Das Wasser ist rostig.'], 'Das Wasser steigt als unsichtbarer Wasserdampf in die Luft.'],
    ['☁️', 'Wie entstehen Wolken?', 'Wasserdampf kühlt ab und wird zu Tröpfchen.', ['Rauch sammelt sich über den Bergen.', 'Der Wind wirbelt Watte auf.', 'Schnee fliegt vom Boden nach oben.', 'Sterne werden am Tag weiß.'], 'Oben ist es kälter. Dort wird aus Dampf wieder Wasser, später fällt es als Regen herab.'],
    ['🔌', 'Welches Material leitet Strom gut?', 'Kupfer', ['Holz', 'Gummi', 'Glas', 'Plastik'], 'Metalle wie Kupfer leiten Strom. Darum stecken Kupferdrähte in Kabeln, außen schützt Plastik.'],
    ['💡', 'Wann leuchtet das Lämpchen an der Batterie?', 'Wenn der Stromkreis geschlossen ist', ['Wenn der Stromkreis offen ist', 'Wenn nur ein Kabel dran ist', 'Wenn die Kabel aus Wolle sind', 'Wenn die Batterie leer ist'], 'Der Strom muss von der Batterie durch das Lämpchen und wieder zurück fließen können.'],
    ['⚡', 'Woraus kann man Strom gewinnen, ohne etwas zu verbrennen?', 'Aus Wind', ['Aus Kohle', 'Aus Erdöl', 'Aus Erdgas', 'Aus Holz'], 'Der Wind dreht ein Windrad, das Strom erzeugt.'],
    ['🔥', 'Was braucht jedes Feuer?', 'Brennstoff, Sauerstoff und Hitze', ['Wasser, Sand und Licht', 'Holz, Wasser und Wind', 'Papier, Eis und Luft', 'Öl, Erde und Dunkelheit'], 'Fehlt eins davon, geht das Feuer aus. So löscht die Feuerwehr.'],
    ['🕯️', 'Du stülpst ein Glas über eine brennende Kerze. Warum geht sie aus?', 'Der Sauerstoff wird knapp.', ['Das Glas ist zu kalt.', 'Das Wachs ist verbraucht.', 'Es wird zu dunkel.', 'Die Kerze wird zu schwer.'], 'Feuer braucht Sauerstoff aus der Luft. Kerzenversuche machst du nur mit Erwachsenen.'],
    ['🚒', 'Es brennt! Welche Nummer rufst du an?', '112', ['100', '911', '115', '123'], '112 ist der Notruf für Feuerwehr und Rettungsdienst. Er gilt in ganz Europa und ist kostenlos.'],
    ['🚨', 'Was sagst du beim Notruf zuerst?', 'Wo es passiert ist', ['Wie alt ich bin', 'Was ich gegessen habe', 'Wie das Wetter ist', 'Wer mein Lehrer ist'], 'Mit dem Ort kann die Hilfe sofort losfahren. Danach sagst du, was passiert ist, und wartest auf Rückfragen.'],
    ['👁️', 'Was macht deine Pupille, wenn helles Licht kommt?', 'Sie wird kleiner.', ['Sie wird größer.', 'Sie wird blau.', 'Sie verschwindet.', 'Sie dreht sich.'], 'Eine kleine Pupille lässt weniger Licht ins Auge und schützt es so.'],
    ['👃', 'Du hast Nasenbluten. Was ist richtig?', 'Kopf leicht nach vorn beugen', ['Kopf weit nach hinten legen', 'Flach auf den Rücken legen', 'Kräftig schnäuzen', 'Schnell herumrennen'], 'Nach vorn gebeugt läuft das Blut nicht in den Hals. Drücke die Nasenflügel zusammen und hole Hilfe.'],
    ['🌅', 'In welcher Himmelsrichtung geht die Sonne auf?', 'Im Osten', ['Im Westen', 'Im Norden', 'Im Süden', 'Im Nordwesten'], 'Im Osten geht die Sonne auf, im Süden nimmt sie ihren Mittagslauf, im Westen will sie untergehn, im Norden ist sie nie zu sehn.'],
    ['🗺️', 'Welche Himmelsrichtung ist auf Landkarten meistens oben?', 'Norden', ['Süden', 'Osten', 'Westen', 'Südosten'], 'Oben ist Norden, rechts Osten, unten Süden und links Westen.'],
    ['🧭', 'Wo erfährst du, was die Zeichen auf einer Karte bedeuten?', 'In der Legende', ['Im Maßstab', 'Im Kompass', 'Im Wetterbericht', 'Im Stundenplan'], 'Die Legende erklärt alle Farben und Zeichen der Karte.'],
    ['🏞️', 'Was zeigt die Farbe Blau auf einer Landkarte?', 'Flüsse und Seen', ['Hohe Berge', 'Wälder', 'Städte', 'Eisenbahnen'], 'Gewässer sind blau eingezeichnet.'],
    ['🥨', 'Wie heißt die Landeshauptstadt von Bayern?', 'München', ['Nürnberg', 'Augsburg', 'Regensburg', 'Würzburg'], 'In München arbeiten auch der Landtag und die Staatsregierung.'],
    ['🏔️', 'Wie heißt der höchste Berg Deutschlands?', 'Zugspitze', ['Watzmann', 'Großer Arber', 'Brocken', 'Feldberg'], 'Die Zugspitze ist 2962 Meter hoch und steht in Bayern.'],
    ['🌊', 'Welcher Fluss fließt durch München?', 'Die Isar', ['Der Main', 'Der Lech', 'Der Inn', 'Die Donau'], 'Die Isar kommt aus den Alpen und mündet in die Donau.'],
    ['🦁', 'Wie viele Regierungsbezirke hat Bayern?', '7', ['3', '5', '9', '16'], 'Oberbayern, Niederbayern, Oberpfalz, Oberfranken, Mittelfranken, Unterfranken und Schwaben.'],
    ['🚗', 'Welches Land grenzt an Bayern?', 'Österreich', ['Dänemark', 'Polen', 'Belgien', 'Spanien'], 'Bayern grenzt im Süden an Österreich und im Osten an Tschechien.'],
    ['🏛️', 'Wer leitet eine Gemeinde?', 'Die Bürgermeisterin oder der Bürgermeister', ['Die Schulleiterin oder der Schulleiter', 'Die Polizistin oder der Polizist', 'Die Königin oder der König', 'Die Ärztin oder der Arzt'], 'Die Bürgerinnen und Bürger wählen sie oder ihn. Der Gemeinderat entscheidet mit.'],
    ['🗳️', 'Drei Kinder wollen Klassensprecher werden. Wie entscheidet ihr demokratisch?', 'Alle wählen, die meisten Stimmen zählen.', ['Der Lauteste gewinnt.', 'Der Größte gewinnt.', 'Wer Süßigkeiten verteilt, gewinnt.', 'Nur die Freunde stimmen ab.'], 'Jede Stimme zählt gleich viel. Das nennt man Mehrheitsentscheidung.'],
    ['🧒', 'Was ist ein Kinderrecht?', 'Das Recht auf Bildung', ['Das Recht auf ein Handy', 'Das Recht auf Süßes', 'Das Recht auf ein Pferd', 'Das Recht auf Schulfrei'], 'Alle Kinder der Welt haben das Recht zu lernen, zu spielen und geschützt zu werden.'],
    ['📺', 'Was will Werbung vor allem erreichen?', 'Dass Leute etwas kaufen', ['Dass Kinder früh schlafen', 'Dass alle Geld sparen', 'Dass wir mehr lesen', 'Dass niemand fernsieht'], 'Werbung zeigt nur die guten Seiten. Darum lohnt es sich, genau nachzudenken.'],
    ['📜', 'Deine Uroma erzählt von früher. Was ist sie für Forscher?', 'Eine Zeitzeugin', ['Eine Bildquelle', 'Eine Sagenfigur', 'Eine Erfinderin', 'Eine Landkarte'], 'Zeitzeugen haben etwas selbst erlebt und können davon berichten.'],
    ['⏳', 'Wie viele Jahre hat ein Jahrhundert?', '100', ['10', '50', '500', '1000'], 'In Jahrhundert steckt das Wort hundert.'],
    ['🚲', 'An einer Kreuzung gibt es keine Schilder und keine Ampel. Was gilt?', 'Rechts vor links', ['Links vor rechts', 'Der Schnellere zuerst', 'Der Ältere zuerst', 'Der Größere zuerst'], 'Wer von rechts kommt, darf zuerst fahren.'],
    ['🔦', 'Welche Farbe hat das Licht vorn am Fahrrad?', 'Weiß', ['Rot', 'Grün', 'Blau', 'Gelb'], 'Vorn leuchtet es weiß, hinten rot. So sehen andere, wohin du fährst.'],
    ['🌉', 'Woran hängt die Fahrbahn einer Hängebrücke?', 'An starken Seilen', ['An Luftballons', 'An Bäumen', 'An Steinbögen', 'An Schiffen'], 'Dicke Seile laufen über hohe Pfeiler und tragen die Fahrbahn.'],
    ['⚖️', 'Du willst mit einer Stange einen schweren Stein anheben. Womit geht es leichter?', 'Mit einer langen Stange', ['Mit einer kurzen Stange', 'Mit einer weichen Schnur', 'Mit einem Strohhalm', 'Mit einem nassen Tuch'], 'Die Stange ist ein Hebel. Je länger der Hebel, desto weniger Kraft brauchst du.'],
    ['🍎', 'Welches Obst kommt im Herbst aus der Region?', 'Apfel', ['Banane', 'Ananas', 'Mango', 'Kokosnuss'], 'Äpfel wachsen in Bayern. Kurze Wege schonen die Umwelt.'],
    ['🚿', 'Womit sparst du am meisten Wasser?', 'Kurz duschen statt baden', ['Lange baden statt duschen', 'Wasser beim Zähneputzen laufen lassen', 'Zweimal am Tag baden', 'Den Hahn tropfen lassen'], 'Für ein Vollbad braucht man oft mehr als doppelt so viel Wasser wie für eine kurze Dusche.']
  ],

  englisch: [
    ['🐰', 'Wie heißt dieses Tier auf Englisch?', 'rabbit', ['horse', 'robin', 'rat', 'bird'], 'Rabbit heißt Kaninchen.', 'en'],
    ['🐿️', 'Wie heißt dieses Tier auf Englisch?', 'squirrel', ['hedgehog', 'mouse', 'fox', 'frog'], 'Squirrel heißt Eichhörnchen.', 'en'],
    ['🦔', 'Wie heißt dieses Tier auf Englisch?', 'hedgehog', ['squirrel', 'hamster', 'pig', 'duck'], 'Hedge heißt Hecke, hog heißt Schwein: Hedgehog ist der Igel.', 'en'],
    ['🦋', 'Wie heißt dieses Tier auf Englisch?', 'butterfly', ['bee', 'ladybird', 'spider', 'snake'], 'Butterfly heißt Schmetterling.', 'en'],
    ['👋', '„How are you?“ Was antwortest du?', 'I’m fine, thank you.', ['I’m eight years old.', 'My name is Tom.', 'It’s a cat.', 'Goodbye, Tom.'], 'How are you heißt: Wie geht es dir?', 'en'],
    ['🎂', '„How old are you?“ Was antwortest du?', 'I’m nine.', ['I’m fine.', 'I’m Anna.', 'It’s nine o’clock.', 'I like cake.'], 'How old are you heißt: Wie alt bist du?', 'en'],
    ['🙋', '„What’s your name?“ Was antwortest du?', 'My name is Mia.', ['I’m fine, thank you.', 'I’m from Munich.', 'It’s Monday.', 'Yes, please.'], 'What’s your name heißt: Wie heißt du?', 'en'],
    ['🔢', 'Welche Zahl ist „fifteen“?', '15', ['5', '14', '50', '55'], 'Fifteen ist 15, fifty ist 50. Achte auf das Ende.'],
    ['🔢', 'Welche Zahl ist „forty“?', '40', ['4', '14', '44', '400'], 'Four ist 4, fourteen ist 14 und forty ist 40.'],
    ['➕', 'Rechne: „twelve plus eight“', 'twenty', ['ten', 'eighteen', 'twelve', 'thirty'], 'Twelve ist 12, eight ist 8. Zusammen 20: twenty.', 'en'],
    ['📅', 'Welcher Tag kommt nach „Tuesday“?', 'Wednesday', ['Monday', 'Thursday', 'Sunday', 'Friday'], 'Tuesday ist Dienstag, Wednesday ist Mittwoch.', 'en'],
    ['🌸', 'Welcher Monat kommt nach „April“?', 'May', ['March', 'June', 'July', 'August'], 'April, May, June: May ist der Mai.', 'en'],
    ['🎨', 'Welche Farbe ist „purple“?', 'Lila', ['Rosa', 'Braun', 'Grau', 'Orange'], 'Purple heißt lila, pink heißt rosa.'],
    ['🐘', 'Was ist das Gegenteil von „big“?', 'small', ['tall', 'long', 'fast', 'old'], 'Big heißt groß, small heißt klein.', 'en'],
    ['👧', '„This is my sister.“ Wen zeigt das Kind?', 'Seine Schwester', ['Seinen Bruder', 'Seine Mutter', 'Seine Oma', 'Seine Lehrerin'], 'Sister heißt Schwester, brother heißt Bruder.'],
    ['👵', 'Was heißt „grandmother“?', 'Großmutter', ['Großvater', 'Tante', 'Stiefmutter', 'Cousine'], 'Grandmother ist die Oma, grandfather der Opa.'],
    ['🛒', 'Du möchtest im Laden höflich einen Apfel kaufen. Was sagst du?', 'Can I have an apple, please?', ['Give me apple!', 'Where is the school?', 'I don’t like apples.', 'What’s your name?'], 'Mit please bist du höflich. Vor apple steht an.', 'en'],
    ['💷', '„How much is it?“ Was will die Person wissen?', 'Den Preis', ['Die Uhrzeit', 'Den Namen', 'Das Alter', 'Den Weg'], 'How much is it heißt: Wie viel kostet es?'],
    ['🕞', '„It’s half past three.“ Wie spät ist es?', 'Halb vier', ['Halb drei', 'Drei Uhr', 'Viertel nach drei', 'Viertel vor drei'], 'Half past three heißt: eine halbe Stunde nach drei. Auf Deutsch sagen wir halb vier.'],
    ['🌧️', 'Wie ist das Wetter auf dem Bild?', 'It’s rainy.', ['It’s sunny.', 'It’s snowy.', 'It’s hot.', 'It’s windy.'], 'Rain heißt Regen, rainy heißt regnerisch.', 'en'],
    ['🐭', 'One mouse, two …', 'mice', ['mouses', 'mouse', 'mices', 'mousen'], 'Mouse hat eine besondere Mehrzahl: mice.', 'en'],
    ['✏️', 'Welches Wort ist KEIN Tier?', 'pencil', ['pig', 'sheep', 'cow', 'duck'], 'Pencil heißt Bleistift.', 'en'],
    ['📖', '„Open your book, please.“ Was machst du?', 'Ich öffne mein Buch.', ['Ich schließe mein Buch.', 'Ich setze mich hin.', 'Ich öffne das Fenster.', 'Ich schreibe meinen Namen.'], 'Open heißt öffnen, book heißt Buch.'],
    ['🐴', 'Welcher Satz heißt: Ich mag Pferde nicht?', 'I don’t like horses.', ['I like horses.', 'I have a horse.', 'I can see a horse.', 'I’m not a horse.'], 'I like heißt ich mag, I don’t like heißt ich mag nicht.', 'en'],
    ['🥣', 'Welche Mahlzeit isst du am Morgen?', 'breakfast', ['dinner', 'lunch', 'supper', 'birthday'], 'Breakfast heißt Frühstück.', 'en'],
    ['👂', 'Wie heißt dieser Körperteil auf Englisch?', 'ear', ['eye', 'arm', 'nose', 'hair'], 'Ear heißt Ohr, eye heißt Auge.', 'en']
  ],

  musik: [
    ['🎼', 'Wie viele Viertelnoten sind so lang wie eine ganze Note?', '4', ['1', '2', '3', '8'], 'Eine ganze Note dauert vier Schläge, eine Viertelnote einen Schlag.'],
    ['🎵', 'Wie viele Achtelnoten sind so lang wie eine Viertelnote?', '2', ['1', '3', '4', '8'], 'Zwei Achtel ergeben ein Viertel.'],
    ['🥁', 'Wie viele Schläge dauert eine halbe Note im 4/4-Takt?', '2', ['1', '3', '4', '8'], 'Die halbe Note ist halb so lang wie die ganze: 2 Schläge.'],
    ['💃', 'In welchem Takt steht ein Walzer?', '3/4-Takt', ['1/4-Takt', '2/4-Takt', '4/4-Takt', '5/4-Takt'], 'Beim Walzer zählst du: eins, zwei, drei. Die Eins ist betont.'],
    ['📏', 'Wie viele Linien hat ein Notensystem?', '5', ['3', '4', '6', '8'], 'Noten stehen auf den fünf Linien und in den Zwischenräumen.'],
    ['🎻', 'Zu welcher Familie gehört die Geige?', 'Streichinstrumente', ['Blasinstrumente', 'Schlaginstrumente', 'Tasteninstrumente', 'Zupfinstrumente'], 'Die Geige streicht man mit einem Bogen.'],
    ['🎺', 'Welches Instrument ist ein Blasinstrument?', 'Trompete', ['Cello', 'Pauke', 'Klavier', 'Triangel'], 'In die Trompete bläst man Luft, das Mundstück lässt sie klingen.'],
    ['🎹', 'Welches Instrument hat Tasten?', 'Orgel', ['Geige', 'Trommel', 'Harfe', 'Blockflöte'], 'Klavier, Orgel und Keyboard sind Tasteninstrumente.'],
    ['🗣️', 'Alle singen dieselbe Melodie, aber nacheinander einsetzend. Wie heißt das?', 'Kanon', ['Rondo', 'Marsch', 'Solo', 'Pause'], 'Beim Kanon beginnt jede Gruppe etwas später, zum Beispiel bei „Bruder Jakob“.'],
    ['🔁', 'Welcher Ablauf passt zu einem Rondo?', 'A B A C A', ['A B C D E', 'A A A A A', 'A B B B B', 'C B A B C'], 'Beim Rondo kehrt der Teil A immer wieder.'],
    ['🎶', 'Wer leitet ein Orchester?', 'Der Dirigent oder die Dirigentin', ['Der Sänger oder die Sängerin', 'Der Komponist oder die Komponistin', 'Der Maler oder die Malerin', 'Der Regisseur oder die Regisseurin'], 'Mit Händen und Taktstock zeigt die Dirigentin Tempo und Einsätze.'],
    ['🔊', 'In den Noten steht „forte“. Wie spielst du?', 'laut', ['leise', 'langsam', 'schnell', 'gar nicht'], 'Forte heißt laut, piano heißt leise.'],
    ['🎻', 'Wer hat die Melodie „Freude, schöner Götterfunken“ komponiert?', 'Ludwig van Beethoven', ['Joseph Haydn', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Antonio Vivaldi'], 'Sie stammt aus Beethovens 9. Sinfonie und ist heute die Europahymne.'],
    ['🎻', 'Von wem ist die Melodie der deutschen Nationalhymne?', 'Joseph Haydn', ['Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Johannes Brahms', 'Robert Schumann'], 'Haydn verwendete die Melodie auch in seinem Kaiserquartett.'],
    ['🐘', 'Welches Instrument spielt den Elefanten im „Karneval der Tiere“?', 'Der Kontrabass', ['Die Querflöte', 'Die Geige', 'Die Triangel', 'Die Harfe'], 'Der tiefe, brummige Klang passt zum schweren Elefanten.'],
    ['👥', 'Wie nennt man eine große Gruppe, die zusammen singt?', 'Chor', ['Orchester', 'Duett', 'Takt', 'Bühne'], 'Im Chor singen viele, im Orchester spielen viele Instrumente.']
  ],

  kunst: [
    ['🎨', 'Welche drei Farben sind die Grundfarben im Malkasten?', 'Rot, Gelb und Blau', ['Rot, Grün und Braun', 'Orange, Grün und Lila', 'Schwarz, Weiß und Grau', 'Gelb, Grün und Orange'], 'Aus Rot, Gelb und Blau kannst du viele andere Farben mischen.'],
    ['🟢', 'Welche Farbe entsteht aus Blau und Gelb?', 'Grün', ['Orange', 'Lila', 'Braun', 'Grau'], 'Mit mehr Gelb wird das Grün heller, mit mehr Blau dunkler.'],
    ['🟠', 'Welche Farbe entsteht aus Rot und Gelb?', 'Orange', ['Grün', 'Lila', 'Braun', 'Rosa'], 'Rot und Gelb ergeben Orange.'],
    ['🟣', 'Welche Farbe entsteht aus Rot und Blau?', 'Violett', ['Grün', 'Orange', 'Gelb', 'Türkis'], 'Rot und Blau ergeben Violett, das wir auch Lila nennen.'],
    ['🔴', 'Welche Farbe liegt im Farbkreis gegenüber von Rot?', 'Grün', ['Orange', 'Violett', 'Gelb', 'Rosa'], 'Rot und Grün sind Komplementärfarben. Nebeneinander leuchten sie besonders stark.'],
    ['🌡️', 'Welche Farbe wirkt warm?', 'Orange', ['Hellblau', 'Türkis', 'Blaugrün', 'Dunkelblau'], 'Rot, Orange und Gelb erinnern an Feuer und Sonne.'],
    ['🍂', 'Du legst ein Blatt unters Papier und reibst mit dem Stift darüber. Wie heißt das?', 'Frottage', ['Collage', 'Skulptur', 'Tusche', 'Mosaik'], 'Bei der Frottage reibst du ein Muster durch.'],
    ['✂️', 'Du klebst Papier, Stoff und Fotos zu einem Bild zusammen. Wie heißt das?', 'Collage', ['Frottage', 'Aquarell', 'Skizze', 'Druck'], 'Das Wort Collage kommt vom französischen Wort für kleben.'],
    ['🐸', 'Du fotografierst eine Blume von ganz unten nach oben. Wie heißt der Blickwinkel?', 'Froschperspektive', ['Vogelperspektive', 'Fischperspektive', 'Schneckenperspektive', 'Katzenperspektive'], 'Von unten wirken Dinge groß und mächtig.'],
    ['🦅', 'Du siehst alles von hoch oben. Wie heißt der Blickwinkel?', 'Vogelperspektive', ['Froschperspektive', 'Mausperspektive', 'Fischperspektive', 'Wurmperspektive'], 'Von oben wirken Dinge kleiner, und du siehst viel auf einmal.'],
    ['🏔️', 'Du malst eine Landschaft. Wie wirken Bäume im Hintergrund weit weg?', 'Ich male sie kleiner.', ['Ich male sie größer.', 'Ich male sie ganz unten.', 'Ich male sie genauer.', 'Ich male sie dunkler und größer.'], 'Was weit weg ist, sehen wir kleiner und oft blasser.'],
    ['🗿', 'Wie nennt man ein Kunstwerk, um das man herumgehen kann?', 'Skulptur', ['Gemälde', 'Zeichnung', 'Fotografie', 'Plakat'], 'Skulpturen entstehen zum Beispiel aus Stein, Holz oder Ton.'],
    ['🐎', 'Welcher Maler wurde mit blauen Pferden berühmt?', 'Franz Marc', ['Vincent van Gogh', 'Albrecht Dürer', 'Pablo Picasso', 'Claude Monet'], 'Franz Marc aus München malte Tiere in kräftigen Farben. Seine Gruppe hieß „Der Blaue Reiter“.'],
    ['🎬', 'Du bewegst eine Knetfigur und machst immer wieder ein Foto. Was entsteht?', 'Ein Stop-Motion-Film', ['Eine Frottage', 'Ein Mosaik', 'Ein Aquarell', 'Ein Scherenschnitt'], 'Schnell hintereinander gezeigt, sieht es aus, als ob die Figur sich bewegt.'],
    ['⚪', 'Wie wird ein Blau im Malkasten heller, aber trotzdem deckend?', 'Ich mische Weiß dazu.', ['Ich mische Schwarz dazu.', 'Ich mische Rot dazu.', 'Ich mische Braun dazu.', 'Ich mische Orange dazu.'], 'Mit Weiß wird jede Farbe heller. Mit viel Wasser wird sie durchsichtig.']
  ],

  mathe: [
    ['🎲', 'Wie viele Ecken hat ein Würfel?', '8', ['4', '6', '10', '12'], 'Ein Würfel hat 8 Ecken, 12 Kanten und 6 Flächen.'],
    ['📦', 'Wie viele Kanten hat ein Quader?', '12', ['4', '6', '8', '10'], 'Oben 4, unten 4 und an den Seiten 4: zusammen 12 Kanten.'],
    ['📐', 'Welche Figur hat immer vier rechte Winkel?', 'Rechteck', ['Dreieck', 'Kreis', 'Fünfeck', 'Sechseck'], 'Auch das Quadrat ist ein Rechteck, bei ihm sind alle Seiten gleich lang.'],
    ['🥫', 'Welche Form hat eine Konservendose?', 'Zylinder', ['Kegel', 'Kugel', 'Quader', 'Pyramide'], 'Ein Zylinder hat oben und unten einen gleich großen Kreis.'],
    ['⏱️', 'Wie viele Minuten sind eine Dreiviertelstunde?', '45', ['30', '34', '40', '75'], 'Eine Viertelstunde hat 15 Minuten: 15 + 15 + 15 = 45.'],
    ['⚖️', 'Wie viel Gramm sind ein halbes Kilogramm?', '500', ['5', '50', '250', '1000'], 'Ein Kilogramm hat 1000 Gramm, die Hälfte sind 500 Gramm.'],
    ['🚶', 'Wie viele Meter hat ein Kilometer?', '1000', ['10', '100', '500', '10000'], 'Kilo bedeutet tausend: 1 Kilometer = 1000 Meter.'],
    ['🥛', 'Wie viele Milliliter sind ein Viertelliter?', '250', ['25', '100', '400', '500'], 'Ein Liter hat 1000 Milliliter. 1000 : 4 = 250.'],
    ['🪞', 'Welcher Buchstabe ist achsensymmetrisch?', 'A', ['F', 'G', 'P', 'R'], 'Faltest du das A in der Mitte, liegen beide Hälften genau aufeinander.'],
    ['🔴', 'Im Säckchen sind 8 rote und 2 blaue Kugeln. Du ziehst eine. Was stimmt?', 'Rot ist wahrscheinlicher.', ['Blau ist wahrscheinlicher.', 'Rot ist ganz sicher.', 'Blau ist unmöglich.', 'Beide sind gleich wahrscheinlich.'], 'Es sind mehr rote Kugeln drin. Sicher ist Rot aber nicht, denn es gibt auch 2 blaue.'],
    ['🎲', 'Du würfelst einmal mit einem normalen Würfel. Was ist unmöglich?', 'Eine 7 würfeln', ['Eine 6 würfeln', 'Eine gerade Zahl würfeln', 'Eine 1 würfeln', 'Mehr als 3 würfeln'], 'Auf dem Würfel stehen nur die Zahlen 1 bis 6.'],
    ['🕢', 'Es ist morgens drei viertel acht. Was zeigt die Digitaluhr?', '7:45', ['8:15', '7:15', '8:45', '7:30'], 'Drei viertel acht heißt: Von der achten Stunde sind drei Viertel vorbei, also 7:45 Uhr.'],
    ['🥐', '„398 + 203“ Welcher Überschlag passt am besten?', '400 + 200', ['300 + 200', '400 + 300', '390 + 300', '300 + 300'], 'Runde auf Hunderter: 398 ist fast 400, 203 ist fast 200.']
  ]
};

/* Matheaufgaben mit immer neuen Zahlen, Zahlenraum bis 1000 */
{
  /* 5 Antworten: Lösung + typische Fehler, der Reihe nach sortiert */
  const wahl = (l, fehler, form = String) => {
    const s = new Set([l]);
    for (const f of mische(fehler)) if (s.size < 5 && f >= 0 && Number.isInteger(f)) s.add(f);
    for (let i = 1; s.size < 5; i++) s.add(l + i);
    return { antworten: [...s].sort((a, b) => a - b).map(form), richtig: form(l) };
  };
  const m = (bild, frage, l, fehler, warum, form) => ({ bild, frage, warum, ...wahl(l, fehler, form) });
  const uhr = t => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
  const euro = c => Math.floor(c / 100) + ',' + String(c % 100).padStart(2, '0') + ' €';

  SCHULE.mathe.neu = [
    () => { const a = zufall(145, 580), b = zufall(125, 390), l = a + b; return m('➕', `${a} + ${b} = ?`, l, [l + 10, l - 10, l + 100, l - 100, l - 1], `Rechne schriftlich und denke an den Übertrag: ${a} + ${b} = ${l}.`); },
    () => { const l = zufall(125, 480), b = zufall(135, 460), a = l + b; return m('➖', `${a} − ${b} = ?`, l, [l + 10, l - 10, l + 100, l - 100, l + 1], `Probe: ${l} + ${b} = ${a}.`); },
    () => { const a = zufall(6, 9), b = zufall(4, 9), l = a * b; return m('✖️', `${a} · ${b} = ?`, l, [l + a, l - a, l + b, l - b, l + 1, l - 2], `${a} · ${b} = ${l}. Das gehört zum kleinen Einmaleins.`); },
    () => { const a = zufall(4, 9), l = zufall(4, 9); return m('➗', `${a * l} : ${a} = ?`, l, [l + 1, l - 1, l + 2, l - 2, l + 3], `Probe: ${l} · ${a} = ${a * l}.`); },
    () => { const a = zufall(3, 9), b = zufall(3, 9), l = a * b * 10; return m('✖️', `${a} · ${b * 10} = ?`, l, [a * b, l + 10 * a, l - 10 * a, l + 10, l + 100], `${a} · ${b} = ${a * b}, also ist ${a} · ${b * 10} = ${l}.`); },
    () => { const p = zufall(5, 9), q = zufall(4, 9), r = zufall(1, 4), n = p * q + r; return m('🥕🐴', `${n} Karotten werden gerecht auf ${p} Ponys verteilt. Wie viele bleiben übrig?`, r, [0, 1, 2, 3, 4], `${n} : ${p} = ${q} Rest ${r}, denn ${p} · ${q} = ${p * q}.`); },
    () => { const h = zufall(2, 9), e = zufall(1, 9), l = h * 100 + e; return m('🔢', `Welche Zahl hat ${h} Hunderter, 0 Zehner und ${e} Einer?`, l, [h * 10 + e, h * 100 + e * 10, h * 1000 + e, e * 100 + h, h * 100 + 10 + e], 'Die Null hält den Platz der Zehner frei.'); },
    () => { const a = zufall(1, 7) * 100, d = zufall(1, 3) * 100 + waehle([0, 50]), l = a + d / 2; return m('📏', `Welche Zahl liegt genau in der Mitte zwischen ${a} und ${a + d}?`, l, [l + 25, l - 25, l + 50, l - 50, l + 10], `Von ${a} bis ${l} sind es ${d / 2}, von ${l} bis ${a + d} auch.`); },
    () => { const x = zufall(11, 98) * 10 + waehle([1, 2, 3, 4, 6, 7, 8, 9]), l = Math.round(x / 10) * 10; return m('🎯', `Runde ${x} auf Zehner.`, l, [l + 10, l - 10, Math.floor(x / 100) * 100, x + 10, x - 10], `Schau auf die Einer: Bis 4 rundest du ab, ab 5 rundest du auf. Also ${l}.`); },
    () => { const a = zufall(2, 9), c = zufall(5, 95), l = a * 100 + c; return m('🐍', `Eine Schlange ist ${a} m ${c} cm lang. Wie viele Zentimeter sind das?`, l, [a * 1000 + c, a * 10 + c, a * 100 + c * 10, l + 100, l - 100], `1 m = 100 cm. ${a} m sind ${a * 100} cm, dazu ${c} cm.`, z => z + ' cm'); },
    () => { const a = zufall(2, 6), c = zufall(1, 9) * 50, l = a * 1000 + c; return m('🐈', `Eine Katze wiegt ${a} kg ${c} g. Wie viele Gramm sind das?`, l, [a * 100 + c, a * 10000 + c, l + 1000, l - 1000, a * 1000 + c * 10], `1 kg = 1000 g. ${a} kg sind ${a * 1000} g, dazu ${c} g.`, z => z + ' g'); },
    () => { const s = zufall(13, 17) * 60 + waehle([25, 35, 40, 45, 50]), d = waehle([40, 45, 50, 55]), l = s + d; return m('🎬', `Der Tierfilm beginnt um ${uhr(s)} Uhr und dauert ${d} Minuten. Wann ist er zu Ende?`, l, [l + 10, l - 10, l + 60, l - 5, l + 15], `Rechne erst bis zur vollen Stunde, dann den Rest dazu: ${uhr(l)} Uhr.`, t => uhr(t) + ' Uhr'); },
    () => { const p = zufall(6, 18) * 100 + waehle([20, 30, 40, 60, 70, 80]), l = 2000 - p; return m('💶', `Das Hundefutter kostet ${euro(p)}. Du zahlst mit einem 20-Euro-Schein. Wie viel bekommst du zurück?`, l, [l + 100, l - 100, l + 10, l + 1000, l - 10], `Ergänze von ${euro(p)} bis 20 €: Das sind ${euro(l)}.`, euro); },
    () => { const a = zufall(5, 12), b = zufall(3, a - 1), l = 2 * (a + b); return m('🐇', `Ein Gehege ist ${a} m lang und ${b} m breit. Wie viele Meter Zaun braucht es rundherum?`, l, [a + b, a * b, l + 2, l - 2, 2 * a + b], `Alle vier Seiten zusammen: ${a} + ${b} + ${a} + ${b} = ${l}.`); },
    () => { const a = zufall(3, 5), b = zufall(2, 4), l = a * b; return m('🐩', `Du hast ${a} Halsbänder und ${b} Leinen. Wie viele verschiedene Paare aus Halsband und Leine gibt es?`, l, [a + b, l + a, l - 1, l + 1, l + 2], `Zu jedem der ${a} Halsbänder passen ${b} Leinen: ${a} · ${b} = ${l}.`); },
    () => { const d = waehle([25, 30, 40, 60, 75]), a = zufall(5, 15) * 10, l = a + 4 * d; return m('🔗', `${[0, 1, 2, 3].map(i => a + i * d).join(', ')}, … Welche Zahl kommt als Nächstes?`, l, [l + 10, l - 10, l + d, l - 5, l + 5], `Es werden immer ${d} mehr: ${l - d} + ${d} = ${l}.`); }
  ];
}
