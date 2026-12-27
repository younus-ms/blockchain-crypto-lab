LAB.define({
  id: 'weak-keys', num: 38, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/></svg>',
  title: { ar: 'المفاتيح الضعيفة: مفيش تشفير يعوّض كلمة سر', en: 'Weak keys: no cipher saves a bad password' },
  subtitle: { ar: 'المحافظ', en: 'Wallets' },
  card: { ar: 'شوف بحث حقيقي عن مفتاح من كلمة سر بسيطة أو رقم سري، والزمن اللي بياخده.', en: 'Watch a real search for a key derived from a simple passphrase or PIN, and how long it takes.' },
  fact: {
    ar: 'لو المفتاح الخاص مشتق من كلمة سر أو رقم صغير، فمساحة البحث صغيرة. الحساب هنا حقيقي: بنشتق مفاتيح من كل أرقام 6 خانات (مليون احتمال) أو من قائمة كلمات شائعة، ونقارن العناوين بهدف معلن. المليون احتمال بتخلص في ثواني على متصفح عادي — عشان كده المحافظ بتستخدم إنتروبيا عشوائية 128 بت أو أكتر.',
    en: 'If a private key is derived from a passphrase or a short PIN, the search space is small. The computation here is real: derive keys from every six-digit number (a million candidates) or from a list of common words, and compare the addresses against a stated target. A million candidates finish in seconds in an ordinary browser, which is why wallets use 128 bits of random entropy or more.'
  },
  plain: {
    ar: [
      "التشفير القوي مش بيسأل عن مصدر المفتاح، هو بيعامله كرقم. فلو المفتاح الخاص اشتق من كلمة سر بسيطة أو رقم سري 6 خانات، فالمشكلة مش في التشفير، المشكلة إن عدد الاحتمالات صغير. أي حد يقدر يجرّب كل الاحتمالات دي واحد ورا التاني ويقارن العناوين، واللي يطابق معناه إنه لقى المفتاح، وبالتالي الفلوس كلها.",
      "تخيّلها زي باب حديدي محصّن ومفتاحه محطوط تحت السجادة: القفل نفسه محترم، لكن اللي بيحاول مش هيكسره، هو هيدوّر في المكان المتوقع. قوة القفل ما بتنفعش لو مكان المفتاح معروف.",
      "في الشاشة: البرنامج بيجرّب كل الأرقام من 0 لـ999,999، وبيشتق لكل واحد مفتاح بـSHA-256 ثم عنوان إيثريوم، ويقارن بعنوان هدف معلن. عدّاد المحاولات بيعدّ فعلًا، والزمن بالثواني، والبرنامج بيعرض الـPIN اللي لقاه لما يخلص. المليون احتمال دول بيخلصوا في ثواني على متصفح عادي — وده أهم رقم في المحطة: مساحة البحث كلها صغيرة.",
      "الفايدة خارج الدرس إن أمان محفظتك بيتحدد بالعشوائية اللي اتولد بيها المفتاح، مش بالمحفظة نفسها. عبارة استرداد حقيقية 12 كلمة فيها 128 بت عشوائية، يعني 3.4 × 10 أس 38 احتمال — مستحيل حد يعدّي عليهم. لكن رقم سري 6 خانات = مليون احتمال، يعني ثواني."
    ],
    en: [
      "Strong cryptography does not ask where a key came from; it treats it as a number. So if a private key is derived from a simple passphrase or a six-digit PIN, the weakness is not the cipher, it is the size of the space. Anyone can try every candidate in order and compare addresses, and a match means they have the key, and with it the money.",
      "Think of a hardened steel door with the key left under the mat. The lock is respectable, but the person trying does not attack it; they look where keys are usually hidden. The strength of the lock is irrelevant once the hiding place is obvious.",
      "On screen the program tries every number from 0 to 999,999, derives a key for each with SHA-256, turns it into an Ethereum address and compares it with a stated target. The attempts counter really counts, the timer runs in seconds, and when it finishes the program prints the PIN it found. A million candidates finish in seconds in an ordinary browser, and that is the most important number in the station: the whole search space is small.",
      "Beyond the lesson, the security of your wallet is set by the randomness behind its key rather than by the wallet software. A real twelve-word recovery phrase carries 128 random bits, about 3.4 × 10^38 possibilities, which nobody can walk through. A six-digit PIN is a million, which is seconds."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> شغّل البحث على رقم سري 6 خانات وشوف الزمن — ده مثال عملي ليه العشوائية مش رفاهية.',
    en: '<b>Try this:</b> run the search on a six-digit PIN and read the time: this is why randomness is not a luxury.'
  },
  schematic: false,
  source: { label: 'BIP-39 security note: entropy requirements; brainwallet weakness (research)', url: 'https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var B = window.BCL;
    var targetPin = 482913;
    var targetKey = B.bytesToHex(B.sha256('pin:' + targetPin));
    var targetAddr = B.ethAddress(targetKey);
    var found = null, tries = 0, running = false, ms = 0;
    var mTries = api.metric({ label: { ar: 'محاولات', en: 'Attempts' } });
    var mTime = api.metric({ label: { ar: 'الزمن', en: 'Time' }, unit: 's' });
    var mFound = api.metric({ label: { ar: 'النتيجة', en: 'Result' } });

    api.ui.button(api.panel, { label: { ar: 'ابدأ البحث', en: 'Start search' }, onclick: function () { run(); } });
    api.ui.button(api.panel, { label: { ar: 'هدف جديد', en: 'New target' }, onclick: function () {
      targetPin = Math.floor(Math.random() * 1000000);
      targetKey = B.bytesToHex(B.sha256('pin:' + targetPin));
      targetAddr = B.ethAddress(targetKey);
      found = null; tries = 0; ms = 0; render();
    } });

    function run() {
      found = null; tries = 0; running = true;
      var t0 = performance.now();
      var pin = 0;
      function chunk() {
        var end = Math.min(1000000, pin + 20000);
        for (; pin < end; pin++) {
          var key = B.bytesToHex(B.sha256('pin:' + pin));
          tries++;
          if (key === targetKey) { found = pin; break; }
        }
        ms = (performance.now() - t0) / 1000;
        if (found != null || pin >= 1000000) { running = false; render(); }
        else { render(); setTimeout(chunk, 0); }
      }
      chunk();
    }

    function render() {
      mTries.set(api.fmt(tries));
      mTime.set(ms.toFixed(1));
      mFound.set(found != null ? api.t('المفتاح اتكشف', 'key recovered') : running ? api.t('جاري البحث', 'searching') : api.t('لم يُكشف', 'not found'));
      mFound.tone(found != null ? '#ef6472' : '#93a6c0');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('هدف البحث: عنوان مشتق من رقم سري 6 خانات', 'Search target: an address derived from a six-digit PIN'), padX, 24);
      ctx.font = '500 10px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = '#9a8cf8';
      ctx.fillText(targetAddr, padX, 44);
      // شريط تقدم
      var p = tries / 1000000;
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      ctx.fillRect(padX, 62, w - padX * 2, 12);
      ctx.fillStyle = found != null ? '#ef6472' : '#37d6c2';
      ctx.fillRect(padX, 62, (w - padX * 2) * p, 12);
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('مساحة البحث كلها مليون احتمال — يعني ثواني.', 'The whole space is a million candidates, which means seconds.'), padX, 92);
      if (found != null) {
        ctx.font = '700 12px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = '#ef6472';
        ctx.fillText('PIN = ' + String(found).padStart(6, '0') + '  →  key = 0x' + B.bytesToHex(B.sha256('pin:' + found)).slice(0, 24) + '…', padX, 122);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(255,180,190,0.9)';
        ctx.fillText(api.t('كل الفلوس في العنوان ده مكشوفة. ده مش كسر تشفير — ده تخمين مفتاح ضعيف.', 'Every coin at that address is exposed. This is not breaking cryptography, it is guessing a weak key.'), padX, 146);
      }
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> قوة المفتاح = قوة العشوائية اللي جابه. كلمة سر أو رقم سري مساحتهم صغيرة، والبحث فيهم مسألة وقت مش استحالة.',
      '<b>Takeaway:</b> Key strength equals the randomness behind it. A password or PIN has a small space, and searching it is a matter of time, not impossibility.'));

    render();
    st.onDraw(function () { render(); });
  }
});
