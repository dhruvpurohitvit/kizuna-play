/* LW: every word the flower, Word Match and the gardens may say, chosen by who sends, who receives, older/younger and warmth.
   Needs data/lw.js (LWD), look.js. LW.ctx(cfg) · LW.modes(x) · LW.phrases(x, mode) · LW.message(x, mode, i) */
(function () {
  var L = window.LW = {}, D = window.LWD;
  /* rows: [language, he to her, speech code, he to him, she to him, she to her]; null = leave this language out for that pairing */
  var FIX = {
    pLove: {
      Hindi: [, , , 'मैं तुमसे प्यार करता हूँ', 'मैं तुमसे प्यार करती हूँ', 'मैं तुमसे प्यार करती हूँ'], Marathi: [, , , 'मी तुझ्यावर प्रेम करतो', 'मी तुझ्यावर प्रेम करते', 'मी तुझ्यावर प्रेम करते'],
      Punjabi: [, , , 'ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ', 'ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦੀ ਹਾਂ', 'ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦੀ ਹਾਂ'], Urdu: [, , , 'میں تم سے پیار کرتا ہوں', 'میں تم سے پیار کرتی ہوں', 'میں تم سے پیار کرتی ہوں'],
      Arabic: [, , , 'أحبكَ', 'أحبكَ', 'أحبكِ'], Hebrew: [, , , 'אני אוהב אותך', 'אני אוהבת אותך', 'אני אוהבת אותך'], Thai: [, , , 'ผมรักคุณ', 'ฉันรักคุณ', 'ฉันรักคุณ'], Vietnamese: [, , , null, 'Em yêu anh', null]
    },
    pLike: {
      Marathi: [, , , 'मला तू आवडतोस', 'मला तू आवडतोस', 'मला तू आवडतेस'], Arabic: [, , , 'أنا معجب بكَ', 'أنا معجبة بكَ', 'أنا معجبة بكِ'], Thai: [, , , 'ผมชอบคุณ', 'ฉันชอบคุณ', 'ฉันชอบคุณ'], Vietnamese: [, , , null, 'Em thích anh', null]
    }
  };
  /* "You are handsome" for a man; languages I am not sure of are left out */
  var HANDSOME = [['English', 'You are handsome', 'en-GB'], ['Hindi', 'तुम बहुत सुंदर हो', 'hi-IN'], ['Marathi', 'तू खूप देखणा आहेस', 'mr-IN'], ['Gujarati', 'તું ખૂબ સુંદર છે', 'gu-IN'], ['Punjabi', 'ਤੂੰ ਬਹੁਤ ਸੋਹਣਾ ਹੈਂ', 'pa-IN'], ['Bengali', 'তুমি খুব সুদর্শন', 'bn-IN'],
    ['Tamil', 'நீ மிகவும் அழகாக இருக்கிறாய்', 'ta-IN'], ['Telugu', 'నువ్వు చాలా అందంగా ఉన్నావు', 'te-IN'], ['Kannada', 'ನೀನು ತುಂಬಾ ಸುಂದರವಾಗಿದ್ದೀಯ', 'kn-IN'], ['Malayalam', 'നീ വളരെ സുന്ദരനാണ്', 'ml-IN'], ['Urdu', 'تم بہت خوبصورت ہو', 'ur-PK'], ['Spanish', 'Eres guapísimo', 'es-ES'], ['French', 'Tu es beau', 'fr-FR'], ['Italian', 'Sei bellissimo', 'it-IT'],
    ['German', 'Du siehst so gut aus', 'de-DE'], ['Portuguese', 'Você é lindo', 'pt-BR'], ['Japanese', 'かっこいいよ', 'ja-JP'], ['Korean', '너 정말 잘생겼어', 'ko-KR'], ['Chinese', '你真帅', 'zh-CN'], ['Russian', 'Ты красивый', 'ru-RU'], ['Ukrainian', 'Ти гарний', 'uk-UA'], ['Polish', 'Jesteś przystojny', 'pl-PL'], ['Czech', 'Jsi krásný', 'cs-CZ'], ['Greek', 'Είσαι όμορφος', 'el-GR'], ['Turkish', 'Çok yakışıklısın', 'tr-TR'],
    ['Arabic', 'أنتَ وسيم', 'ar'], ['Persian', 'تو خوش‌تیپی', 'fa-IR'], ['Hebrew', 'אתה יפה', 'he-IL'], ['Thai', 'คุณหล่อมาก', 'th-TH'], ['Indonesian', 'Kamu tampan', 'id-ID'], ['Filipino', 'Ang gwapo mo', 'fil-PH'], ['Dutch', 'Je bent knap', 'nl-NL'], ['Swedish', 'Du är snygg', 'sv-SE'], ['Norwegian', 'Du er kjekk', 'nb-NO'], ['Danish', 'Du er flot', 'da-DK'], ['Finnish', 'Olet komea', 'fi-FI'], ['Hungarian', 'Jóképű vagy', 'hu-HU'], ['Romanian', 'Ești frumos', 'ro-RO'], ['Catalan', 'Ets molt guapo', 'ca-ES'], ['Croatian', 'Zgodan si', 'hr-HR'], ['Icelandic', 'Þú ert myndarlegur', 'is-IS']];
  /* "You are amazing": [language, to a girl, code, to a guy (when different)] */
  var AMAZING = [['English', 'You are amazing', 'en-GB'], ['Hindi', 'तुम कमाल हो', 'hi-IN'], ['Marathi', 'तू भारी आहेस', 'mr-IN'], ['Gujarati', 'તું અદ્ભુત છે', 'gu-IN'], ['Punjabi', 'ਤੂੰ ਕਮਾਲ ਹੈਂ', 'pa-IN'], ['Bengali', 'তুমি অসাধারণ', 'bn-IN'], ['Telugu', 'నువ్వు అద్భుతం', 'te-IN'], ['Kannada', 'ನೀನು ಅದ್ಭುತ', 'kn-IN'], ['Malayalam', 'നീ അടിപൊളിയാണ്', 'ml-IN'], ['Urdu', 'تم کمال ہو', 'ur-PK'],
    ['Spanish', 'Eres increíble', 'es-ES'], ['French', 'Tu es incroyable', 'fr-FR'], ['Italian', 'Sei incredibile', 'it-IT'], ['German', 'Du bist großartig', 'de-DE'], ['Portuguese', 'Você é incrível', 'pt-BR'], ['Japanese', '最高だよ', 'ja-JP'], ['Korean', '넌 최고야', 'ko-KR'], ['Chinese', '你太棒了', 'zh-CN'], ['Russian', 'Ты супер', 'ru-RU'], ['Ukrainian', 'Ти неймовірна', 'uk-UA', 'Ти неймовірний'], ['Polish', 'Jesteś niesamowita', 'pl-PL', 'Jesteś niesamowity'], ['Czech', 'Jsi úžasná', 'cs-CZ', 'Jsi úžasný'],
    ['Greek', 'Είσαι υπέροχη', 'el-GR', 'Είσαι υπέροχος'], ['Turkish', 'Harikasın', 'tr-TR'], ['Arabic', 'أنتِ رائعة', 'ar', 'أنتَ رائع'], ['Persian', 'تو فوق‌العاده‌ای', 'fa-IR'], ['Hebrew', 'את מדהימה', 'he-IL', 'אתה מדהים'], ['Thai', 'คุณสุดยอดมาก', 'th-TH'], ['Vietnamese', 'Bạn thật tuyệt vời', 'vi-VN'], ['Indonesian', 'Kamu luar biasa', 'id-ID'], ['Filipino', 'Ang galing mo', 'fil-PH'], ['Dutch', 'Je bent geweldig', 'nl-NL'], ['Swedish', 'Du är fantastisk', 'sv-SE'],
    ['Norwegian', 'Du er fantastisk', 'nb-NO'], ['Danish', 'Du er fantastisk', 'da-DK'], ['Finnish', 'Olet mahtava', 'fi-FI'], ['Hungarian', 'Csodálatos vagy', 'hu-HU'], ['Romanian', 'Ești minunată', 'ro-RO', 'Ești minunat'], ['Catalan', 'Ets increïble', 'ca-ES'], ['Croatian', 'Divna si', 'hr-HR', 'Divan si'], ['Icelandic', 'Þú ert frábær', 'is-IS']];

  var W3 = ['chai', 'sleep', 'weekends', 'pizza', 'holidays', 'my phone', 'the moon', 'all the stars', 'yesterday', 'words', 'music', 'sweets', 'summer mornings', 'the first rain', 'every flower here', 'every garden', 'winning', 'chocolate', 'the sea', 'being right', 'my own heartbeat', 'fireworks', 'fresh sheets', 'I know how to say', 'anything'];
  /* kind, never romantic: friends and a crush */
  var K2 = ["when you're laughing", "when you're quiet", "when you're half asleep", "when you're being stubborn", "when you're winning the argument", "when you won't stop talking", "when you're being brave", "when you're daydreaming", "when you're focused", 'when you laugh at your own jokes', "when you're tired", "when you're dancing badly", "when you're having an off day", "when you think nobody noticed", "when you're helping someone", "when you're running late", "when you're excited about something", "when you're figuring things out", 'when you sing off key', "when you're being silly", "when you're starting over", "when you're telling a story", "when you're trying something new", "when you can't decide what to eat", "when you're being honest", "when you're nervous", 'when you make everyone laugh', "when you're just being you", 'when you keep going', "when you're kind for no reason"];
  var K3 = ["Don't change a thing.", 'The world is better for it.', 'I mean it.', 'Just so you know.', 'You should hear it more often.', 'It shows.', 'Keep going.', "I'm glad I know you.", 'Today too.', 'Even on the hard days.', 'No exceptions.', 'Ask anyone.', 'You make it look easy.', 'Never doubt it.', 'It matters more than you think.', 'Remember that.', 'You earned it.', "That's just a fact.", 'And it keeps getting truer.', 'Take the compliment.', 'You light things up.', 'Every single time.', 'Hold on to that.', 'I notice.', "That's the whole message."];
  /* thank-yous that suit an older, younger or unknown-age brother or sister */
  var S1 = ['every laugh', 'every late-night talk', 'every secret kept', 'every shared snack', 'every argument we got over', 'every "you can do it"', 'every time you picked up', 'every time you showed up', 'every forgiven mistake', 'every warm hug', 'every inside joke', 'every silly dance', 'every patient answer', 'every birthday', 'every festival together', 'every road trip', 'every proud look', 'every second chance', 'every kept promise', 'every terrible joke', 'every phone call', 'every message out of nowhere', 'every time you stood up for me', 'every meal we shared', 'every "I\'m proud of you"', 'every stolen fry', 'every game we argued about', 'every quiet moment', 'every surprise', 'every ordinary day'];
  var S2 = ['for believing in me', 'for never giving up on me', 'for making home feel like home', 'for laughing at my jokes', 'for being kind', 'for being there on bad days', 'for being my first friend', 'for every brave face', 'for knowing what I needed', 'for the way you listen', 'for letting me be me', 'for being honest with me', 'for every adventure', 'for holding us together', 'for your patience', 'for your terrible puns', 'for being my safe place', 'for every dream you backed', 'for always picking up', 'for your stubborn love', 'for all the hidden help', 'for being proud of small things', 'for having my back', 'for keeping me humble', 'for growing up with me', 'for simply being there', 'for making noise in a quiet house', 'for forgiving me quickly', 'for knowing all my stories', 'for being on my team'];

  function repl(a, from, to) { return a.map(function (s) { var i = from.indexOf(s); return i < 0 ? s : to[i]; }); }
  var DAD_T2 = repl(D.nT2, ['for growing up with me', 'for being my first friend'], ['for every early morning', 'for being my first hero']);
  var DAD_T1 = D.nT1, HIM_W2 = repl(D.pW2, ['when you forget how pretty you are', "when you're cold and need my jacket"], ['when you forget how good you look', "when you're cold and won't admit it"]);
  var SAFE_W2 = D.nW2;

  L.ctx = function (c) {
    c = c || (window.G && G.C) || {}; var to = c.to || {}, from = c.from || {}, m = LOOK.mode(c), t = c.type, nm = String(to.nick || to.name || '').trim();
    var x = { cfg: c, type: t, me: from.g === 'f' ? 'f' : 'm', to: to.g === 'm' ? 'm' : 'f', age: to.age || '', nm: nm, from: String(from.name || '').trim(), kind: 'name' };
    if ((c.tone | 0) >= 2 && m !== 'games') x.kind = m; /* partner, family, crush, friendly */
    x.word = { mom: 'mom', dad: 'dad', bro: 'brother', sis: 'sister' }[t] || '';
    x.call = nm || { mom: 'Mom', dad: 'Dad', bro: 'bro', sis: 'sis' }[t] || '';
    if (!nm && x.kind === 'name') { x.nm = x.from || 'Kizuna'; }
    x.pick = LOOK.whisper ? LOOK.whisper(c) : '';
    return x;
  };
  /* which flowers of words exist for them; the first one opens */
  L.modes = function (x) {
    var o, first = 0;
    if (x.kind === 'partner') { o = [['love', 'I love you'], ['like', 'I like you'], ['beauty', x.to === 'm' ? 'Handsome' : 'Beautiful']]; first = /like/i.test(x.pick) ? 1 : /beaut|hands/i.test(x.pick) ? 2 : 0; }
    else if (x.kind === 'family') { o = [['love', 'Love you'], ['thanks', 'Thank you'], ['word', x.word.charAt(0).toUpperCase() + x.word.slice(1)]]; first = /thank/i.test(x.pick) ? 1 : /best/i.test(x.pick) ? 2 : 0; }
    else if (x.kind === 'crush') o = x.pick === 'I like you' ? [['like', 'I like you'], ['kind', 'Amazing']] : [['kind', x.pick || 'You are amazing']];
    else if (x.kind === 'friendly') o = [['kind', x.pick || 'You are amazing'], ['thanks', 'Thank you']];
    else o = [['name', x.nm]];
    if (first) o.unshift(o.splice(first, 1)[0]);
    return o;
  };
  function side(x) { return x.me === 'm' ? (x.to === 'f' ? 1 : 3) : (x.to === 'm' ? 4 : 5); }
  function partner(key, x) {
    var s = side(x), out = [];
    D[key].forEach(function (r) { var f = (FIX[key] || {})[r[0]], w = f && s > 1 ? f[s] : r[1]; if (w) out.push([r[0], w, r[2]]); });
    return out;
  }
  /* family columns: [language, to an elder (boy), code, to an elder (girl), to a younger one (boy), to a younger one (girl)] */
  function fam(list, x, elder) {
    var out = [];
    list.forEach(function (r) {
      var ob = r[1], og = r[3] || ob, yb = r[4] || ob, yg = r[5] || r[4] || og, w = elder ? (x.me === 'f' ? og : ob) : (x.me === 'f' ? yg : yb);
      if (list.aged && r.length > 4 && !x.age) return; out.push([r[0], w, r[2]]);
    });
    return out;
  }
  L.phrases = function (x, mode) {
    var out, elder = x.type === 'dad' || x.type === 'mom' || x.age === 'older', call = x.call;
    if (x.kind === 'name' || mode === 'name') return null;
    if (x.kind === 'partner') { out = mode === 'love' ? partner('pLove', x) : mode === 'like' ? partner('pLike', x) : (x.to === 'm' ? HANDSOME.slice() : D.pBeau.slice()); if (call) out.unshift(['For ' + call, (mode === 'love' ? 'I love you, ' : mode === 'like' ? 'I like you, ' : x.to === 'm' ? 'So handsome, ' : 'So beautiful, ') + call, 'en-GB']); if (/favourite|always/i.test(x.pick)) out.unshift(['English', x.pick, 'en-GB']); return out; }
    if (x.kind === 'family') {
      if (x.type === 'mom') out = fam(mode === 'love' ? D.mLove : mode === 'thanks' ? D.mThanks : D.mWord, x, true);
      else if (mode === 'word') { var W = D.fWord[x.word]; W.aged = 1; out = fam(W, x, elder); }
      else out = fam(mode === 'love' ? D.fLove : D.fThanks, x, elder);
      out[0] = ['English', mode === 'love' ? 'I love you, ' + call : mode === 'thanks' ? 'Thank you, ' + call : call, 'en-GB'];
      if (mode === 'word') out.splice(1, 0, ['English', 'Best ' + x.word + ' ever', 'en-GB']);
      if (/proud/i.test(x.pick) && mode === 'love') out.splice(1, 0, ['English', 'Proud of you, ' + call, 'en-GB']);
      return out;
    }
    if (mode === 'like') { out = partner('pLike', x); return out; }
    if (mode === 'thanks') { out = fam(D.fThanks, x, false); if (call) out[0] = ['English', 'Thank you, ' + call, 'en-GB']; out.splice(1, 0, ['English', 'Glad you are my friend', 'en-GB']); return out; }
    out = AMAZING.map(function (r) { return [r[0], x.to === 'm' && r[3] ? r[3] : r[1], r[2]]; });
    if (x.pick && x.pick !== 'You are amazing') out.unshift(['English', x.pick, 'en-GB']);
    if (call) out.unshift(['For ' + call, 'You are amazing, ' + call, 'en-GB']);
    return out;
  };
  /* one message per petal: n = i*7919 mod 22500 never repeats below 22,500 */
  L.message = function (x, mode, i) {
    if (x.kind === 'name') return '';
    var n = (i * 7919) % 22500, a = n % 30, b = Math.floor(n / 30) % 30, c = Math.floor(n / 900), more = 'more than ' + W3[c], mom = x.type === 'mom', dad = x.type === 'dad';
    function low(s) { return s.replace(/^I am/, "I'm"); }
    if (x.kind === 'partner') { var w2 = (x.to === 'm' ? HIM_W2 : D.pW2)[b], w1 = D.pW1[a]; return low(mode === 'like' ? 'I like you ' + w1 + ', ' + w2 + ', ' + more + '.' : mode === 'beauty' ? "You're " + (x.to === 'm' ? 'handsome ' : 'beautiful ') + w1 + ', ' + w2 + ', and I adore you ' + more + '.' : 'I love you ' + w1 + ', ' + w2 + ', ' + more + '.'); }
    if (x.kind === 'family') {
      if (mode === 'thanks') {
        var T1 = mom ? D.mT1 : dad ? DAD_T1 : S1, T2 = mom ? D.mT2 : dad ? DAD_T2 : S2, T3 = mom ? D.mT3 : D.nT3;
        return 'Thank you for ' + T1[a] + ', ' + T2[b] + ', and ' + T3[c].replace('{rel}', x.word) + '.';
      }
      var fw = (mom ? D.mW2 : SAFE_W2)[b], f1 = (mom || dad ? D.mW1 : D.pW1)[a];
      if (mode === 'word') return 'Best ' + x.word + ' in the world ' + f1 + ', ' + fw + ', and I love you ' + more + '.';
      return 'I love you' + (x.call ? ', ' + x.call : '') + ', ' + f1 + ', ' + fw + ', ' + more + '.';
    }
    var k1 = D.pW1[a].replace('in this life and the next', 'on any day at all').replace('from across the room', 'in any room').replace('from right beside you', 'on a normal Monday').replace('on your birthday', 'on birthdays');
    if (mode === 'like') return 'I like you ' + k1 + ', ' + K2[b] + '. ' + K3[c];
    if (mode === 'thanks') return 'Thank you for being you ' + k1 + ', ' + K2[b] + '. ' + K3[c];
    return "You're amazing " + k1 + ', ' + K2[b] + '. ' + K3[c];
  };
  /* what the opening and titles say */
  L.title = function (x, mode) {
    if (x.kind === 'name') return x.nm;
    if (mode === 'love') return x.kind === 'family' ? 'Love you, ' + x.call : 'I love you'; if (mode === 'like') return 'I like you';
    if (mode === 'beauty') return x.to === 'm' ? 'Handsome' : 'Beautiful'; if (mode === 'thanks') return 'Thank you'; if (mode === 'word') return 'Best ' + x.word + ' ever'; return x.pick || 'You are amazing';
  };
  L.speak = function (t, code) {
    try { if (window.G67 && G67.speak) { G67.speak(t, code || 'en'); return; } var ss = window.speechSynthesis; if (!ss) return; var b = (code || 'en').split('-')[0], v = (ss.getVoices() || []).filter(function (y) { return y.lang && y.lang.toLowerCase().indexOf(b) === 0; })[0]; if (!v && b !== 'en') return; var u = new SpeechSynthesisUtterance(t); u.lang = code || 'en'; if (v) u.voice = v; u.rate = 0.95; ss.cancel(); ss.speak(u); } catch (e) { }
  };
})();
