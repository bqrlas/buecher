'use strict';
// ---------- Suche (sucht nur im Inhaltsverzeichnis, erfindet keine Antworten) ----------
class DCLogic { constructor(p) { this.props = p; } }
const BOOKS = [['f0', 'Fatāwā', 'Band\u00a01–2', 'فتاوى', 'Alle'], ['f1', 'Fatāwā', 'Band 1', 'فتاوى'], ['f2', 'Fatāwā', 'Band 2', 'فتاوى'], ['ae0', 'Der Anfang und das Ende', 'Band\u00a01–4', 'البداية والنهاية', 'Alle'], ['ae1', 'Der Anfang und das Ende', 'Band 1', 'البداية والنهاية'], ['ae2', 'Der Anfang und das Ende', 'Band 2', 'البداية والنهاية'], ['ae3', 'Der Anfang und das Ende', 'Band 3', 'البداية والنهاية'], ['ae4', 'Der Anfang und das Ende', 'Band 4', 'البداية والنهاية'], ['ad1', 'Das islamische', 'Benehmen', 'الآداب الشرعية'], ['gr1', 'Die', 'Grundlagen', 'أصول دعوة السلف']];
// [passt direkt, aehnliches Thema] je Frage
const TERMS = {
  33: [['gesicht', 'wajh', 'paradies'], ['dua', 'bittgebet', 'bitten']],
  34: [['erhor', 'beantwort'], ['dua', 'bittgebet', 'bete']],
  35: [['witz', 'spass', 'scherz', 'lehrer'], ['dua', 'bittgebet']],
  36: [['ikhlas', 'ichlas', 'aufrichtig', 'absicht', 'niyya', 'riya', 'angeb'], ['gottesdienst']],
  37: [['hoffnung', 'hoffen', 'angst', 'furcht'], []],
  38: [['zuflucht', 'schutz'], ['quran', 'koran']],
  39: [['vertrau', 'gottvertrau', 'tawakkul'], ['ursache', 'mittel', 'arbeit']],
  40: [['ursache', 'wirkung', 'mittel'], ['vertrau', 'gottvertrau', 'tawakkul']],
  41: [['ruqya', 'rukya', 'umhang', 'hals'], ['amulett', 'glucksbring', 'talisman', 'krank', 'heil', 'quran', 'koran']],
  42: [['ruqya', 'rukya'], ['vertrau', 'gottvertrau', 'tawakkul', 'heil']],
  43: [['glucksbring', 'amulett', 'talisman', 'aberglaub'], ['ruqya', 'rukya', 'umhang', 'hals']],
  44: [['nafth', 'naft', 'pust', 'wasser'], ['ruqya', 'rukya', 'krank', 'heil']]
};
const STOP = new Set('jemand welcher welche welches sas kann mich sich dich man wann kommt gibt tag sagt sagte macht passiert darf man ich ist sind war wird werden der die das den dem des ein eine einen einem einer mein meine dein und oder nicht nur bei mit auf auch aus als wie was wer wo warum wieso wenn dass fur von vom zum zur uber unter etwas es er sie wir muss kann soll haben hat habe erlaubt verboten urteil tragen machen anderes beim ins im in am an um zu sich reicht'.split(' '));
const EX = ['Darf ich einen Glücksbringer tragen?', 'Warum wird mein Dua nicht erhört?', 'Reicht Gottvertrauen oder muss ich handeln?'];
const norm = (s) => s.toLowerCase().replace(/nicht-muslim/g, 'nichtmuslim').normalize('NFD').replace(/[\u0300-\u036f\u02be\u02bf'’‘]/g, '').replace(/ß/g, 'ss').replace(/ue/g, 'u').replace(/oe/g, 'o').replace(/ae/g, 'a');
// Gleiche Bedeutung, andere Woerter
const SYN = ['dajjal dadschal daddschal antichrist', 'isa jesus masih messias christus', 'stund jungst qiyama kiyama weltuntergang endzeit untergeht', 'yajuj majuj gog magog yadschudsch madschudsch', 'versuchung fitna prufung', 'gotz schirk shirk', 'romer rom byzan konstantinopel istanbul', 'madina medina', 'mekka makka', 'kabah kaba kaaba', 'kalif khalifah chalifa kalifat', 'holl jahannam dschahannam', 'paradies jannah dschanna', 'besitz geld reichtum vermogen reich', 'sterb stirbt tod tot tote', 'ermord mord', 'krieg schlacht kampf bekampf', 'quran koran', 'spalt sekte', 'tier dabba', 'rauch dukhan', 'prophet gesandt muhammad', 'dari tamim jassasah', 'perser persisch', 'aufersteh wiederaufersteh auferweck', 'abu bakr', 'haud becken', 'waag mizan', 'horn posaun', 'fursprach shafa schafa', 'nuh noah', 'ibrahim abraham', 'zakah zakat', 'sirat bruck', 'hochmut stolz arrogan', 'abrechnung hisab rechenschaft', 'gebet salah', 'bild foto statue malen', 'speise essen nahrung', 'heiss hitze', 'gewand kleid angekleid', 'durst trink trank', 'duft parfum geruch', 'schloss palast', 'heirat verheirat ehe', 'blick sehen sieht', 'frau ehefrau', 'hur huris jungfrau', 'charakt akhlaq achlaq'].map((g) => g.split(' '));
const AR = [['haud', 'الحوض'], ['becken', 'الحوض'], ['kauthar', 'الكوثر'], ['waage', 'الميزان'], ['horn', 'النفخ في الصور'], ['zakah', 'الزكاة'], ['nuh', 'نوح'], ['ibrahims', 'إبراهيم'], ['sirat', 'الصراط'], ['shirk', 'الشرك'], ['gebet', 'الصلاة'], ['abrechnung', 'الحساب'], ['schatten', 'الظل'], ['wiederaufersteh', 'البعث'], ['fursprache', 'الشفاعة'], ['dajjal', 'الدجال'], ['mahdi', 'المهدي'], ['yajuj', 'يأجوج ومأجوج'], ['sayyad', 'ابن صياد'], ['isa', 'عيسى ابن مريم'], ['kabah', 'الكعبة'], ['tier', 'الدابة'], ['rauch', 'الدخان'], ['sonne', 'طلوع الشمس'], ['rom', 'الروم'], ['konstant', 'القسطنطينية'], ['khalif', 'الخلفاء'], ['kalif', 'الخلافة'], ['wissen', 'العلم'], ['madin', 'المدينة'], ['holl', 'النار'], ['paradies', 'الجنة'], ['zeichen', 'علامات الساعة'], ['stund', 'الساعة'], ['jungst', 'يوم القيامة'], ['versuchung', 'الفتن'], ['fitnah', 'الفتن'], ['hadith', 'الحديث'], ['feuer', 'النار']];
const EXAE4 = ['Was essen die Bewohner im Paradies?', 'Werden wir Allah im Paradies sehen?', 'Was ist die höchste Stufe?'];
const AR4 = [['araf', 'الأعراف'], ['firdaus', 'الفردوس'], ['kauthar', 'الكوثر'], ['hur', 'الحور العين'], ['tore', 'أبواب الجنة'], ['fluss', 'أنهار الجنة'], ['baume', 'أشجار الجنة'], ['fruchte', 'ثمار الجنة'], ['speise', 'طعام أهل الجنة'], ['wohlgefallen', 'رضوان الله'], ['blick', 'رؤية الله'], ['stufe', 'درجات الجنة']];
const EXAE3 = ['Wie heiß ist die Hölle?', 'Wer kommt ohne Abrechnung ins Paradies?', 'Was ist der Sirat?'];
const EXAE2 = ['Was ist der Haud?', 'Was ist am schwersten auf der Waage?', 'Wer trinkt vom Haud?'];
const EXAE = ['Wie schütze ich mich vor dem Dajjal?', 'Welche Zeichen kommen vor der Stunde?', 'Wer tötet den Dajjal?'];
const SRC = {"f1": "cover-fatawa-1.jpg", "f2": "cover-fatawa-2.jpg", "ae1": "cover-anfang-1.jpg", "ae2": "cover-anfang-2.jpg", "ae3": "cover-anfang-3.jpg", "ae4": "cover-anfang-4.jpg", "ad1": "cover-benehmen.jpg", "gr1": "cover-grundlagen.jpg"};
const KEEP = new Set(['essen', 'malen']);
const stem = (w) => w.length > 4 && !KEEP.has(w) ? w.replace(/(en|et|er|es|em|e|t|(?<=[rl])n|s)$/, '') : w;
[['ae1', AE1], ['ae2', AE2], ['ae3', AE3], ['ae4', AE4]].forEach(([id, list]) => { DATA[id] = list.map((e, i) => {
  const w = norm(e.t).split(/[^a-z0-9]+/), both = id === 'ae4' && w.some((x) => x.startsWith('paradies')) && w.some((x) => x.startsWith('holl')), hit = both ? ['', 'الجنة والنار'] : (id === 'ae4' ? AR4.concat(AR) : AR).find((a) => w.some((x) => x === a[0] || (a[0].length > 3 && x.startsWith(a[0])) || (a[0] === 'rom' && x.startsWith('rom'))));
  return [i + 1, e.s, e.t, e.k + (e.h ? ', Überschrift' : ''), hit ? hit[1] : e.k === 'Kapitel I' ? 'الفتن' : e.k === 'Vorspann' ? 'مقدمة' : id === 'ae4' ? 'الجنة' : id === 'ae3' ? (e.k === 'Kapitel III' ? 'النار' : e.k === 'Kapitel IV' ? 'الشفاعة' : 'الحساب') : id === 'ae2' ? 'يوم القيامة' : 'أشراط الساعة'];
}); });
// Alle vier Baende zusammen; r[5] merkt sich den Band
DATA.f0 = [1, 2].flatMap((b) => DATA['f' + b].map((r) => [b * 1000 + r[0], r[1], r[2], r[3], r[4], 'f' + b, r[0]]));
DATA.ae0 = [1, 2, 3, 4].flatMap((b) => DATA['ae' + b].map((r) => [b * 1000 + r[0], r[1], r[2], 'Band ' + b + ', ' + r[3], r[4], 'ae' + b]));
const EXAE0 = ['Wer tötet den Dajjal?', 'Was ist der Sirat?', 'Was essen die Bewohner im Paradies?'];
const ADAR = ['الأدب', 'الاستيقاظ', 'الطعام', 'الشراب', 'قضاء الحاجة', 'اللباس', 'الزينة', 'المشي', 'الكلام', 'المزاح', 'السلام', 'بر الوالدين', 'الأخوة', 'صلة الرحم', 'الضيافة', 'الجار', 'النكاح', 'النصيحة', 'النفس', 'الدعاء', 'النوم', 'الجمعة', 'تلاوة القرآن', 'المسجد', 'الرؤيا', 'العلماء', 'المرض', 'الاحتضار', 'الخلاف', 'العطاس', 'التثاؤب', 'غير المسلمين'];
DATA.ad1 = ADAB.map((e, i) => [i + 1, e.s, e.t, e.h ? 'Kapitel ' + e.k : e.k + ', ' + e.c.replace(/^Das Benehmen |^Verhaltensregeln /, '').replace(/^./, (c) => c.toUpperCase()), ADAR[parseInt(e.k, 10) - 1], e.c, undefined, INHALT.ad1[e.k]]);
const EXAD = ['Darf man im Stehen trinken?', 'Was sagt man, wenn jemand niest?', 'Darf ein Mann Gold tragen?'];
const SYNAD = ['dua bittgebet bittgebete', 'aufrichtig ikhlas ichlas', 'toilett klo wc notdurft urin pinkel geschaft', 'laster ghiba gheeba lasterei', 'lug luge gelogen', 'quran koran', 'gruss friedensgruss begruss salam gegrusst', 'gumuah freitag jumuah jumua dschumua', 'wudu gebetswaschung waschung', 'geschwist bruder schwester', 'sadaqa spende spenden', 'nasiha ratschlag', 'dhikr gedenk gedenken', 'schminke makeup schmink', 'saytan shaytan schaitan satan teufel', 'ginn jinn dschinn', 'kuffar nichtmuslim kafir unglaubig christ', 'siwak miswak zahn', 'mahr brautgabe brautgeld morgengabe', 'walima hochzeit', 'menstruation periode', 'moschee masjid', 'grab friedhof', 'beerdigung begrabnis janaza', 'feiertag weihnacht silvester ostern', 'parfum duft', 'adhan gebetsruf', 'nies niest', 'gahn gahnt', 'traum traume getraumt', 'testament wasiya', 'handschlag schuttel', 'kleidung gewand anzieh hose kleid', 'eltern mutter vater', 'ehepartner ehefrau ehemann ehe heirat', 'spass scherz witz', 'nachbar nachbarin', 'gast besuch gaste gasten', 'wali vormund', 'krank krankheit', 'sterb tot tod toten gestorben', 'gebet beten salah nachtgebet', 'gelehrt scheich', 'streit streiten', 'schlaf schlafen schlafengeh', 'dusch ghusl', 'gold goldring', 'weinen weint'].map((g) => g.split(' '));
const GRAR = ['مقدمة', 'منهج السلف', 'اتباع السلف', 'العقيدة', 'الكتاب والسنة', 'التوحيد', 'الشرك', 'الاتباع', 'البدعة', 'طلب العلم', 'التصفية والتربية', 'التزكية', 'الحديث', 'الحزبية', 'خاتمة'];
const GRW = [['hawarig', 'الخوارج'], ['rawafid', 'الروافض'], ['qadariyyah', 'القدرية'], ['murgiah', 'المرجئة'], ['mutazilah', 'المعتزلة'], ['gahmiyyah', 'الجهمية'], ['asairah', 'الأشاعرة'], ['halaf', 'الخلف'], ['sekten', 'الفرق'], ['gruppen', 'الفرق'], ['gefahrte', 'الصحابة'], ['gefahrten', 'الصحابة'], ['kalam', 'علم الكلام'], ['verstand', 'العقل'], ['verstandes', 'العقل'], ['eigenschaften', 'الأسماء والصفات'], ['muslimen', 'غير المسلمين'], ['nichtmuslimen', 'غير المسلمين'], ['blindfolgens', 'التقليد'], ['taqlid', 'التقليد'], ['anbetung', 'العبادة'], ['standhaftigkeit', 'الثبات'], ['aqidah', 'العقيدة'], ['tafsir', 'التفسير'], ['fiqh', 'الفقه'], ['geschichte', 'السيرة والتاريخ'], ['tasfiyah', 'التصفية'], ['tarbyah', 'التربية'], ['ahlaq', 'الأخلاق'], ['daif', 'الحديث الضعيف'], ['schwacher', 'الحديث الضعيف'], ['sunnah', 'السنة'], ['quran', 'القرآن']];
DATA.gr1 = GRUND.map((e, i) => { const w = norm(e.t).split(/[^a-z0-9]+/), hit = !e.h && GRW.find((a) => w.includes(a[0])); return [i + 1, e.s, e.t, e.k + (e.h ? ', Überschrift' : ''), hit ? hit[1] : GRAR[e.n], e.c]; });
const EXGR = ['Was ist Taqlid?', 'Was sind die Kategorien des Tauhid?', 'Wer sind die Khawarij?'];
const SYNGR = ['hawarig khawarij chawaridsch charidschit kharijit khawaridsch', 'rawafid rafida rafidah rafidi schiit schia shia', 'murgiah murjia murji murdschi', 'mutazil', 'gahmiyyah jahmi dschahmi', 'asairah aschari ashari aschair ashair', 'qadariyyah qadari', 'sekte gruppe gruppierung spaltung firqa', 'taqlid blindfolg nachahm', 'bidah bida neuerung erneuer', 'sirk schirk shirk gotzendienst beigesell polytheis', 'tauhid tawhid tawheed monotheis', 'eigenschaft sifat attribut', 'aqidah aqida glaubenslehr', 'salaf vorfahr vorganger', 'manhag manhaj manhadsch methodik', 'gefahrt sahaba sahabi', 'hadit uberlieferung', 'schwach daif', 'erfund erfind maudu mawdu gefalscht', 'wissen ilm', 'tazkiyah tazkiya lauterung', 'tarbyah tarbiya erziehung erzieh', 'tasfiyah tasfiya filterung', 'quran koran', 'verstand vernunft aql', 'philosophi kalam', 'charakter ahlaq akhlaq achlaq benehmen', 'parteilich hizbiy tahazzub hizb partei fanatis', 'nichtmuslim kafir kuffar unglaubig', 'halaf khalaf chalaf', 'anbetung ibada', 'boykott hajr tabdi', 'geluste ahua', 'standhaft istiqama', 'ittiba befolg', 'widerspruch scheinwiderspruch', 'mehrdeutig mutaschabih mutashabih'].map((g) => norm(g).split(' '));
const NEU = { ad1: { syn: SYNAD, ex: EXAD, name: 'Das islamische Benehmen' }, gr1: { syn: SYNGR, ex: EXGR, name: 'Die Grundlagen der Methodik', def: true } };
const TOK = new Map();
// Woerter des Buchtextes, nur einmal zerlegt
const textWorte = (i, toks) => i.worte || (i.worte = [...new Set(toks(i.b.map((x) => (typeof x === 'string' ? x : x.i || (x.n || x.s || []).join(' '))).join(' ') + ' ' + (i.w || '')))]);

class Component extends DCLogic {
  constructor(props) { super(props); this.state = { q: '', book: 'f1', done: false, open: null }; }
  renderVals() {
    const { q, book, done, open } = this.state, ad = NEU[book], alle = book === 'ae0' || book === 'f0', kurz = ad || alle, ae = ad || book.startsWith('ae');
    // Woerter eines Titels merken, damit die Suche beim Tippen schnell bleibt
    const toks = (s) => { let t = TOK.get(s); if (!t) { t = zerlegen(s); if (TOK.size > 6000) TOK.clear(); TOK.set(s, t); } return t; };
    const zerlegen = (s) => norm(s).split(/[^a-z0-9\u0621-\u064a]+/).filter(Boolean);
    const voll = toks(q).filter((w) => w.length > 1), oder = voll.filter((w) => !STOP.has(w));
    // steht nur ein sonst unwichtiges Wort da (z. B. "erlaubt"), wird danach gesucht
    const all0 = oder.length ? oder : voll.filter((w) => /^(tag|tragen|urteil|erlaubt|verboten|machen|passiert)$/.test(w)), rest = all0.filter((w) => w !== 'allah');
    const w0 = rest.length ? rest : all0;
    // "Was ist ...?" fuehrt zuerst zur Definition
    const w1 = w0.filter((w) => !/^(bedeut|heiss|defini)/.test(w)), isDef = !!(ad && ad.def && w1.length && (w1.length < w0.length || /^\s*was (ist|sind) (ein |eine |der |die |das )?\S+\s*\??\s*$/i.test(q)));
    // Schluesselwoerter (z. B. "Allah Hand"): dann zaehlt jedes Wort, auch Allah
    const stich = !isDef && all0.length > 1 && all0.length < 5 && all0.length === voll.length && !q.includes('?');
    const words = isDef ? w1 : stich ? all0 : w0, wert = (w) => (stich && w === 'allah' ? 0.6 : 1), ganz = words.reduce((x, w) => x + wert(w), 0);
    const geschrieben = (w) => q.split(/\s+/).find((x) => norm(x).replace(/[^a-z0-9]/g, '') === w) || w;
    const ohne = (f) => (f.length ? 'ohne „' + f.map(geschrieben).join('“ und „') + '“' : '');
    // je Suchwort: alle Wortanfaenge, die dasselbe meinen
    const sets = words.map((w) => { const b = stem(w), out = [b]; if (ae) (ad ? ad.syn : SYN).forEach((g) => { if (g.some((m) => b.startsWith(m) || w.startsWith(m) || (w.length > 3 && m.startsWith(w)))) out.push(...g); }); return out; });
    const inWord = (x, set, w) => (w === 'allah' && /^herrn?$/.test(x)) || !(x.startsWith('verstandn') && w === 'verstand') && !(/^hande?$/.test(w) && /hand(el|l)|vorhand/.test(x)) && (set.some((m) => x.startsWith(m) && (m.length > 3 || x.length < m.length + 4)) || (w.length > 3 && !KEEP.has(w) && x.includes(w)));
    const hitWord = (t) => toks(t).some((x) => ae ? sets.some((s, i) => inWord(x, s, words[i])) : words.some((w) => inWord(x, [w], w)));
    const score = (list) => list.filter((t) => words.some((w) => w.startsWith(t) || (w.length > 2 && t.startsWith(w)))).length;
    const info = BOOKS.find((b) => b[0] === book);
    const card = (r) => ({ n: r[0], p: r[1], t: r[2], a: r[4], lab: ae ? r[3] : (alle ? 'Band ' + r[5].slice(1) + ', ' : '') + 'Frage ' + (r[6] || r[0]), src: SRC[alle ? r[5] : book], inhalt: r[7], buch: alle ? r[5] : book,
      where: ad ? ad.name + ', ' + r[3] : alle && ae ? info[1] + ', ' + r[3] : ae ? info[1] + ', ' + info[2] + ', ' + r[3] : info[1] + ' Band ' + ((alle && r[5]) || book).slice(1) + ', Frage ' + (r[6] || r[0]), fs: r[2].length > 130 ? '19px' : r[2].length > 60 ? '22px' : '27px',
      open: () => this.setState({ open: r[0] }),
      parts: r[2].split(' ').map((t) => { const h = words.length && hitWord(t); return { t, fw: h ? 600 : 400, col: h ? '#94651f' : '#1c1812' }; }) });
    const direct = [], near = []; let best = 0; // best = wie viele Suchwoerter der beste Eintrag trifft
    if (ae) {
      const frage = new Set(toks(q).filter((w) => w.length > 3)); // gleiche Woerter wie in der Frage zaehlen beim Sortieren mit
      const list = DATA[book].map((r) => { const tk = toks(r[2]).concat(toks(r[4])), wort = new Set(tk.filter((x) => frage.has(x))).size; const own = words.filter((w, i) => tk.some((x) => x.startsWith(stem(w)))).length;
        const has = (tt, i) => tt.some((x) => inWord(x, sets[i], words[i])), ct = ad ? toks(r[5]) : [], it = r[7] ? textWorte(r[7], toks) : [];
        const n = words.reduce((sum, w, i) => sum + (has(tk, i) ? wert(w) : it.length && has(it, i) ? 0.7 : has(ct, i) ? 0.4 : 0), 0), fehlt = words.filter((w, i) => !has(tk, i) && !has(ct, i) && !has(it, i)), text = words.some((w, i) => !has(tk, i) && has(it, i));
        return { r, n: n && isDef && tk.some((x) => /^(definition|bedeutet$|bedeutung)/.test(x)) ? n + 1 : n, own, fehlt, text, wort: wort + (!stich && all0.includes('allah') && tk.some((x) => x.startsWith('allah')) ? 1 : 0) }; });
      const max = best = Math.max(0, ...list.map((x) => x.n));
      if (max) list.forEach((x) => { if (x.n) (x.n === max ? direct : near).push([x.n * 10 + x.own * 3 + x.wort - x.r[2].length / 100, { ...card(x.r), guete: x.n, ohne: stich ? ohne(x.fehlt) : '', text: x.text, why: x.r[3] + (x.text ? ', steht im Text' : stich ? (x.fehlt.length ? ', ' + ohne(x.fehlt) : '') : x.n === max ? '' : ', ähnliches Thema') }]); });
    } else DATA[book].forEach((r) => {
      const [a, b] = ((r[5] || book) === 'f1' && TERMS[r[6] || r[0]]) || [[], []], inTitle = r[2].split(' ').filter(hitWord).length + (hitWord(r[4]) ? 1 : 0);
      const s = inTitle * 3 + score(a) * 2 + score(b), wt = toks(r[2]).concat(toks(r[4]));
      const gleich = (w) => SYNAD.filter((g) => g.some((m) => w.startsWith(m) || (w.length > 3 && m.startsWith(w)))).flat();
      const da = words.filter((w) => wt.some((x) => x.startsWith(w) || (w.length > 3 && x.includes(w)) || gleich(w).some((m) => x.startsWith(m))) || a.some((t) => w.startsWith(t) || (w.length > 2 && t.startsWith(w)))), guete = da.reduce((x, w) => x + wert(w), 0), fehlt = ohne(words.filter((w) => !da.includes(w))), c = card(r);
      best = Math.max(best, guete);
      if (inTitle || score(a)) direct.push([s, { ...c, guete, ohne: stich ? fehlt : '', why: c.lab + (stich && fehlt ? ', ' + fehlt : '') }]); else if (score(b)) near.push([s, { ...c, guete: guete || 0.5, ohne: '', why: c.lab + ', ähnliches Thema' }]);
    });
    if (stich && !ae) for (let i = direct.length - 1; i >= 0; i--) if (direct[i][1].guete < best) near.unshift(direct.splice(i, 1)[0]);
    const row = open && DATA[book].find((r) => r[0] === open);
    const sorted = (l) => l.sort((x, y) => y[0] - x[0]).map((x) => x[1]);
    const total = direct.length + (kurz ? Math.min(8, near.length) : near.length), typed = q.trim().length > 0, none = !total, D = sorted(direct), N = kurz ? sorted(near).slice(0, 8) : sorted(near);
    const fam = book.slice(0, book.length - 1), ex = ad ? ad.ex : book === 'ae0' ? EXAE0 : book === 'ae4' ? EXAE4 : book === 'ae3' ? EXAE3 : book === 'ae2' ? EXAE2 : ae ? EXAE : EX;
    return {
      q, hasQ: q.length > 0, title: info[1], title2: info[2], arab: info[3], fs: ad ? '30px' : book === 'ae0' ? '25px' : book === 'f0' ? '30px' : ae ? '27px' : '36px', fa: ae ? '27px' : '36px',
      karte: (r) => card(r), best, stich, alleDa: best >= ganz - 0.01 || D.some((c) => c.text && !c.ohne), direct: D, near: N, hasDirect: done && D.length > 0, hasNear: done && N.length > 0, none, found: !none,
      live: typed && !done, tips: D.concat(N).slice(0, ae ? 4 : 5), allText: total === 1 ? '1 Treffer anzeigen' : 'Alle ' + total + ' Treffer anzeigen',
      idle: !typed || (done && none), idleText: !DATA[book].length ? 'Hier fehlt noch das Inhaltsverzeichnis.' : typed ? 'Dazu habe ich nichts gefunden.' : 'Was möchtest du wissen?',
      all: () => this.setState({ done: true }), key: (e) => { if (e.key === 'Enter') this.setState({ done: true }); },
      noneText: !DATA[book].length ? 'Hier fehlt noch das Inhaltsverzeichnis.' : 'Dazu steht nichts im Inhaltsverzeichnis.',
      examples: DATA[book].length ? ex.map((t) => ({ t, pick: () => this.setState({ q: t, done: true }) })) : [],
      sheet: !!row, cur: row ? card(row) : {},
      books: BOOKS.filter((b) => !ad && b[0].slice(0, -1) === fam).map((b) => { const on = b[0] === book; return { id: b[0], short: b[4] || b[2], on, bg: on ? 'linear-gradient(160deg, #40331f, #1c1812 70%)' : 'rgba(255,255,255,0.85)', glow: on ? '0 6px 18px rgba(150,108,48,0.34)' : '0 2px 8px rgba(150,108,48,0.08)', fg: on ? '#ffffff' : '#1c1812', line: on ? '#1c1812' : '#e6dccb', pick: () => this.setState({ book: b[0], open: null }) }; }),
      type: (e) => this.setState({ q: e.target.value, done: false }),
      clear: () => this.setState({ q: '', done: false }),
      close: () => this.setState({ open: null })
    };
  }
}

// Thema jedes Bandes, so wie es auf dem Cover steht
const AQ = 'ʿAqīdah der sunnitischen Glaubensgemeinschaft';
const THEMA = { f0: AQ, f1: AQ, f2: AQ, ae1: 'Die Ereignisse bis zum Tag der Auferstehung', ae2: 'Tag der Auferstehung bis zum Aufstellen der Waage', ae3: 'Abrechnung bis zur Fürsprache des Propheten (sas)', ae4: 'Die Bewohner des Paradieses' };

// ---------- Suche in allen Buechern ----------
// Jedes Buch sucht mit seinen eigenen Regeln, danach zaehlt nur der beste Treffer-Grad.
const ALLE = [['f0', 'Fatāwā'], ['ae0', 'Der Anfang und das Ende'], ['ad1', 'Das islamische Benehmen'], ['gr1', 'Die Grundlagen der Methodik']];
const sucher = new Component({});
function sucheAlle(q) {
  const erg = ALLE.filter(([id]) => DATA[id].length).map(([id, titel]) => { sucher.state = { q, book: id, done: true, open: null }; const v = sucher.renderVals(); return { id, titel, v }; });
  const best = Math.max(0, ...erg.map((e) => e.v.best));
  const stich = erg[0].v.stich, alleDa = erg.some((e) => e.v.alleDa);
  if (!best) return { gruppen: [], nah: [], zahl: 0, stich, alleDa };
  const alles = erg.map((e) => ({ id: e.id, titel: e.titel, karten: e.v.direct.concat(e.v.near) }));
  const gruppen = alles.map((g) => ({ ...g, karten: g.karten.filter((k) => k.guete === best) })).filter((g) => g.karten.length);
  const nah = alles.flatMap((g) => g.karten.filter((k) => k.guete < best && k.guete >= (stich ? 0.6 : 1))).sort((a, b) => b.guete - a.guete).slice(0, stich ? 12 : 6);
  return { gruppen, nah, stich, alleDa, zahl: gruppen.reduce((n, g) => n + g.karten.length, 0) + nah.length };
}

// ---------- Inhaltsverzeichnis zum Stoebern ----------
const gross = (t) => t.replace(/^Das Benehmen |^Verhaltensregeln /, '').replace(/^./, (c) => c.toUpperCase());
// Kapitel, bei denen im Buch keine Seitenzahl steht
const OHNE_SEITE = { ae4: { 'Kapitel I': 'Die Menschen von al-A\u2019raf und andere', 'Kapitel II': 'Das Paradies', 'Kapitel III': 'Die Bewohner des Paradieses' } };
// Ergebnis: [{ nr, titel, s, kopf, zeilen: [{ nr, r, fett }] }], jede Zeile aus DATA kommt genau einmal vor
function kapitel(id, reihen = DATA[id]) {
  const liste = { ae1: AE1, ae2: AE2, ae3: AE3, ae4: AE4, ad1: ADAB, gr1: GRUND }[id], aus = [];
  if (!liste) return reihen.length ? [{ nr: '', titel: 'Frage ' + (reihen[0][6] || reihen[0][0]) + ' bis ' + (reihen[reihen.length - 1][6] || reihen[reihen.length - 1][0]), s: reihen[0][1], zeilen: reihen.map((r) => ({ nr: String(r[6] || r[0]), r })) }] : [];
  let letztes = null;
  liste.forEach((e, i) => {
    const r = reihen[i], schl = id === 'ad1' ? e.k.split('.')[0] : id === 'gr1' ? e.n : e.k;
    if (schl !== letztes) {
      letztes = schl;
      const roem = /^Kapitel ([IV]+)$/.exec(e.k), ohne = (OHNE_SEITE[id] || {})[e.k];
      const k = { nr: id === 'ad1' ? schl : id === 'gr1' ? (e.h ? String(e.n) : '') : roem ? roem[1] : '', zeilen: [], s: e.s };
      k.titel = e.h ? (id === 'ad1' ? gross(e.t) : e.t) : ohne || (e.k === 'Vorspann' ? 'Vorwort und Autor' : e.k);
      aus.push(k);
      if (e.h) { k.kopf = r; if (r[7] && (liste[i + 1] || {}).k && String(liste[i + 1].k).split('.')[0] === schl) k.zeilen.push({ nr: '', r, titel: 'Einleitung' }); return; }
    }
    const nr = id === 'ad1' ? e.k : id === 'gr1' ? (/^Kapitel \d+, ([^:]+)/.exec(e.k) || ['', ''])[1].replace(/[()]/g, '') : '';
    aus[aus.length - 1].zeilen.push({ nr, r, fett: !!e.h });
  });
  return aus;
}

// ---------- Anzeige ----------
const LISTE = [
  { reihe: ['f1', 'f2'], alle: 'f0', knopf: 'Beide Bände durchsuchen', titel: 'Fatāwā', ar: 'فتاوى', wer: 'Scheich Uthaymīn, 2 Bände', klein: { f1: 'Frage 33–44' } },
  { reihe: ['ae1', 'ae2', 'ae3', 'ae4'], alle: 'ae0', knopf: 'Alle 4 Bände durchsuchen', titel: 'Der Anfang und das Ende', ar: 'البداية والنهاية', wer: 'Ibn Kathir, 4 Bände', klein: THEMA },
  { id: 'ad1', titel: 'Das islamische Benehmen', ar: 'الآداب الشرعية', wer: 'Waheed Bali' },
  { id: 'gr1', titel: 'Die Grundlagen der Methodik', ar: 'أصول دعوة السلف', wer: 'Issam Benhamed' }
];
const $ = (id) => document.getElementById(id);
const el = (tag, props, ...kinder) => {
  const n = document.createElement(tag);
  Object.entries(props || {}).forEach(([k, v]) => { if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else if (v !== undefined) n.setAttribute(k, v); });
  n.append(...kinder.filter((x) => x !== null && x !== undefined));
  return n;
};
const ar = (t, tag) => el(tag || 'span', { class: 'ar', lang: 'ar', dir: 'rtl' }, t);
const cover = (id, alt) => el('img', { class: 'cover', src: SRC[id], alt: alt || '', width: 78, height: 104, decoding: 'async' });

LISTE.forEach((b) => {
  const zahl = (b.reihe || [b.id]).reduce((n, id) => n + DATA[id].length, 0);
  const info = zahl ? b.wer + ', ' + zahl + ' Einträge' : 'Inhaltsverzeichnis fehlt noch';
  $('liste').append(b.reihe
    ? el('div', { class: 'karte reihe' }, el('a', { class: 'kopfzeile', href: '#' + b.alle }, el('span', { class: 'oben' }, el('b', {}, b.titel), ar(b.ar)), el('span', { class: 'klein' }, info), el('span', { class: 'zusammen' }, b.knopf)),
      el('div', { class: 'baende ' + (b.reihe.length > 2 ? 'vier' : 'zwei') }, ...b.reihe.map((id, i) => el('a', { href: '#' + id, 'aria-label': b.titel + ', Band ' + (i + 1) }, cover(id), el('span', {}, el('b', {}, 'Band ' + (i + 1)), el('small', {}, (DATA[id].length ? b.klein[id] || DATA[id].length + ' Einträge' : 'Folgt noch').replace(/Auferstehung/g, 'Auf\u00aderstehung')))))))
    : el('a', { class: 'karte buch', href: '#' + b.id }, cover(b.id), el('div', {}, ar(b.ar, 'div'), el('b', {}, b.titel), el('span', { class: 'klein' }, info))));
});

const app = new Component({});
const feld = $('suche');
app.setState = (neu) => { Object.assign(app.state, neu); if (neu.done && document.activeElement === feld) feld.blur(); zeigen(); };

const zeichen = (d) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); Object.entries({ width: 18, height: 18, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }).forEach(([k, v]) => s.setAttribute(k, v)); p.setAttribute('d', d); s.append(p); return s; };

