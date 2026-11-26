// Aufgabenpool zur expressionistischen Lyrik (30 Aufgaben, je 10 pro Themenbereich; AFB I/II/III = 6/3/1 pro Bereich)
// Grundlage: Textblätter „Expressionistische Lyrik“ (Texte 1–6), Erwartungshorizont und Schaubild „Themenkreise“.
// kap = Themenbereich: 1 = Untergang und Zerfall (van Hoddis, Lichtenstein) · 2 = Hässlichkeit und Aufbruch (Benn, Stadler) · 3 = Großstadt und Krieg (Wolfenstein, Stramm)
// typ: kprim = 4 Aussagen richtig/falsch · mr = Mehrfachauswahl, Anzahl richtiger Antworten unbekannt · reihe = Reihenfolge · zuordnung = Textstelle → Kategorie
// Diese Datei liegt nur auf dem Server und wird nie vollständig an Schülergeräte geschickt.
'use strict';
module.exports = [
  // ================= Bereich 1: Untergang und Zerfall =================
  {
    id: 'B1-01', kap: 1, afb: 1, typ: 'kprim', text: 'van Hoddis: Weltende',
    frage: 'Jakob van Hoddis, „Weltende“ (1911): Was geschieht im Gedicht?',
    items: [
      { t: 'Dem Bürger fliegt der Hut vom Kopf.', ok: true, why: '„Dem Bürger fliegt vom spitzen Kopf der Hut“ (V. 1)' },
      { t: 'Die Dachdecker können sich rechtzeitig von den Dächern retten.', ok: false, why: 'Sie stürzen ab: „Dachdecker stürzen ab und gehn entzwei“ (V. 3)' },
      { t: 'Von der steigenden Flut an den Küsten erfährt man nur aus der Zeitung.', ok: true, why: '„Und an den Küsten – liest man – steigt die Flut.“ (V. 4) Der Einschub „– liest man –“ zeigt die medial vermittelte Wahrnehmung.' },
      { t: 'Der Sturm weht die Eisenbahnen ins Meer.', ok: false, why: 'Davon ist nicht die Rede: „Die Eisenbahnen fallen von den Brücken.“ (V. 8)' },
    ],
  },
  {
    id: 'B1-02', kap: 1, afb: 1, typ: 'mr', text: 'van Hoddis: Weltende',
    frage: 'Die Form von „Weltende“. Welche Aussagen treffen zu?',
    items: [
      { t: 'Das Gedicht hat zwei Strophen mit je vier Versen.', ok: true, why: 'Zwei Strophen mit je vier Versen (V. 1–4 und V. 5–8).' },
      { t: 'Das Metrum ist ein fünfhebiger Jambus.', ok: true, why: 'Fünfhebiger Jambus: „Dem Bür|ger fliegt | vom spit|zen Kopf | der Hut“ (V. 1).' },
      { t: 'Die erste Strophe hat einen umarmenden Reim, die zweite einen Kreuzreim (abba cdcd).', ok: true, why: 'Hut – Geschrei – entzwei – Flut (abba), hupfen – zerdrücken – Schnupfen – Brücken (cdcd).' },
      { t: 'Das Gedicht ist in freien Versen ohne Reim geschrieben.', ok: false, why: 'Im Gegenteil: Die strenge, traditionelle Form (Reim, Jambus) steht im Kontrast zum chaotischen Inhalt.' },
      { t: 'Ein lyrisches Ich schildert seine eigene Angst vor dem Untergang.', ok: false, why: 'Ein Sprecher-Ich tritt nicht auf. Die Katastrophen werden distanziert und gleichgültig registriert.' },
    ],
  },
  {
    id: 'B1-03', kap: 1, afb: 1, typ: 'mr', text: 'van Hoddis: Weltende',
    frage: 'Wodurch wird die Welt in „Weltende“ bedroht? Kreuze alles an, was im Gedicht vorkommt.',
    items: [
      { t: 'ein Sturm', ok: true, why: '„Der Sturm ist da“ (V. 5)' },
      { t: 'Meere, die an Land kommen und Dämme zerdrücken', ok: true, why: '„die wilden Meere hupfen / An Land, um dicke Dämme zu zerdrücken“ (V. 5 f.)' },
      { t: 'Eisenbahnen, die von Brücken fallen', ok: true, why: '„Die Eisenbahnen fallen von den Brücken.“ (V. 8) Der Mensch ist Naturgewalten und Technik ausgeliefert.' },
      { t: 'ein Erdbeben, das die Häuser einstürzen lässt', ok: false, why: 'Kein Erdbeben. Stürzende Häuser zeigt Ludwig Meidners Gemälde „Apokalyptische Landschaft“, nicht das Gedicht.' },
      { t: 'feindliche Soldaten', ok: false, why: 'Krieg kommt in „Weltende“ nicht vor. Die Bedrohung kommt von Natur (Sturm, Meere, Flut) und Technik (Eisenbahnen, Brücken, Dämme).' },
    ],
  },
  {
    id: 'B1-04', kap: 1, afb: 1, typ: 'kprim', text: 'Lichtenstein: Die Dämmerung',
    frage: 'Alfred Lichtenstein, „Die Dämmerung“ (1911): Was wird beobachtet?',
    items: [
      { t: 'Zwei Lahme kriechen schwatzend auf Krücken über das Feld.', ok: true, why: '„Auf lange Krücken schief herabgebückt / Und schwatzend kriechen auf dem Feld zwei Lahme.“ (V. 5 f.)' },
      { t: 'Ein blonder Dichter ist verrückt geworden.', ok: false, why: 'Es heißt nur „vielleicht“: „Ein blonder Dichter wird vielleicht verrückt.“ (V. 7)' },
      { t: 'Eine Dame stolpert über ein Pferdchen.', ok: false, why: 'Umgekehrt: „Ein Pferdchen stolpert über eine Dame.“ (V. 8)' },
      { t: 'An einem Fenster klebt ein fetter Mann.', ok: true, why: '„An einem Fenster klebt ein fetter Mann.“ (V. 9)' },
    ],
  },
  {
    id: 'B1-05', kap: 1, afb: 1, typ: 'mr', text: 'Lichtenstein: Die Dämmerung',
    frage: 'Die Form von „Die Dämmerung“. Welche Aussagen treffen zu?',
    items: [
      { t: 'Das Gedicht hat drei Strophen mit je vier Versen.', ok: true, why: 'Drei Strophen mit je vier Versen (V. 1–12).' },
      { t: 'Es ist durchgehend im Kreuzreim (abab) geschrieben.', ok: true, why: 'z. B. Teich – gefangen – bleich – ausgegangen (V. 1–4).' },
      { t: 'Fast jeder Vers ist ein eigener Hauptsatz (Zeilenstil).', ok: true, why: 'z. B. „Ein Kinderwagen schreit und Hunde fluchen.“ (V. 12) Die Bilder werden ohne Zusammenhang gereiht (Reihungsstil).' },
      { t: 'Das Gedicht ist ein Sonett.', ok: false, why: 'Ein Sonett (zwei Quartette, zwei Terzette) ist Wolfensteins „Städter“. „Die Dämmerung“ besteht aus drei Vierzeilern.' },
      { t: 'Die Verse erzählen eine zusammenhängende Geschichte über einen dicken Jungen.', ok: false, why: 'Der Junge kommt nur in V. 1 vor. Das Gedicht reiht zwölf alltägliche, verzerrte Beobachtungen ohne Zusammenhang.' },
    ],
  },
  {
    id: 'B1-06', kap: 1, afb: 1, typ: 'kprim', text: 'Lichtenstein: Die Dämmerung',
    frage: 'Wortlaut und Worterklärungen zu „Die Dämmerung“.',
    items: [
      { t: '„verbummelt“ (V. 3) bedeutet hier „heruntergekommen, verlottert“.', ok: true, why: 'So erklärt es die Anmerkung: „verbummelt (V. 3): heruntergekommen, verlottert.“' },
      { t: 'Der Himmel sieht aus, als wäre ihm die Schminke ausgegangen.', ok: true, why: '„Der Himmel sieht verbummelt aus und bleich, / Als wäre ihm die Schminke ausgegangen.“ (V. 3 f.)' },
      { t: 'Der Wind hat sich in einem Baum gefangen.', ok: true, why: '„Der Wind hat sich in einem Baum gefangen.“ (V. 2)' },
      { t: 'Am Schluss lacht ein Kinderwagen und Hunde bellen.', ok: false, why: '„Ein Kinderwagen schreit und Hunde fluchen.“ (V. 12)' },
    ],
  },
  {
    id: 'B1-07', kap: 1, afb: 2, typ: 'zuordnung', text: 'Weltende · Die Dämmerung',
    frage: 'Ordne jeder Textstelle das sprachliche Mittel zu, das hier vor allem wirkt.',
    kategorien: ['Personifikation', 'Verdinglichung des Menschen', 'Einschub: distanzierte, medial vermittelte Wahrnehmung', 'Banales gleichrangig neben der Katastrophe', 'Vertauschung: Subjekt und Handlung passen nicht zusammen'],
    items: [
      { t: '„die wilden Meere hupfen“ (Weltende, V. 5)', ok: 'Personifikation', why: 'Verniedlichende Personifikation: Die Meere „hupfen“ wie Kinder (Weltende, V. 5).' },
      { t: '„Dachdecker stürzen ab und gehn entzwei“ (Weltende, V. 3)', ok: 'Verdinglichung des Menschen', why: 'Groteske Verdinglichung: Die Dachdecker „gehn entzwei“ wie Gegenstände (Weltende, V. 3).' },
      { t: '„Und an den Küsten – liest man – steigt die Flut.“ (Weltende, V. 4)', ok: 'Einschub: distanzierte, medial vermittelte Wahrnehmung', why: 'Der Einschub „– liest man –“ zeigt, dass man die Katastrophe nur aus der Zeitung kennt (Weltende, V. 4).' },
      { t: '„Die meisten Menschen haben einen Schnupfen.“ (Weltende, V. 7)', ok: 'Banales gleichrangig neben der Katastrophe', why: 'Antiklimax: Der Schnupfen steht zwischen Sturmflut und Zugunglück (Weltende, V. 5–8).' },
      { t: '„Der Himmel sieht verbummelt aus und bleich“ (Dämmerung, V. 3)', ok: 'Personifikation', why: 'Der Himmel wird wie ein Mensch beschrieben, dem „die Schminke ausgegangen“ ist (Dämmerung, V. 3 f.).' },
      { t: '„Ein dicker Junge spielt mit einem Teich.“ (Dämmerung, V. 1)', ok: 'Vertauschung: Subjekt und Handlung passen nicht zusammen', why: 'Ein Teich ist kein Spielzeug. Die Vertauschung durchbricht die Sehgewohnheiten (Dämmerung, V. 1).' },
    ],
  },
  {
    id: 'B1-08', kap: 1, afb: 2, typ: 'kprim', text: 'van Hoddis: Weltende',
    frage: 'Wie lässt sich „Weltende“ deuten?',
    items: [
      { t: 'Weil Banales („Hut“, „Schnupfen“) gleichrangig neben Katastrophen steht, wirkt das Gedicht ironisch und grotesk.', ok: true, why: '„Dem Bürger fliegt vom spitzen Kopf der Hut“ (V. 1) und „Die meisten Menschen haben einen Schnupfen“ (V. 7) stehen neben Flut und Zugunglück. Wirkung: ironisch, grotesk, unheimlich.' },
      { t: 'Die Verse sind durch kausale Verbindungen (weil, deshalb) verknüpft, sodass eine fortlaufende Handlung entsteht.', ok: false, why: 'Jeder Vers ist ein abgeschlossener Satz; die Verse sind ohne kausale Verbindung gereiht (Reihungs- bzw. Simultanstil).' },
      { t: 'Der Mensch erscheint als Held, der sich gegen die Naturgewalten stemmt.', ok: false, why: 'Der Mensch erscheint klein, passiv, verdinglicht und ohne Überblick; er ist Natur und Technik ausgeliefert (z. B. „Dachdecker … gehn entzwei“, V. 3).' },
      { t: 'Das Gedicht zeigt den Zerfall einer scheinbar sicheren bürgerlichen Ordnung.', ok: true, why: 'Thema: der Untergang der bürgerlichen Welt als groteske Montage gleichzeitiger, gleichgültig registrierter Katastrophen. Schon im ersten Vers fliegt „Dem Bürger“ der Hut vom Kopf.' },
    ],
  },
  {
    id: 'B1-09', kap: 1, afb: 2, typ: 'kprim', text: 'Lichtenstein: Die Dämmerung',
    frage: 'Wie lässt sich „Die Dämmerung“ deuten?',
    items: [
      { t: 'Das lyrische Ich ist ein kühler, distanzierter Beobachter, der ohne Mitgefühl registriert.', ok: true, why: 'Es registriert ohne Wertung, z. B. „Ein blonder Dichter wird vielleicht verrückt“ (V. 7); das „vielleicht“ wirkt ironisch.' },
      { t: 'Die Menschen erscheinen als deformierte, lächerliche Typen ohne Beziehung zueinander.', ok: true, why: 'Typisierende Adjektive: „dicker Junge“, „fetter Mann“, „weiches Weib“, „grauer Clown“ (V. 1, 9–11).' },
      { t: 'Im Gedicht werden die Dinge verdinglicht und die Menschen belebt.', ok: false, why: 'Umgekehrt: Dinge werden belebt („Kinderwagen schreit“, V. 12; der Himmel mit „Schminke“, V. 4), Menschen verdinglicht (der Mann „klebt“ am Fenster, V. 9).' },
      { t: 'Der Titel meint nur die Abendstimmung und hat keine weitere Bedeutung.', ok: false, why: '„Dämmerung“ steht für Übergang und Untergang (vgl. die Anthologie „Menschheitsdämmerung“, 1919): eine Welt im Zwielicht, in der die Ordnung verschwimmt.' },
    ],
  },
  {
    id: 'B1-10', kap: 1, afb: 3, typ: 'kprim', text: 'Weltende · Die Dämmerung',
    frage: 'Beurteile die folgenden Deutungen der beiden Gedichte. Welche lassen sich am Text belegen?',
    items: [
      { t: 'In beiden Gedichten steht die regelmäßige Form im Kontrast zur zerfallenden Welt; die Ordnung ist nur noch äußerlich.', ok: true, why: 'Beide sind gereimt und im fünfhebigen Jambus geschrieben, zeigen aber eine aus den Fugen geratene Welt (Weltende: abba cdcd; Dämmerung: durchgehend abab).' },
      { t: 'Die Reihung zusammenhangloser Bilder spiegelt eine Welt, in der der Mensch keinen Überblick und keinen Sinnzusammenhang mehr findet.', ok: true, why: 'Reihungs- bzw. Simultanstil: Jeder Vers ein Satz, ohne kausale Verbindung. Probleme: Sinn- und Ordnungsverlust, Zerfall der Wahrnehmung.' },
      { t: 'Ludwig Meidners „Apokalyptische Landschaft“ zeigt den Untergang genauso distanziert-ironisch wie van Hoddis.', ok: false, why: 'Meidner zeigt den Untergang pathetisch und dynamisch (stürzende Häuser, grelle Lichtbahnen, schräge Linien), van Hoddis dagegen distanziert-ironisch. Gemeinsam ist beiden die Gleichzeitigkeit und Zersplitterung der Welt.' },
      { t: 'Weil beide Gedichte gereimt sind, gehören sie eigentlich nicht zum Expressionismus.', ok: false, why: '„Weltende“ gilt sogar als Initialtext des Expressionismus (Simultanstil). Expressionistisch ist hier nicht die Form, sondern die Art, die Welt zu zeigen.' },
    ],
  },

  // ================= Bereich 2: Hässlichkeit und Aufbruch =================
  {
    id: 'B2-01', kap: 2, afb: 1, typ: 'kprim', text: 'Benn: Schöne Jugend',
    frage: 'Gottfried Benn, „Schöne Jugend“ (1910): Was wird geschildert?',
    items: [
      { t: 'Das Mädchen hat lange im Schilf gelegen.', ok: true, why: '„Der Mund eines Mädchens, das lange im Schilf gelegen hatte“ (V. 1)' },
      { t: 'Unter dem Zwerchfell findet man ein Nest junger Ratten.', ok: true, why: '„Schließlich in einer Laube unter dem Zwerchfell / fand man ein Nest von jungen Ratten.“ (V. 4 f.)' },
      { t: 'Alle jungen Ratten sind noch am Leben.', ok: false, why: '„Ein kleines Schwesterchen lag tot.“ (V. 6)' },
      { t: 'Die überlebenden Ratten werden freigelassen.', ok: false, why: '„Man warf sie allesamt ins Wasser.“ (V. 11)' },
    ],
  },
  {
    id: 'B2-02', kap: 2, afb: 1, typ: 'reihe', text: 'Benn: Schöne Jugend',
    frage: 'Bring die Schritte der Obduktion in „Schöne Jugend“ in die Reihenfolge des Gedichts (oben = zuerst).',
    items: [
      'Der Mund des Mädchens sieht angeknabbert aus.',
      'Man bricht die Brust auf; die Speiseröhre ist löcherig.',
      'Unter dem Zwerchfell findet man ein Nest junger Ratten.',
      'Ein kleines Schwesterchen liegt tot.',
      'Man wirft die Ratten allesamt ins Wasser.',
    ],
    erkl: 'Die Abfolge im Gedicht: „Der Mund eines Mädchens … / sah so angeknabbert aus.“ (V. 1 f.) – „Als man die Brust aufbrach, war die Speiseröhre so löcherig.“ (V. 3) – „fand man ein Nest von jungen Ratten.“ (V. 5) – „Ein kleines Schwesterchen lag tot.“ (V. 6) – „Man warf sie allesamt ins Wasser.“ (V. 11)',
  },
  {
    id: 'B2-03', kap: 2, afb: 1, typ: 'mr', text: 'Benn: Schöne Jugend',
    frage: 'Form und Entstehung von „Schöne Jugend“. Welche Aussagen treffen zu?',
    items: [
      { t: 'Das Gedicht besteht aus einer Strophe mit zwölf Versen.', ok: true, why: 'Eine Strophe, zwölf Verse.' },
      { t: 'Es hat keinen Reim und kein festes Metrum.', ok: true, why: 'Freie, prosanahe Verse mit Zeilensprüngen (z. B. V. 4/5, 8/9). Die Form wirkt wie ein nüchterner Sektionsbericht.' },
      { t: 'Es stammt aus dem Zyklus „Morgue und andere Gedichte“; „Morgue“ bedeutet Leichenschauhaus.', ok: true, why: 'Quellenangabe: „Aus dem Zyklus ‚Morgue und andere Gedichte‘ (1912)“. Benn war Arzt und schrieb aus der Erfahrung des Seziersaals.' },
      { t: 'Das Gedicht ist ein Sonett mit Kreuzreim.', ok: false, why: 'Kein Reim, keine Strophengliederung. Ein Sonett ist Wolfensteins „Städter“.' },
      { t: 'Das ertrunkene Mädchen spricht selbst als lyrisches Ich.', ok: false, why: 'Es spricht ein unpersönliches „man“: „Als man die Brust aufbrach“ (V. 3), „fand man“ (V. 5), „Man warf sie“ (V. 11).' },
    ],
  },
  {
    id: 'B2-04', kap: 2, afb: 1, typ: 'kprim', text: 'Stadler: Form ist Wollust',
    frage: 'Ernst Stadler, „Form ist Wollust“ (1914): Was sagt das lyrische Ich?',
    items: [
      { t: 'Es nennt die Form „Wollust, Friede, himmlisches Genügen“.', ok: true, why: '„Form ist Wollust, Friede, himmlisches Genügen“ (V. 3)' },
      { t: 'Es möchte sich in der Form einrichten und dort zur Ruhe kommen.', ok: false, why: 'Es empfindet die Form als Fessel: „Form will mich verschnüren und verengen, / Doch ich will mein Sein in alle Weiten drängen“ (V. 5 f.)' },
      { t: 'Es fühlt sich zu den „Dumpfen“ und den „Armen“ hingezogen.', ok: true, why: '„Doch mich treibt es zu den Dumpfen, zu den Armen“ (V. 8)' },
      { t: 'Erfüllung findet es am Ende im Rückzug in die Einsamkeit.', ok: false, why: 'Erfüllung kommt durch Hingabe: „Und in grenzenlosem Michverschenken / Will mich Leben mit Erfüllung tränken.“ (V. 9 f.)' },
    ],
  },
  {
    id: 'B2-05', kap: 2, afb: 1, typ: 'mr', text: 'Stadler: Form ist Wollust',
    frage: 'Form und Sprache von „Form ist Wollust“. Welche Aussagen treffen zu?',
    items: [
      { t: 'Das Gedicht ist im Paarreim geschrieben (aabbccddee).', ok: true, why: 'zerspringen – dringen, Genügen – umzupflügen, verengen – drängen … (V. 1–10)' },
      { t: 'Es enthält Anaphern („Form …“ / „Doch …“).', ok: true, why: '„Form ist …“ (V. 3, 7), „Form will …“ (V. 5) – „Doch mich …“ (V. 4, 8), „Doch ich …“ (V. 6).' },
      { t: '„Michverschenken“ ist ein Neologismus.', ok: true, why: '„in grenzenlosem Michverschenken“ (V. 9): eine Wortneubildung.' },
      { t: 'Das Gedicht verzichtet vollständig auf Reim und Rhythmus.', ok: false, why: 'Es hält Paarreim und einen trochäischen Grundrhythmus ein, mit unterschiedlich langen Versen.' },
      { t: 'Das Gedicht besteht aus drei Strophen.', ok: false, why: 'Es ist eine Strophe mit zehn Versen.' },
    ],
  },
  {
    id: 'B2-06', kap: 2, afb: 1, typ: 'kprim', text: 'Stadler: Form ist Wollust',
    frage: 'Wortlaut, Quelle und Autor von „Form ist Wollust“.',
    items: [
      { t: 'Im Gedicht heißt es: „Form ist klare Härte ohn’ Erbarmen“.', ok: true, why: '„Form ist klare Härte ohn’ Erbarmen“ (V. 7)' },
      { t: 'Das Gedicht stammt aus dem Band „Die gottlosen Jahre“.', ok: false, why: 'Es stammt aus dem Gedichtband „Der Aufbruch“ (1914). „Die gottlosen Jahre“ ist Wolfensteins Band.' },
      { t: '„Riegel“ bedeutet Verschluss, „Ackerschollen“ sind Erdklumpen auf dem Feld.', ok: true, why: 'So die Anmerkung: „Riegel: Verschluss; Ackerschollen: Erdklumpen auf dem Feld.“' },
      { t: 'Ernst Stadler fiel 1915 an der Ostfront.', ok: false, why: 'Stadler fiel 1914 kurz nach Kriegsbeginn. 1915 an der Ostfront fiel August Stramm.' },
    ],
  },
  {
    id: 'B2-07', kap: 2, afb: 2, typ: 'kprim', text: 'Benn: Schöne Jugend',
    frage: 'Wie lässt sich „Schöne Jugend“ deuten?',
    items: [
      { t: 'Medizinisches Vokabular und das unpersönliche „man“ lassen das Gedicht wie einen nüchternen Sektionsbericht wirken.', ok: true, why: 'Speiseröhre, Zwerchfell, Leber, Niere (V. 3–7) und „man“ (V. 3, 5, 11).' },
      { t: 'Der Titel „Schöne Jugend“ bezieht sich auf die Ratten, nicht auf das Mädchen.', ok: true, why: 'Die Ratten „hatten / hier eine schöne Jugend verlebt“ (V. 8 f.).' },
      { t: 'Die verniedlichenden Wörter („Nest“, „Schwesterchen“, „kleine Schnauzen“) drücken echtes Mitleid des Sprechers aus.', ok: false, why: 'Die idyllischen Wörter wirken zynisch-ironisch; der sentimentale Ausruf „Ach, wie die kleinen Schnauzen quietschten!“ (V. 12) ist eine Parodie.' },
      { t: 'Der Mensch erscheint als Ebenbild Gottes, dessen Würde auch im Tod gewahrt bleibt.', ok: false, why: 'Der Mensch erscheint als namenloser Körper im biologischen Kreislauf, der Ratten als Nahrung dient: „Die anderen lebten von Leber und Niere“ (V. 7).' },
    ],
  },
  {
    id: 'B2-08', kap: 2, afb: 2, typ: 'kprim', text: 'Stadler: Form ist Wollust',
    frage: 'Wie lässt sich „Form ist Wollust“ deuten?',
    items: [
      { t: 'Die Verse 3–8 sind antithetisch gebaut: Auf jede Aussage über die Form folgt die Gegenbewegung des Ichs.', ok: true, why: '„Form ist Wollust …“ (V. 3) – „Doch mich reißt es …“ (V. 4); „Form will mich verschnüren …“ (V. 5) – „Doch ich will …“ (V. 6); „Form ist klare Härte …“ (V. 7) – „Doch mich treibt es …“ (V. 8).' },
      { t: 'Das Wortfeld Bewegung und Drang (zerspringen, dringen, reißt, drängen, treibt) unterstreicht den Aufbruch.', ok: true, why: '„zerspringen“ (V. 1), „dringen“ (V. 2), „reißt“ (V. 4), „drängen“ (V. 6), „treibt“ (V. 8). Ton: drängend, pathetisch, vital.' },
      { t: 'Das Gedicht ist ein Bekenntnis zum Ästhetizismus der Jahrhundertwende (l’art pour l’art).', ok: false, why: 'Es ist ein Programmgedicht gegen den Ästhetizismus (l’art pour l’art, Stefan George).' },
      { t: 'Das Ich erscheint passiv und in Auflösung begriffen.', ok: false, why: 'Das Ich will sich entgrenzen, ist aktiv, vital und solidarisch – ein Gegenbild zum zerfallenden Ich, das auf den „neuen Menschen“ vorausweist.' },
    ],
  },
  {
    id: 'B2-09', kap: 2, afb: 2, typ: 'mr', text: 'Benn · Stadler (Schaubild)',
    frage: 'Benn und Stadler im Schaubild „Themenkreise des Expressionismus“. Welche Aussagen treffen zu?',
    items: [
      { t: 'Beide Gedichte gehören zum Themenkreis „Bruch mit der Tradition: neue Form & Sprache“ (D).', ok: true, why: 'Benn: Themen B, C, D; Stadler: Thema D.' },
      { t: 'Stadlers Gedicht ist das einzige der sechs Texte mit nur einem Themenkreis.', ok: true, why: 'Lösung zum Schaubild: „Stadler hat nur ein Thema (D)“.' },
      { t: 'Mit seinem Aufbruchsgedicht bildet Stadler den Gegenpol zum Untergangsmotiv (A).', ok: true, why: 'Lösung zum Schaubild: „Mit seinem Aufbruchsgedicht bildet er den Gegenpol zum Untergangsmotiv (A).“' },
      { t: 'Benns Gedicht gehört zum Themenkreis „Großstadt & Moderne“ (F).', ok: false, why: 'Benns „Schöne Jugend“ gehört zu B (Sinnverlust & Nihilismus), C (Entmenschlichung & Tod) und D (Bruch mit der Tradition).' },
      { t: 'Benns Gedicht gehört zum Themenkreis „Entfremdung & Einsamkeit“ (E).', ok: false, why: 'E gehört zu Lichtenstein und Wolfenstein. Benn: B, C, D.' },
    ],
  },
  {
    id: 'B2-10', kap: 2, afb: 3, typ: 'kprim', text: 'Benn · Stadler',
    frage: 'Beurteile die folgenden Deutungen. Welche lassen sich am Text belegen?',
    items: [
      { t: 'Benn: Titel und Ophelia-Motiv wecken die Erwartung eines romantisch verklärten Todes; der Bruch mit dieser Erwartung entlarvt die Idealisierung als Illusion.', ok: true, why: 'Statt Schönheit und Unschuld zeigt das Gedicht Verwesung und Ratten („so angeknabbert“, V. 2; „Nest von jungen Ratten“, V. 5). Das „Hässliche“ wird Gegenstand der Kunst.' },
      { t: 'Benn: Odilon Redons „Ophelia“ und das Gedicht stellen den Tod gleichermaßen zart und farbig dar.', ok: false, why: 'Redons Bild ist zart und farbig; Benns Gedicht dagegen schockiert. Der Bruch mit dem bürgerlichen Schönheitsideal sollte provozieren.' },
      { t: 'Stadler: Das Gedicht hält Reim und Rhythmus ein, zeigt aber mit langen Versen, dem Zeilensprung V. 9/10 und dem Neologismus das Drängen über die Grenze hinaus.', ok: true, why: 'Paarreim und trochäischer Rhythmus bleiben, aber „Und in grenzenlosem Michverschenken / Will mich Leben mit Erfüllung tränken“ (V. 9 f.) greift über die Versgrenze. Form wird als Grenze erfahren, die überwunden werden muss.' },
      { t: 'Stadler: Das Gedicht fordert, jede Form abzuschaffen, und verwirklicht das konsequent in freien, reimlosen Versen.', ok: false, why: 'Das Gedicht ist selbst gereimt (Paarreim) und rhythmisch gebaut; es sprengt die Form also nicht vollständig.' },
    ],
  },

  // ================= Bereich 3: Großstadt und Krieg =================
  {
    id: 'B3-01', kap: 3, afb: 1, typ: 'kprim', text: 'Wolfenstein: Städter',
    frage: 'Alfred Wolfenstein, „Städter“ (1914): Was wird beschrieben?',
    items: [
      { t: 'Die Fenster stehen nah beieinander wie Löcher eines Siebes.', ok: true, why: '„Nah wie Löcher eines Siebes stehn / Fenster beieinander“ (V. 1 f.)' },
      { t: 'In den Straßenbahnen sitzen die Leute dicht ineinander hineingehakt.', ok: true, why: '„Ineinander dicht hineingehakt / Sitzen in den Trams die zwei Fassaden / Leute“ (V. 5–7); Trams = Straßenbahnen.' },
      { t: 'Die Wände sind so dick, dass niemand den anderen hört.', ok: false, why: 'Umgekehrt: „Unsre Wände sind so dünn wie Haut, / Dass ein jeder teilnimmt, wenn ich weine“ (V. 9 f.)' },
      { t: 'Am Ende fühlt sich jeder in der Gemeinschaft geborgen.', ok: false, why: '„Steht doch jeder fern und fühlt: alleine.“ (V. 14)' },
    ],
  },
  {
    id: 'B3-02', kap: 3, afb: 1, typ: 'mr', text: 'Wolfenstein: Städter',
    frage: 'Form und Quelle von „Städter“. Welche Aussagen treffen zu?',
    items: [
      { t: 'Das Gedicht ist ein Sonett (zwei Quartette, zwei Terzette).', ok: true, why: 'V. 1–4 und 5–8 sind Quartette, V. 9–11 und 12–14 Terzette.' },
      { t: 'Die Quartette haben einen umarmenden Reim (abba cddc).', ok: true, why: 'stehn – fassen – Straßen – sehn; hineingehakt – Fassaden – ausladen – ineinanderragt.' },
      { t: 'Das Metrum ist ein fünfhebiger Trochäus.', ok: true, why: 'Fünfhebiger Trochäus: „Nah wie | Löcher | eines | Siebes | stehn“ (V. 1).' },
      { t: 'Das Gedicht ist in freien Versen ohne Reim geschrieben.', ok: false, why: 'Es ist eine strenge, geschlossene Sonettform mit Reim.' },
      { t: 'Es stammt aus dem Gedichtband „Der Aufbruch“.', ok: false, why: 'Es stammt aus „Die gottlosen Jahre“ (1914). „Der Aufbruch“ ist Stadlers Band.' },
    ],
  },
  {
    id: 'B3-03', kap: 3, afb: 1, typ: 'kprim', text: 'Stramm: Patrouille',
    frage: 'August Stramm, „Patrouille“ (1914): Was steht im Gedicht?',
    items: [
      { t: 'Die Steine „feinden“.', ok: true, why: '„Die Steine feinden“ (V. 1)' },
      { t: 'Ein Fenster „grinst Verrat“.', ok: true, why: '„Fenster grinst Verrat“ (V. 2)' },
      { t: 'Der einzige Punkt des Gedichts steht nach dem letzten Wort „Tod“.', ok: true, why: '„Tod.“ (V. 6) – der einzige Punkt als harte Pointe.' },
      { t: 'Das Gedicht nennt genau, wer schießt und wer stirbt.', ok: false, why: 'Es fehlen Subjekt, Ort und klare Handlung: „Gellen / Tod.“ (V. 5 f.) – wer gellt, wer stirbt, bleibt offen.' },
    ],
  },
  {
    id: 'B3-04', kap: 3, afb: 1, typ: 'mr', text: 'Stramm: Sturmangriff',
    frage: 'Die Form von „Sturmangriff“ (1915). Welche Aussagen treffen zu?',
    items: [
      { t: 'Das Gedicht hat zehn Verse und keine Satzzeichen.', ok: true, why: 'Zehn Verse ohne ein einziges Satzzeichen.' },
      { t: 'Zwei Langverse (V. 1 und V. 10) rahmen Verse aus einzelnen Wörtern ein.', ok: true, why: '„Aus allen Winkeln gellen Fürchte Wollen“ (V. 1) und „Blinde schlächtert wildum das Entsetzen“ (V. 10) rahmen die Ein-Wort-Verse „Kreisch / Peitscht / … / Her“ (V. 2–7).' },
      { t: 'Nur die Verse 9 und 10 reimen sich.', ok: true, why: '„fetzen“ (V. 9) – „Entsetzen“ (V. 10)' },
      { t: 'Das Gedicht hat vier Strophen mit Kreuzreim.', ok: false, why: 'Es hat keine Strophen und (fast) keinen Reim.' },
      { t: 'Das Metrum ist ein regelmäßiger fünfhebiger Jambus.', ok: false, why: 'Es gibt kein Metrum; die Ein-Wort-Verse zerhacken den Satz wie stoßweiser Atem.' },
    ],
  },
  {
    id: 'B3-05', kap: 3, afb: 1, typ: 'zuordnung', text: 'Städter · Patrouille · Sturmangriff',
    frage: 'Aus welchem Gedicht stammt die Stelle?',
    kategorien: ['Städter', 'Patrouille', 'Sturmangriff'],
    items: [
      { t: '„Äste würgen“', ok: 'Patrouille', why: '„Äste würgen“ (Patrouille, V. 3)' },
      { t: '„Berge Sträucher blättern raschlig“', ok: 'Patrouille', why: '„Berge Sträucher blättern raschlig“ (Patrouille, V. 4)' },
      { t: '„Die Himmel fetzen“', ok: 'Sturmangriff', why: '„Die Himmel fetzen“ (Sturmangriff, V. 9)' },
      { t: '„Den keuchen Tod“', ok: 'Sturmangriff', why: '„Den keuchen Tod“ (Sturmangriff, V. 8)' },
      { t: '„Grau geschwollen wie Gewürgte sehn“', ok: 'Städter', why: '„dass die Straßen / Grau geschwollen wie Gewürgte sehn“ (Städter, V. 3 f.)' },
      { t: '„Flüstern dringt hinüber wie Gegröle“', ok: 'Städter', why: '„Flüstern dringt hinüber wie Gegröle“ (Städter, V. 11)' },
    ],
  },
  {
    id: 'B3-06', kap: 3, afb: 1, typ: 'kprim', text: 'Stramm: Patrouille · Sturmangriff',
    frage: 'Worterklärungen zu Stramms Gedichten.',
    items: [
      { t: '„raschlig“ ist eine Neubildung zu „rascheln“.', ok: true, why: 'Anmerkung: „raschlig: Neubildung zu ‚rascheln‘“ (Patrouille, V. 4).' },
      { t: '„Fürchte“ ist eine Neubildung, der Plural zu „Furcht“.', ok: true, why: 'Anmerkung: „Fürchte: Neubildung, Plural zu ‚Furcht‘“ (Sturmangriff, V. 1).' },
      { t: '„wildum“ bedeutet „wild umher“.', ok: true, why: 'Anmerkung: „wildum: wild umher“ (Sturmangriff, V. 10).' },
      { t: 'Eine „Patrouille“ ist ein Angriff großer Truppenverbände.', ok: false, why: 'Anmerkung: „Patrouille: Erkundungsgang einer kleinen Gruppe von Soldaten.“' },
    ],
  },
  {
    id: 'B3-07', kap: 3, afb: 2, typ: 'kprim', text: 'Wolfenstein: Städter',
    frage: 'Wie lässt sich „Städter“ deuten?',
    items: [
      { t: 'Das Gedicht zeigt ein Paradox der Großstadt: äußerste räumliche Nähe bei völliger innerer Vereinsamung.', ok: true, why: 'Nähe: „Unsre Wände sind so dünn wie Haut“ (V. 9) – Vereinsamung: „Steht doch jeder fern und fühlt: alleine.“ (V. 14)' },
      { t: 'Die Menschen werden verdinglicht, wenn von „die zwei Fassaden / Leute“ die Rede ist.', ok: true, why: '„Sitzen in den Trams die zwei Fassaden / Leute“ (V. 6 f.): Der Mensch ist anonymer Teil der Masse, „Fassade“.' },
      { t: 'Die Großstadt erscheint als Ort der Geborgenheit und Gemeinschaft.', ok: false, why: 'Jeder steht „wie stumm in abgeschlossner Höhle / Unberührt und ungeschaut“ (V. 12 f.). Probleme: Anonymität, fehlende Privatsphäre, Kontaktlosigkeit.' },
      { t: 'Die Vergleiche („wie Löcher eines Siebes“, „wie Gewürgte“) lassen die Stadt idyllisch wirken.', ok: false, why: 'Die Vergleiche gehören zum Wortfeld der Enge und wirken bedrohlich: Die Straßen sehen „Grau geschwollen wie Gewürgte“ aus (V. 4).' },
    ],
  },
  {
    id: 'B3-08', kap: 3, afb: 2, typ: 'kprim', text: 'Stramm: Patrouille · Sturmangriff',
    frage: 'Wie lassen sich Stramms Kriegsgedichte deuten?',
    items: [
      { t: 'Der Mensch kommt kaum noch vor; er ist auf Wahrnehmung und Affekte wie Furcht reduziert.', ok: true, why: 'Kein Ich, kein Soldat: „Aus allen Winkeln gellen Fürchte Wollen“ (Sturmangriff, V. 1). Der Mensch verschwindet hinter anonymen Kräften („Das Leben“, „Den keuchen Tod“).' },
      { t: 'In „Sturmangriff“ zerhacken die Ein-Wort-Verse einen einzigen Satz wie stoßweiser Atem.', ok: true, why: '„Kreisch / Peitscht / Das Leben / Vor / Sich / Her / Den keuchen Tod“ (V. 2–8)' },
      { t: 'Stramm schrieb aus der Distanz, ohne selbst Soldat gewesen zu sein.', ok: false, why: 'Stramm war Offizier und fiel 1915 an der Ostfront.' },
      { t: 'Die Gedichte feiern die Kriegsbegeisterung von 1914.', ok: false, why: 'Sie zerstören die Kriegsbegeisterung: Die ganze Umwelt wird zum Feind („Die Steine feinden“, Patrouille, V. 1), am Ende stehen „Tod.“ und „Entsetzen“.' },
    ],
  },
  {
    id: 'B3-09', kap: 3, afb: 2, typ: 'zuordnung', text: 'Alle Texte (Schaubild)',
    frage: 'Ordne jedem Menschenbild aus dem Schaubild das passende Gedicht zu.',
    kategorien: ['Weltende', 'Die Dämmerung', 'Schöne Jugend', 'Form ist Wollust', 'Städter', 'Patrouille / Sturmangriff'],
    items: [
      { t: 'klein, passiv, verdinglicht', ok: 'Weltende', why: 'van Hoddis: „Dachdecker stürzen ab und gehn entzwei“ (V. 3).' },
      { t: 'deformierte, lächerliche Typen ohne Beziehung zueinander', ok: 'Die Dämmerung', why: 'Lichtenstein: „Ein dicker Junge“, „ein fetter Mann“, „Ein grauer Clown“ (V. 1, 9, 11).' },
      { t: 'namenloser Körper im biologischen Kreislauf', ok: 'Schöne Jugend', why: 'Benn: Die Ratten „lebten von Leber und Niere“ (V. 7) der Toten.' },
      { t: 'will sich entgrenzen: vital, solidarisch – „neuer Mensch“', ok: 'Form ist Wollust', why: 'Stadler: „Doch ich will mein Sein in alle Weiten drängen“ (V. 6), „zu den Dumpfen, zu den Armen“ (V. 8).' },
      { t: 'anonymer Teil der Masse, „Fassade“, isoliert', ok: 'Städter', why: 'Wolfenstein: „die zwei Fassaden / Leute“ (V. 6 f.), „fühlt: alleine“ (V. 14).' },
      { t: 'verschwindet, reduziert auf Angst und Affekte', ok: 'Patrouille / Sturmangriff', why: 'Stramm: „gellen Fürchte Wollen“ (Sturmangriff, V. 1); in „Patrouille“ tritt kein Mensch auf.' },
    ],
  },
  {
    id: 'B3-10', kap: 3, afb: 3, typ: 'kprim', text: 'Stramm · Wolfenstein',
    frage: 'Beurteile die folgenden Aussagen zu Stramms „Kompressionsstil“. Welche treffen zu?',
    items: [
      { t: '„Kompressionsstil“ heißt: Die Sprache wird auf Kernwörter verdichtet; Artikel, Konjunktionen und Satzzeichen fallen weg, Wörter werden in eine neue Wortart gezwungen.', ok: true, why: 'z. B. „Fenster grinst Verrat“ (Patrouille, V. 2) ohne Artikel; „Gellen“ (V. 5) als substantiviertes Verb; „Den keuchen Tod“ (Sturmangriff, V. 8).' },
      { t: '„Patrouille“ wirkt eher still und lauernd, „Sturmangriff“ laut, schnell und chaotisch.', ok: true, why: '„Patrouille“: lauernde Angst vor dem unsichtbaren Feind, Ende „Tod.“; „Sturmangriff“: kollektive Bewegung („Kreisch / Peitscht“), Ende im „Entsetzen“.' },
      { t: 'Man kann „Patrouille“ ohne Verlust in einen sachlichen Bericht übertragen, weil alle Informationen im Text stehen.', ok: false, why: 'Es fehlen Subjekt, Ort und klare Handlung (Wer gellt? Wer stirbt?), die Neubildungen sind mehrdeutig. Verloren gehen Unmittelbarkeit, stockender Rhythmus und subjektive Angst.' },
      { t: 'Wie Wolfensteins Sonett halten Stramms Gedichte an einer strengen, geschlossenen Form fest.', ok: false, why: 'Stramms Gedichte haben keine Strophen, kein Metrum und (fast) keinen Reim. Die zerfallende Form spiegelt die Unsagbarkeit des Erlebten (Sprachkrise).' },
    ],
  },
];
