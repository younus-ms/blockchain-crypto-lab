LAB.define({
  id: 'bip32', num: 33, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h8M6 8v8M8 18h8M18 8v8"/></svg>',
  title: { ar: 'BIP32: شجرة مفاتيح من بذرة واحدة', en: 'BIP32: a key tree from one seed' },
  subtitle: { ar: 'المحافظ', en: 'Wallets' },
  card: { ar: 'حرّك المسار وشوف المفتاح الخاص والعام عند كل مستوى، مع سلسلة الاشتقاق الحقيقية.', en: 'Move along the derivation path and see the private and public key at each level, from real derivation.' },
  fact: {
    ar: 'BIP32 بيشتق مفاتيح لا نهائية من بذرة واحدة عبر HMAC-SHA512: كل خطوة بتاخد مفتاح الأب + السلسلة + رقم الفهرس، وتطلع مفتاح ابن. المسار القياسي m/44\'/60\'/0\'/0/0 معناه: غرض 44 (BIP44)، عملة 60 (إيثريوم)، حساب 0، تغيير 0، عنوان 0. العلامة \' معناها اشتقاق مقوّى (hardened) — مينفعش يشتق من المفتاح العام. الحساب هنا حقيقي بـHMAC-SHA512 ومنحنى secp256k1.',
    en: 'BIP32 derives an unbounded tree of keys from one seed through HMAC-SHA512: each step takes the parent key, the chain code and an index and produces a child. The standard path m/44\'/60\'/0\'/0/0 means purpose 44 (BIP44), coin 60 (Ethereum), account 0, change 0, address 0. The apostrophe marks hardened derivation, which cannot be computed from the public key alone. The computation here is real HMAC-SHA512 and secp256k1.'
  },
  plain: {
    ar: [
      "بدل ما تعمل نسخة احتياطية لكل مفتاح على حدة، BIP32 بيبني شجرة مفاتيح كلها من بذرة واحدة. كل خطوة في الشجرة بتاخد مفتاح الأب وكود سلسلة ورقم فهرس، وبتشغّل HMAC-SHA512 عشان تطلع مفتاح الابن. النتيجة إن محفظة واحدة بتطلّع ملايين العناوين، ونسختها الاحتياطية كلمة واحدة (البذرة)، وكل العناوين بترجع تطلع منها بنفس الترتيب.",
      "تخيّلها زي نظام مجلدات على الكمبيوتر: فيه مجلد رئيسي، وجواه مجلدات فرعية، وكل ملف ليه مسار واضح. عايز ملف معيّن؟ تكتب مساره. نفس الشيء هنا: المسار بيعرّف المفتاح.",
      "في الشاشة المسار القياسي m/44'/60'/0'/0/0، والمنزلق بيحرّك العمق من 1 لـ5، فبتشوف المفتاح الخاص والعام والعنوان عند كل مستوى. معنى الأرقام: 44 هو غرض المحفظة (BIP44)، و60 هو كود عملة إيثريوم، و0 الحساب، و0 التغيير، و0 رقم العنوان. العلامة ' بعد الرقم معناها اشتقاق مقوّى: الخطوة دي بتحتاج المفتاح الخاص نفسه، فمينفعش تتنفذ من المفتاح العام وحده. الحساب هنا حقيقي بـHMAC-SHA512 ومنحنى secp256k1، والبذرة من عبارة BIP39 معروفة، عشان تقدر تقارن النتيجة بأي محفظة تانية.",
      "الفايدة خارج الدرس إن ده أساس «محفظة واحدة بعناوين كتير»: كل مرة تستقبل فيها، المحفظة بتديك عنوان جديد من نفس الشجرة، فمحدش يقدر يجمع معاملاتك كلها من عنوان واحد. والنسخة الاحتياطية تفضل كلمة واحدة."
    ],
    en: [
      "Instead of backing up every key separately, BIP32 builds a tree of keys from a single seed. Each step takes a parent key, a chain code and an index, and runs HMAC-SHA512 to produce a child key. One wallet therefore generates millions of addresses, its backup is a single seed, and every address regenerates from that seed in the same order.",
      "Think of a folder structure on a computer: a root folder, subfolders inside it, and every file with a clear path. Want a particular file? You write its path. The same holds here: the path identifies the key.",
      "On screen the standard path is m/44'/60'/0'/0/0, and the slider moves the depth from one to five so you see the private key, public key and address at each level. The numbers mean: 44 is the wallet's purpose under BIP44, 60 is Ethereum's coin code, 0 is the account, 0 is change, and 0 is the address index. The apostrophe after a number marks hardened derivation, a step that needs the parent private key and cannot be computed from the public key alone. The computation here is real HMAC-SHA512 and secp256k1, starting from a known BIP39 phrase so you can compare the result with any other wallet.",
      "Beyond the classroom this is what \"one wallet, many addresses\" rests on. Each time you receive funds the wallet hands you a fresh address from the same tree, so nobody can gather all your transactions from a single address, and the backup stays one phrase."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر آخر رقم في المسار: المفتاح والعنوان بيتغيّروا تمامًا، والبذرة زي ما هي.',
    en: '<b>Try this:</b> change the last index: key and address change completely while the seed stays the same.'
  },
  schematic: false,
  source: { label: 'BIP-32 — Hierarchical Deterministic Wallets', url: 'https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var B = window.BCL;
    var seed = B.BIP39.mnemonicToSeed('abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about', '');
    var depth = 5;
    var mPriv = api.metric({ label: { ar: 'المفتاح الخاص', en: 'Private key' } });
    var mPub = api.metric({ label: { ar: 'المفتاح العام', en: 'Public key' } });
    var mAddr = api.metric({ label: { ar: 'العنوان', en: 'Address' } });

    api.ui.slider(api.panel, { label: { ar: 'عمق المسار', en: 'Path depth' }, min: 1, max: 5, step: 1, value: depth,
      format: function (v) { return "m/44'/60'/0'/0/" + (v - 1); }, oninput: function (v) { depth = v; render(); } });

    function pathFor(d) {
      var base = ["m", "44'", "60'", "0'", "0"];
      return base.slice(0, d).join('/') + (d === 5 ? '/' + 0 : '');
    }
    function render() {
      var p = pathFor(depth);
      var node = B.bip32.path(seed, p);
      var privHex = B.bytesToHex(node.key);
      mPriv.set(privHex.slice(0, 12) + '…');
      mPub.set(B.bytesToHex(B.secp.pubCompressed(privHex)).slice(0, 12) + '…');
      mAddr.set(B.ethAddress(privHex).slice(0, 10) + '…');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28, top = 34;
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('سلسلة الاشتقاق', 'derivation chain'), padX, 18);
      var parts = p.split('/');
      var x = padX;
      parts.forEach(function (seg, i) {
        var bw = Math.min(120, (w - padX * 2) / parts.length - 10);
        var y = top + i * 30;
        var active = i === parts.length - 1;
        ctx.fillStyle = active ? 'rgba(240,180,41,0.18)' : 'rgba(12,20,33,0.9)';
        ctx.strokeStyle = active ? '#f0b429' : '#24374f';
        ctx.fillRect(x, y, bw, 24);
        ctx.strokeRect(x, y, bw, 24);
        ctx.font = '600 10.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = active ? '#ffd88a' : 'rgba(200,215,235,0.9)';
        ctx.textAlign = 'center';
        ctx.fillText(seg, x + bw / 2, y + 16);
        if (i < parts.length - 1) {
          ctx.strokeStyle = 'rgba(120,160,200,0.35)';
          ctx.beginPath(); ctx.moveTo(x + bw / 2, y + 24); ctx.lineTo(x + bw / 2, y + 30); ctx.stroke();
        }
        x += bw + 8;
      });
      ctx.textAlign = 'left';
      ctx.font = '500 9.5px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText('priv = 0x' + privHex.slice(0, 40), padX, h - 56);
      ctx.fillText('pub  = 0x' + B.bytesToHex(B.secp.pubCompressed(privHex)).slice(0, 40), padX, h - 38);
      ctx.fillStyle = '#37d6c2';
      ctx.fillText('addr = ' + B.ethAddress(privHex), padX, h - 18);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> بذرة واحدة، شجرة كاملة. النسخة الاحتياطية = البذرة، وكل المسارات بتتولد منها — عشان كده العبارة هي المفتاح الحقيقي.',
      '<b>Takeaway:</b> One seed, a whole tree. The backup is the seed, and every path regenerates from it, which is why the phrase is the real key.'));

    render();
    st.onDraw(function () { render(); });
  }
});