// Stelle teilen: Buch, Titel und Seite als Text
const teilText = (c) => '„' + c.t.replace(/„/g, '‚').replace(/“/g, '‘') + '“\n' + c.where + '\nSeite ' + c.p + (c.inhalt ? alsText(c.inhalt) : '');
async function teilen(c, knopf) {
  const text = teilText(c), melden = (t) => { const s = knopf.querySelector('span'); s.textContent = t; setTimeout(() => { s.textContent = ''; }, 1800); };
  if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); melden('Kopiert'); } catch (e) { melden('Geht hier nicht'); }
}

// Verlage: Name und Seite, auf der man das Buch bekommt
const RAUDA = ['Rauda Verlag', 'https://www.basari.de/Der-Anfang-und-das-Ende-4-Baendig'], DARUL = ['Darulkitab Verlagshaus', 'https://darulkitab.de/'];
const VERLAG = { f0: DARUL, f1: DARUL, f2: DARUL, ae0: RAUDA, ae1: RAUDA, ae2: RAUDA, ae3: RAUDA, ae4: RAUDA, ad1: ['Lebe mit der Sunnah', 'https://lebemitdersunnah.de/products/al-adab-ash-shariah-das-islamische-benehmen'], gr1: ['Al-Estiqamah Publikationen', 'https://wissen-und-mehr.net/products/buch-die-grundlagen-der-methodik-unserer-rechtschaffenen-vorfahren'] };
const verlag = (id, wort) => el('p', { class: 'verlag' }, wort + ' ', el('a', { href: VERLAG[id][1], target: '_blank', rel: 'noopener' }, VERLAG[id][0]));
// Text zur Stelle: Wortlaut des Buches, Hadith auf Arabisch, Quelle zum Nachschlagen
const mitAr = (t) => t.split(/(ﷺ|رضي الله عن(?:هما|هم|ها|ه)|سبحانه وتعالى|عليه السلام|رحمه الله)/).map((x, i) => (i % 2 ? ar(x) : x));
const liste = (art, l) => el(art, {}, ...l.map((x) => el('li', {}, ...mitAr(x))));
const baustein = (x) => typeof x === 'string' ? el('p', { class: 'satz' }, ...mitAr(x)) : x.a ? ar(x.a, 'p') : x.i ? el('p', { class: 'satz umschrift' }, x.i) : x.n ? liste('ol', x.n) : x.s ? liste('ul', x.s) : x.z ? el('hr') :
  el('div', { class: 'quelle' }, x.l ? el('a', { href: x.l, target: '_blank', rel: 'noopener' }, el('b', {}, x.q), zeichen('M6 4h6v6M12 4 4.5 11.5')) : el('span', {}, x.q), x.h ? el('p', { class: 'marke' }, x.h) : null);
