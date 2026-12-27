LAB.define({
  id: 'bip39', num: 32, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M7 9h10M7 13h7M7 17h4"/></svg>',
  title: { ar: 'BIP39: 12 كلمة = مفتاحك', en: 'BIP39: twelve words are your key' },
  subtitle: { ar: 'المحافظ', en: 'Wallets' },
  card: { ar: 'ولّد عبارة استرداد حقيقية من إنتروبيا عشوائية، وشوف الكلمة الأخيرة كتحقق، والعنوان المشتق.', en: 'Generate a real recovery phrase from random entropy, see the checksum word, and the address it derives.' },
  fact: {
    ar: 'BIP39 بيحوّل إنتروبيا (128 بت = 16 بايت) لـ12 كلمة من قائمة 2048 كلمة. آخر 4 بتات من كل 132 بت هي checksum (أول 4 بت من SHA-256 للإنتروبيا). العبارة مش المفتاح نفسه: هي بذرة، ومنها بـPBKDF2-HMAC-SHA512 (2048 دورة) تطلع بذرة 64 بايت، ومنها مشتقات BIP32. الحساب هنا حقيقي بقائمة الكلمات الرسمية، والتحقق بيتم فعلًا.',
    en: 'BIP39 turns entropy (128 bits = 16 bytes) into twelve words from a 2048-word list. The last 4 bits of the 132 are a checksum (the first 4 bits of SHA-256 over the entropy). The phrase is not the key: it is a seed; PBKDF2-HMAC-SHA512 (2048 rounds) expands it to 64 bytes, and BIP32 derives from there. The computation here uses the official wordlist and real checksum verification.'
  },
  plain: {
    ar: [
      "عبارة الاسترداد (12 كلمة) هي نسخة مقروءة من مفتاحك. الفكرة: 128 بت من العشوائية الحقيقية (16 بايت) بتتقسم لأجزاء، وكل جزء بيتحوّل لكلمة من قائمة ثابتة فيها 2048 كلمة (كل كلمة بتمثّل 11 بت). بعد كده بيتضاف 4 بت تحقق، مجموعهم 132 بت، يعني 12 كلمة بالظبط. التحقق ده هو أول 4 بت من بصمة SHA-256 للإنتروبيا، ووظيفته إنه يمسك أي كلمة غلط أو مقلوبة قبل ما تحاول تسترجع محفظة بمفتاح غلط.",
      "تخيّلها زي ما تقرا رقم حساب طويل في التليفون: لو قلت أرقام، الطرف التاني بيلخبط بين 5 و9 و6؛ فبدل الأرقام بتستخدم كلمات من قاموس معروف، وكلمة تحقق في الآخر بتأكد إن الكلام اتسمع صح.",
      "في الشاشة: البرنامج بيولّد 16 بايت إنتروبيا حقيقية، وبيطلع منها 12 كلمة من قائمة BIP39 الرسمية، وبيعرض الإنتروبيا نفسها بالهيكس تحت. زر «خرّب كلمة» بيغيّر كلمة واحدة، وساعتها التحقق بيفشل فورًا والعدّاد بيقول «فاشل» — لاحظ إن المحفظة مش بتقولك أنهي كلمة الغلط، بس بترفض العبارة كلها. لو العبارة سليمة، البرنامج بيكمّل الطريق كله: PBKDF2 بـ2048 دورة على العبارة + كلمة سر اختيارية، فتطلع بذرة 64 بايت، ومنها مسار BIP32 القياسي m/44'/60'/0'/0/0، وبعدين عنوان إيثريوم حقيقي بيتعرض.",
      "الفايدة خارج الدرس إن العبارة دي هي النسخة الاحتياطية الوحيدة في معظم المحافظ: مفيش شركة تقدر ترجّعلك حسابك، ومفيش كلمة سر بديلة. حفظها في مكان آمن هو الفرق بين محفظة ومحفظة ضايعة."
    ],
    en: [
      "A recovery phrase of twelve words is a readable copy of your key. The idea: 128 bits of real randomness, sixteen bytes, are cut into chunks, and each chunk becomes a word from a fixed list of 2048 words, where each word stands for eleven bits. Four checksum bits are then appended, making 132 bits in all, which is exactly twelve words. Those checksum bits are the first four bits of SHA-256 over the entropy, and their job is to catch a wrong or swapped word before you try to restore a wallet with the wrong key.",
      "Think of reading a long account number down the phone. Say the digits and the listener confuses five, nine and six; use words from a known dictionary instead, and end with a check word that confirms the message was heard correctly.",
      "On screen the program generates sixteen bytes of real entropy, turns them into twelve words from the official BIP39 list, and prints the entropy itself in hex underneath. The \"corrupt a word\" button changes one word, and the checksum fails immediately with the counter reading invalid. Notice that the wallet cannot tell you which word is wrong; it rejects the phrase as a whole. When the phrase is sound the program walks the entire path: PBKDF2 with 2048 rounds over the phrase plus an optional passphrase gives a 64-byte seed, then the standard BIP32 path m/44'/60'/0'/0/0 yields a real Ethereum address.",
      "Beyond the lesson, this phrase is the only backup most wallets have. No company can restore your account and there is no alternate password. Where you keep those words is the difference between a wallet and a lost one."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اضغط «كلمة غلط» على أي كلمة: التحقق بيفشل قبل أي اشتقاق.',
    en: '<b>Try this:</b> corrupt any word: the checksum fails before anything is derived.'
  },
  schematic: false,
  source: { label: 'BIP-39 — Mnemonic code for generating deterministic keys', url: 'https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var ent = B.hexToBytes(B.bytesToHex(B.sha256('seed ' + Math.random())).slice(0, 32)); // 16 بايت = 128 بت = 12 كلمة
    var words = B.BIP39.entropyToMnemonic(ent);
    var badIndex = -1;
    var mCheck = api.metric({ label: { ar: 'التحقق', en: 'Checksum' } });
    var mAddr = api.metric({ label: { ar: 'عنوان إيثريوم', en: 'ETH address' } });

    api.ui.button(api.panel, { label: { ar: 'عبارة جديدة', en: 'New phrase' }, onclick: function () {
      ent = B.hexToBytes(B.bytesToHex(B.sha256('seed ' + Math.random() + Math.random())).slice(0, 32));
      words = B.BIP39.entropyToMnemonic(ent); badIndex = -1; render();
    } });
    api.ui.button(api.panel, { label: { ar: 'خرّب كلمة', en: 'Corrupt a word' }, onclick: function () {
      badIndex = Math.floor(Math.random() * 12);
      var w = words[badIndex];
      words[badIndex] = B.BIP39.wordlist[(B.BIP39.wordlist.indexOf(w) + 1) % 2048];
      render();
    } });
    api.ui.button(api.panel, { label: { ar: 'رجّع الكلمة', en: 'Restore' }, onclick: function () {
      words = B.BIP39.entropyToMnemonic(ent); badIndex = -1; render();
    } });

    function render() {
      var res = null, ok = false;
      try { res = B.BIP39.mnemonicToEntropy(words); ok = res.checksumOk; } catch (e) { ok = false; }
      mCheck.set(ok ? api.t('صحيح', 'valid') : api.t('فاشل', 'invalid'));
      mCheck.tone(ok ? '#5bd97a' : '#ef6472');
      var addr = '—';
      if (ok) {
        var seed = B.BIP39.mnemonicToSeed(words, '');
        var node = B.bip32.path(seed, "m/44'/60'/0'/0/0");
        addr = B.ethAddress(B.bytesToHex(node.key));
      }
      mAddr.set(addr === '—' ? '—' : addr.slice(0, 10) + '…');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 26, top = 40;
      var cols = 3, cw = (w - padX * 2) / cols, ch = 30;
      words.forEach(function (wd, i) {
        var r = Math.floor(i / cols), c = i % cols;
        var x = padX + c * cw, y = top + r * ch;
        var bad = i === badIndex;
        ctx.fillStyle = bad ? 'rgba(239,100,114,0.18)' : 'rgba(12,20,33,0.9)';
        ctx.strokeStyle = bad ? '#ef6472' : '#24374f';
        ctx.fillRect(x, y, cw - 10, ch - 8);
        ctx.strokeRect(x, y, cw - 10, ch - 8);
        ctx.textAlign = 'left';
        ctx.font = '500 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(140,165,195,0.8)';
        ctx.fillText(String(i + 1), x + 8, y + 15);
        ctx.font = '600 12px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = bad ? '#ffb3bc' : '#eaf1fa';
        ctx.fillText(wd, x + 26, y + 16);
      });
      ctx.textAlign = 'left';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('الإنتروبيا: ' + B.bytesToHex(ent) + ' (16 بايت)', 'entropy: ' + B.bytesToHex(ent) + ' (16 bytes)'), padX, h - 44);
      ctx.fillText(ok ? api.t('التحقق صحيح: آخر كلمة بتحمل 4 بت checksum.', 'Checksum valid: the last word carries 4 checksum bits.')
        : api.t('التحقق فشل: العبارة دي مش هتشتغل في أي محفظة.', 'Checksum failed: no wallet would accept this phrase.'), padX, h - 24);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> 12 كلمة بتحمل 128 بت إنتروبيا + 4 بت تحقق. مفيش «استرجاع» غير إنك تكتبها صح — والكلمة الغلط بتتمسك فورًا.',
      '<b>Takeaway:</b> Twelve words carry 128 bits of entropy plus 4 checksum bits. There is no recovery except typing them right, and a wrong word is caught immediately.'));

    render();
    st.onDraw(function () { render(); });
  }
});
