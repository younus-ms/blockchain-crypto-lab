LAB.define({
  id: 'btc-address', num: 35, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M9 8v8M9 8h4a2 2 0 0 1 0 4H9h4.5a2 2 0 0 1 0 4H9"/></svg>',
  title: { ar: 'عنوان بيتكوين: HASH160 ثم Base58', en: 'A Bitcoin address: HASH160 then Base58' },
  subtitle: { ar: 'العناوين', en: 'Addresses' },
  card: { ar: 'اشتق عنوان بيتكوين من مفتاح: SHA-256 ثم RIPEMD-160، وبادئة، ثم Base58Check.', en: 'Derive a Bitcoin address: SHA-256 then RIPEMD-160, a prefix, then Base58Check.' },
  fact: {
    ar: 'الخطوات: مفتاح عام مضغوط (33 بايت) → SHA-256 → RIPEMD-160 = 20 بايت (hash160) → نضيف بايت النسخة (0x00 للعناوين القديمة) → Base58Check (نضيف أول 4 بايت من SHA-256 المزدوج كتحقق ثم ترميز Base58). الحساب هنا حقيقي بالكامل، وعناوين مثل 1... بتطلع صح، والتحقق بيكتشف أي حرف غلط.',
    en: 'The steps: compressed public key (33 bytes) → SHA-256 → RIPEMD-160 = 20 bytes (hash160) → prepend the version byte (0x00 for legacy) → Base58Check (append the first 4 bytes of double SHA-256 as a checksum, then encode in Base58). The computation here is fully real: 1... addresses come out correctly, and the checksum catches a mistyped character.'
  },
  plain: {
    ar: [
      "عنوان البيتكوين القديم (اللي بيبدأ بـ1) بيتحسب في أربع خطوات: تاخد المفتاح العام المضغوط (33 بايت)، تحسب عليه SHA-256، بعدين RIPEMD-160 على الناتج، فتحصل على 20 بايت اسمها hash160. بعد كده تضيف بايت في الأول (0x00 للعناوين القديمة)، وتضيف 4 بايت تحقق في الآخر، وأخيرًا ترمّز الكل بنظام Base58 اللي بيشيل الحروف المتلخبطة زي 0 وO وI وl.",
      "تخيّلها زي آخر رقم في الرقم القومي: الرقم كله بيمشي بقاعدة، وآخر خانة محسوبة من الباقي، فلو غلطت في أي رقم، الخانة الأخيرة بتحذرك قبل ما الورقة تتبعت.",
      "في الشاشة الخطوات كلها معروضة بأرقامها الحقيقية: المفتاح العام المضغوط، الـhash160، البادئة + الـhash160، الـ4 بايت تحقق، وأخيرًا العنوان. زر «غيّر حرف» بيغيّر حرف واحد في العنوان، والبرنامج بيفك الترميز من جديد ويقارن التحقق: بيرفض. نسبة إن عنوان غلط يعدّي بالصدفة حوالي 1 من 4.3 مليار، وده كفاية لمنع الأخطاء البشرية. الحساب هنا حقيقي بالكامل، فالعنوان اللي بيطلع مطابق لأي محفظة بتشتغل بنفس المفتاح.",
      "الفايدة خارج الدرس إن التحقق جزء من الترميز نفسه، مش خطوة إضافية: أي محفظة أو منصة بتفك الترميز بترفض العنوان الغلط تلقائيًا. ومع ذلك، التحقق مش بيحميك من عنوان صحيح لشخص غلط — ده قرارك إنت."
    ],
    en: [
      "A legacy Bitcoin address, the kind starting with 1, is computed in four steps: take the compressed public key (33 bytes), hash it with SHA-256, then hash that result with RIPEMD-160 to get 20 bytes called hash160. Prepend a version byte (0x00 for legacy addresses), append a four-byte checksum, and encode the whole thing in Base58, which drops characters that are easy to confuse, such as 0, O, I and l.",
      "Think of the final digit of a national identity number. The number follows a rule and the last digit is computed from the rest, so a mistake anywhere makes the final digit disagree and warns you before the paper is sent.",
      "On screen every step is shown with its real values: the compressed public key, the hash160, the version byte plus hash160, the four checksum bytes, and finally the address. The \"change a character\" button alters one character, and the program decodes the address again and rechecks the checksum: rejected. The chance that a corrupted address passes by accident is about one in 4.3 billion, which is enough to stop human slips. The computation is fully real, so the address produced matches what any wallet with the same key would show.",
      "Beyond the lesson the checksum lives inside the encoding rather than in a separate step, so any wallet or exchange that decodes an address rejects a mistyped one automatically. It does not, however, protect you from a valid address belonging to the wrong person. That decision stays yours."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر حرف في العنوان وشوف فك الترميز بيرفض قبل ما تبعت.',
    en: '<b>Try this:</b> change one character and watch decoding reject it before you send.'
  },
  schematic: false,
  source: { label: 'Bitcoin address format — Base58Check (developer reference)', url: 'https://developer.bitcoin.org/devguide/transactions.html#base58check-encoding' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var B = window.BCL;
    var priv = B.bytesToHex(B.sha256('btc demo'));
    var tampered = null;
    var mAddr = api.metric({ label: { ar: 'العنوان', en: 'Address' } });
    var mCheck = api.metric({ label: { ar: 'التحقق', en: 'Checksum' } });

    api.ui.button(api.panel, { label: { ar: 'مفتاح جديد', en: 'New key' }, onclick: function () {
      priv = B.bytesToHex(B.sha256('btc ' + Math.random())); tampered = null; render();
    } });
    api.ui.button(api.panel, { label: { ar: 'غيّر حرف', en: 'Change a character' }, onclick: function () {
      var a = B.btcAddress(priv, true);
      var i = 3 + Math.floor(Math.random() * (a.length - 5));
      var c = a[i] === 'a' ? 'b' : 'a';
      tampered = a.slice(0, i) + c + a.slice(i + 1); render();
    } });

    function valid(addr) {
      try {
        var raw = B.base58Decode(addr);
        if (raw.length < 5) return false;
        var payload = raw.slice(0, raw.length - 4), sum = raw.slice(raw.length - 4);
        var expect = B.sha256d(payload).slice(0, 4);
        for (var i = 0; i < 4; i++) if (sum[i] !== expect[i]) return false;
        return true;
      } catch (e) { return false; }
    }

    function render() {
      var addr = tampered || B.btcAddress(priv, true);
      var ok = valid(addr);
      mAddr.set(addr.slice(0, 10) + '…' + addr.slice(-4));
      mCheck.set(ok ? api.t('صحيح', 'valid') : api.t('فاشل', 'invalid'));
      mCheck.tone(ok ? '#5bd97a' : '#ef6472');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 26;
      var pub = B.secp.pubCompressed(priv);
      var h160 = B.hash160(pub);
      var payload = B.concat(new Uint8Array([0]), h160);
      var checksum = B.sha256d(payload).slice(0, 4);
      var rows = [
        [api.t('المفتاح العام المضغوط', 'compressed public key'), B.bytesToHex(pub).slice(0, 40) + '…', '#37d6c2'],
        [api.t('hash160 (SHA-256 ثم RIPEMD-160)', 'hash160 (SHA-256 then RIPEMD-160)'), B.bytesToHex(h160), '#9a8cf8'],
        [api.t('بادئة + hash160', 'version + hash160'), '00' + B.bytesToHex(h160), '#4aa8e0'],
        [api.t('تحقق 4 بايت', '4-byte checksum'), B.bytesToHex(checksum), '#f7b23f'],
        [api.t('Base58Check', 'Base58Check'), addr, ok ? '#5bd97a' : '#ef6472']
      ];
      rows.forEach(function (r, i) {
        var y = 32 + i * 40;
        ctx.textAlign = 'left';
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(r[0], padX, y);
        ctx.font = '600 10.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = r[2];
        ctx.fillText(r[1], padX, y + 17);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('التحقق 4 بايت بيكشف أي خطأ حرف واحد (1 من 4.3 مليار احتمال).',
        'The 4-byte checksum catches a one-character typo (about 1 in 4.3 billion false acceptances).'), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> العنوان بصمة المفتاح العام، والتحقق جوه الترميز نفسه. غلطة حرف واحدة بتبان قبل ما العملات تروح مكان غلط.',
      '<b>Takeaway:</b> An address is a digest of the public key, and the checksum lives inside the encoding. One wrong character shows up before coins go to the wrong place.'));

    render();
    st.onDraw(function () { render(); });
  }
});