const buchtext = (i) => el('div', { class: 'kurz' }, ...i.b.map(baustein));
// Zum Teilen: kurze Stellen ganz, lange nur mit Link zur App
const alsText = (i) => { const t = i.b.map((x) => (typeof x === 'string' ? x : x.a || x.i || (x.n ? x.n.map((y, k) => k + 1 + ') ' + y).join('\n') : x.s ? x.s.map((y) => '- ' + y).join('\n') : x.q ? x.q + (x.l ? ', ' + x.l.replace('https://', '') : '') : ''))).filter(Boolean).join('\n\n'); return '\n\n' + (t.length > 1500 ? 'Der ganze Text: ' + location.origin + location.pathname + '#ad1' : t); };

// Blatt mit dem Finger nach unten wegziehen
function ziehbar(bogen, schleier) {
  let x0 = 0, y0 = 0, t0 = 0, weit = 0, oben = false, an = null; // an: null = noch offen, true = ziehen, false = normal scrollen
  bogen.addEventListener('touchstart', (e) => { const p = e.touches[0]; an = e.touches.length > 1 ? false : null; x0 = p.clientX; y0 = p.clientY; t0 = e.timeStamp; weit = 0; oben = !!e.target.closest('.kopfleiste'); }, { passive: true });
  bogen.addEventListener('touchmove', (e) => {
    if (an === false) return;
    const p = e.touches[0], dy = p.clientY - y0, dx = Math.abs(p.clientX - x0);
    if (an === null) { if (Math.abs(dy) < 4 && dx < 4) return; an = e.cancelable && (oben || bogen.scrollTop <= 0) && dy > dx; if (!an) return; bogen.style.transition = schleier.style.transition = 'none'; }
    if (e.cancelable) e.preventDefault();
    weit = Math.max(0, dy); bogen.style.transform = 'translateY(' + weit + 'px)'; schleier.style.opacity = String(Math.max(0.2, 1 - weit / bogen.offsetHeight));
  }, { passive: false });
  const los = (e) => {
    if (an !== true) return;
    an = false; bogen.style.transition = schleier.style.transition = '';
    if (e.type === 'touchend' && (weit > 120 || (weit > 35 && weit / (e.timeStamp - t0) > 0.5))) history.back();
    else bogen.style.transform = schleier.style.opacity = '';
  };
  bogen.addEventListener('touchend', los); bogen.addEventListener('touchcancel', los);
}

// Blatt von unten mit der Seitenzahl
let blatt = null, letzter = null;
function blattAuf(c) {
  letzter = document.activeElement; if (letzter && letzter.blur) letzter.blur();
  blatt = c; history.pushState({ blatt: 1 }, '');
  const bogen = el('div', { class: 'bogen' + (c.inhalt ? ' voll' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Gefundene Stelle', tabindex: '-1' },
    el('div', { class: 'kopfleiste' }, el('span', { class: 'griff', 'aria-hidden': 'true' }),
      el('button', { class: 'rund schliessen', 'aria-label': 'Zurück', onclick: () => history.back() }, zeichen('M10 3 5 8l5 5')), ar(c.a, 'div'),
      el('button', { class: 'rund teilen', 'aria-label': 'Teilen', onclick: (e) => teilen(c, e.currentTarget) }, zeichen('M8 10.5V1.8M4.8 4.6 8 1.5l3.2 3.1M3.5 7.5H2.6v7h10.8v-7h-.9'), el('span', { role: 'status' }))),
    el('h2', { style: 'font-size:' + c.fs }, c.t),
    el('div', { class: 'gross' }, el('img', { class: 'cover', src: c.src, alt: '' }), el('div', { class: 'wo' }, el('b', {}, c.where.split(', ')[0]), c.where.split(', ').slice(1).join(', ')), el('div', { class: 'zahl' }, 'Seite', el('b', {}, String(c.p)))),
    c.inhalt ? buchtext(c.inhalt) : null, verlag(c.buch, c.inhalt ? 'Text aus dem Buch, Verlag:' : 'Verlag:'));
  const schleier = el('div', { class: 'schleier', onclick: () => history.back() });
  ziehbar(bogen, schleier);
  $('platz').replaceChildren(el('div', { class: 'decke' }, schleier, bogen));
  document.body.classList.add('zu'); $('buch').inert = $('start').inert = true;
  bogen.focus({ preventScroll: true });
}
function blattZu() {
  blatt = null; const alt = $('platz').firstChild; if (alt) { alt.classList.add('weg'); alt.childNodes.forEach((n) => { n.style.transform = n.style.opacity = ''; }); setTimeout(() => alt.remove(), 280); } document.body.classList.remove('zu'); $('buch').inert = $('start').inert = false;
  const l = letzter; letzter = null; if (l && l.tagName !== 'INPUT' && l.isConnected) l.focus({ preventScroll: true });
}

const teile = (h) => { const s = el('span', { class: 't' }); h.parts.forEach((p) => s.append(p.fw > 400 ? el('mark', {}, p.t) : p.t, ' ')); return s; };
// kleines Cover, nur bei der Suche in allen Buechern
const mini = (h) => el('img', { class: 'mini', src: h.src, alt: '', width: 30, height: 40, decoding: 'async' });
const tipp = (h, wo, bild) => { const t = teile(h); t.append(el('small', {}, wo || h.why)); return el('button', { class: 'tipp' + (bild ? ' mit' : ''), onclick: () => blattAuf(h) }, bild ? mini(h) : null, t, el('span', { class: 's' }, 'S. ', el('b', {}, String(h.p)))); };
const treffer = (h, wo, bild) => el('button', { class: 'karte treffer' + (bild ? ' mit' : ''), onclick: () => blattAuf(h) }, bild ? mini(h) : null,
  el('span', { class: 'links' }, el('span', { class: 'lab' }, (wo || h.lab) + (h.text ? ', steht im Text' : '') + (h.ohne ? ', ' + h.ohne : '')), teile(h), ar(h.a)),
  el('span', { class: 'blatt' }, 'Seite', el('b', {}, String(h.p))));

const hinweis = () => el('p', { class: 'hinweis' }, 'Kein Eintrag hat alle deine Wörter zusammen. Das passt am ehesten:');
// Inhaltsverzeichnis: Kapitel zum Aufklappen
const offen = new Set();
function verzeichnis(id) {
  const teile0 = /0$/.test(id) ? BOOKS.filter((b) => b[0] !== id && b[0].slice(0, -1) === id.slice(0, -1)).map((b) => [b[0], DATA[id].filter((r) => r[5] === b[0]), b[2]]) : [[id, DATA[id]]];
  const kopf = el('div', { class: 'vkopf' }, el('h2', {}, 'Inhaltsverzeichnis')), box = [kopf], alle = [];
  teile0.forEach(([band, reihen, name]) => {
    if (name) box.push(el('h3', {}, name, el('small', {}, THEMA[band] && id !== 'f0' ? THEMA[band] : '')));
    if (!reihen.length) { box.push(el('p', { class: 'probier' }, 'Folgt noch.')); return; }
    const karte = el('div', { class: 'karte verz' });
    kapitel(band, reihen).forEach((k, i) => {
      const schl = band + '-' + i, zeile = (z) => el('button', { class: 'ez' + (z.fett ? ' fett' : ''), onclick: () => blattAuf(app.renderVals().karte(z.r)) }, z.nr || z.titel ? el('span', { class: 'nr' }, z.nr) : null, el('span', { class: 't' }, z.titel || z.r[2]), el('b', {}, String(z.r[1])));
      const eins = !k.zeilen.length ? k.kopf : !k.kopf && k.zeilen.length === 1 ? k.zeilen[0].r : null;
      if (eins) { karte.append(el('div', { class: 'kapitel' }, el('button', { class: 'kap direkt', onclick: () => blattAuf(app.renderVals().karte(eins)) }, el('span', { class: 'nr' }, k.nr), el('span', { class: 't' }, k.titel), el('span', { class: 'ab' }, 'S. ' + k.s)))); return; }
      const innen = el('div', { class: 'innen' }), falte = el('div', { class: 'falte' }, innen);
      const knopf = el('button', { class: 'kap', 'aria-expanded': 'false', onclick: () => setzen(!offen.has(schl)) }, el('span', { class: 'nr' }, k.nr), el('span', { class: 't' }, k.titel), el('span', { class: 'ab' }, (OHNE_SEITE[band] || {})['Kapitel ' + k.nr] ? '' : 'S. ' + k.s), zeichen('m4 6 4 4 4-4'));
      const setzen = (auf, sofort) => {
        if (auf && !innen.childElementCount) innen.append(...k.zeilen.map(zeile));
        if (auf && !sofort) falte.offsetHeight;
        offen[auf ? 'add' : 'delete'](schl); knopf.setAttribute('aria-expanded', String(auf)); falte.classList.toggle('auf', auf); falte.inert = !auf; stand();
      };
      falte.inert = true; alle.push({ schl, setzen }); karte.append(el('div', { class: 'kapitel' }, knopf, falte));
    });
    box.push(karte);
  });
  const ganz = el('button', { onclick: () => { const zu = alle.every((a) => offen.has(a.schl)); alle.forEach((a) => a.setzen(!zu)); } }, 'Alle öffnen');
  const stand = () => { ganz.textContent = alle.every((a) => offen.has(a.schl)) ? 'Alle schließen' : 'Alle öffnen'; };
  if (alle.length > 1) kopf.append(ganz);
  if (alle.length === 1) offen.add(alle[0].schl);
  alle.forEach((a) => { if (offen.has(a.schl)) a.setzen(true, true); });
  return alle.length ? box : [];
}
function zeigen() {
  const v = app.renderVals();
  $('titel').style.fontSize = v.fs; $('titel').replaceChildren(v.title + ' ', el('i', {}, v.title2));
  $('titelar').style.fontSize = v.fa; $('titelar').textContent = v.arab;
  $('thema').textContent = THEMA[app.state.book] || ''; $('thema').hidden = !THEMA[app.state.book];
  $('chips').hidden = !v.books.length; $('chips').classList.toggle('viele', v.books.length > 3);
  $('chips').replaceChildren(...v.books.map((b) => el('button', { 'aria-pressed': String(b.on), onclick: () => { history.replaceState(history.state, '', '#' + b.id); wohin(); } }, b.short)));
  if (feld.value !== v.q) feld.value = v.q;
  $('leeren').hidden = !v.hasQ;
  $('suchzone').classList.toggle('fest', v.hasDirect || v.hasNear);
  $('tipps').hidden = !v.live;
  $('tipps').replaceChildren(...(v.live ? [...v.tips.map((h) => tipp(h)), v.none ? el('p', { class: 'keins', role: 'status' }, v.noneText) : el('button', { class: 'alle', onclick: v.all }, v.allText)] : []));
  const inhalt = [];
  const teilweise = v.stich && !v.alleDa;
  if (v.hasDirect && teilweise) inhalt.push(hinweis());
  if (v.hasDirect) inhalt.push(el('h2', {}, teilweise ? 'Passt zum Teil' : 'Passt direkt'), ...v.direct.map((h) => treffer(h)));
  if (v.hasNear) inhalt.push(el('h2', {}, v.stich && v.alleDa ? 'Nur ein Teil der Wörter' : 'Ähnliches Thema'), ...v.near.map((h) => treffer(h)));
  if (v.idle) { inhalt.push(el('p', { class: 'ruhe' }, v.idleText)); if (v.examples.length) inhalt.push(el('div', { class: 'beispiele' }, ...v.examples.map((e) => el('button', { class: 'bsp', onclick: e.pick }, e.t)))); if (!v.hasQ) inhalt.push(...verzeichnis(app.state.book), verlag(app.state.book, 'Verlag:')); }
  $('inhalt').replaceChildren(...inhalt);
}

// Startseite: Suche in allen Buechern
const feld0 = $('suche0'), start = { q: '', done: false };
function zeigenStart() {
  const an = start.q.trim().length > 0, e = an ? sucheAlle(start.q) : null, live = an && !start.done;
  if (feld0.value !== start.q) feld0.value = start.q;
  $('leeren0').hidden = !start.q.length;
  $('suchzone0').classList.toggle('fest', an && start.done);
  $('tipps0').hidden = !live;
  if (live) {
    // aus jedem Buch der Reihe nach der beste Treffer
    const tipps = []; for (let i = 0; tipps.length < 5 && e.gruppen.some((g) => g.karten[i]); i++) e.gruppen.forEach((g) => { if (g.karten[i] && tipps.length < 5) tipps.push(g.karten[i]); });
    $('tipps0').replaceChildren(...tipps.map((h) => tipp(h, h.where.split(', ').slice(0, 2).join(', '), true)), e.zahl ? el('button', { class: 'alle', onclick: () => suchen0() }, e.zahl === 1 ? '1 Treffer anzeigen' : 'Alle ' + e.zahl + ' Treffer anzeigen') : el('p', { class: 'keins', role: 'status' }, 'Dazu steht nichts in deinen Büchern.'));
  }
  $('liste').hidden = an && start.done; $('treffer0').hidden = !(an && start.done);
  if (!(an && start.done)) { $('treffer0').replaceChildren(); return; }
  const inhalt = [el('div', { class: 'stand' }, el('span', { role: 'status' }, !e.zahl ? 'Nichts gefunden' : e.zahl === 1 ? '1 Treffer' : e.zahl + ' Treffer'), el('button', { onclick: leeren0 }, 'Alle Bücher zeigen'))];
  if (!e.zahl) inhalt.push(el('p', { class: 'ruhe' }, 'Dazu steht nichts in deinen Büchern.'));
  if (e.zahl && e.stich && !e.alleDa) inhalt.push(hinweis());
  e.gruppen.forEach((g) => {
    const mehr = g.karten.length > 5;
    inhalt.push(el('h2', { class: 'gruppe' }, mini(g.karten[0]), el('span', {}, g.titel), el('small', {}, String(g.karten.length))), ...g.karten.slice(0, mehr ? 4 : 5).map((h) => treffer(h)));
    if (mehr) inhalt.push(el('button', { class: 'bsp mehr', onclick: () => { mitnehmen = { q: start.q, done: true }; location.hash = g.id; } }, 'Alle ' + g.karten.length + ' in diesem Buch'));
  });
  if (e.nah.length) inhalt.push(el('h2', { class: 'gruppe' }, e.stich && e.alleDa ? 'Nur ein Teil der Wörter' : 'Ähnliches Thema'), ...e.nah.map((h) => treffer(h, h.where, true)));
  $('treffer0').replaceChildren(...inhalt);
}
let mitnehmen = null; // Suche, die ins Buch mitgenommen wird
function suchen0() { start.done = true; feld0.blur(); zeigenStart(); window.scrollTo(0, 0); }
function leeren0() { start.q = ''; start.done = false; zeigenStart(); window.scrollTo(0, 0); }
feld0.addEventListener('input', () => { start.q = feld0.value; start.done = false; zeigenStart(); });
feld0.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && start.q.trim()) suchen0(); });
$('leeren0').addEventListener('click', () => { leeren0(); feld0.focus(); });

// Welche Seite: #ae1 = Buch, sonst die Buecherliste
let startOben = 0, gestartet = false;
function wohin() {
  const id = location.hash.slice(1), da = !!DATA[id], warListe = !$('start').hidden;
  if (blatt) { blattZu(); if (warListe !== da) return; }
  if (da && app.state.book === id && !warListe) return;
  if (warListe && da && gestartet) { startOben = window.scrollY; history.replaceState({ liste: 1 }, ''); }
  gestartet = true;
  $('start').hidden = da; $('buch').hidden = !da;
  if (da) { Object.assign(app.state, { book: id, open: null }); if (warListe) Object.assign(app.state, mitnehmen || { q: '', done: false }); mitnehmen = null; zeigen(); window.scrollTo(0, 0); }
  else window.scrollTo(0, startOben);
  const b = BOOKS.find((x) => x[0] === id);
  document.title = da ? b[1] + ' ' + b[2] : 'Bücher';
}
history.scrollRestoration = 'manual';
// Antipp-Effekt fuer Finger und Maus; beim Scrollen erscheint er nicht
{
  let ziel = null, uhr = 0;
  const los = () => { clearTimeout(uhr); const z = ziel; ziel = null; if (z) setTimeout(() => z.classList.remove('druck'), 130); };
  document.addEventListener('pointerdown', (e) => { los(); const z = e.target.closest('a,button'); if (!z || e.button) return; ziel = z; uhr = setTimeout(() => z.classList.add('druck'), e.pointerType === 'mouse' ? 0 : 35); }, { passive: true });
  ['pointerup', 'pointercancel'].forEach((n) => document.addEventListener(n, (e) => { if (n === 'pointerup' && ziel) ziel.classList.add('druck'); los(); }, { passive: true }));
}
window.addEventListener('popstate', wohin);
window.addEventListener('hashchange', wohin);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && blatt) history.back(); });
feld.addEventListener('input', () => app.setState({ q: feld.value, done: false }));
feld.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { app.setState({ done: true }); window.scrollTo(0, 0); } });
$('leeren').addEventListener('click', () => { app.setState({ q: '', done: false }); feld.focus(); });
document.querySelector('.zurueck').addEventListener('click', (e) => { e.preventDefault(); if (history.state && history.state.liste) history.back(); else { history.replaceState(null, '', './'); wohin(); } });
wohin();

// Offline
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const hatteAlte = !!navigator.serviceWorker.controller; let neu = false;
  // neue Version da: gleich zeigen, aber nie mitten in einer Suche
  const frei = () => !start.q && !app.state.q && !blatt;
  const tausch = () => { if (neu && frei()) { neu = false; location.reload(); } };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hatteAlte) { neu = true; tausch(); } });
  const holen = () => navigator.serviceWorker.register('sw.js').then((r) => r.update()).catch(() => {});
  window.addEventListener('load', holen);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { tausch(); holen(); } });
}
