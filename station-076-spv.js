LAB.define({
  id: 'spv', num: 76, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="13" width="7" height="7" rx="1"/><path d="M10 7.5h4v9"/></svg>',
  title: { ar: 'إثبات الدفع الخفيف: من غير تحميل السلسلة', en: 'Light payment proof: without downloading the chain' },
  subtitle: { ar: 'الإجماع', en: 'Consensus' },
  card: { ar: 'محفظة خفيفة بتتحقق من معاملة بمسار ميركل في البلوك، ومن البلوك برأس السلسلة. شوف الخطوتين.', en: 'A light wallet checks a transaction with a Merkle path inside the block, and the block against the header chain. See both steps.' },
  fact: {
    ar: 'المحفظة الخفيفة (SPV) مش بتحمّل كل البلوكات: بتحمّل رؤوس البلوكات بس (80 بايت للرأس)، وبتطلب مسار ميركل يثبت إن معاملتك جوه بلوك معيّن. الخطر إنها بتثق إن أطول سلسلة رؤوس هي الحقيقية، فلو الشبكة معزولة (زي محطة العزل) ممكن تشوف سلسلة مزيفة. الحساب هنا حقيقي: SHA-256 على أزواج الهاش، ومسار 3 مستويات لبلوك فيه 8 معاملات.',
    en: 'A light wallet (SPV) does not download every block: it downloads headers only (80 bytes each) and asks for a Merkle path proving your transaction is inside a given block. The risk is that it trusts the longest header chain to be the real one, so if the network is eclipsed it may see a fake chain. The computation here is real: SHA-256 over hash pairs, and a three-level path for a block of eight transactions.'
  },
  plain: {
    ar: [
      "المحفظة الخفيفة (SPV) بتحل مشكلة عملية: مش معقول موبايل ينزّل كل البلوكات (مئات الجيجابايت). الحل: المحفظة بتنزّل رؤوس البلوكات بس (80 بايت لكل رأس)، وبتطلب من عقدة كاملة «مسار ميركل» يثبت إن معاملتك جوه بلوك معيّن. المسار ده شوية بصمات بتوصل بصمة معاملتك لجذر المعاملات اللي في الرأس.",
      "تخيّلها زي ما تتأكد إن اسمك في كشف كبير من غير ما تقرا الكشف كله: حد بيقولك «الصفحة 3، تحت كلمة كذا»، وتقارن الأرقام بالملخص اللي معاك. لو أي رقم غلط، الملخص مش هيطابق.",
      "في الشاشة بلوك فيه 8 معاملات، والبرنامج بيبني شجرة ميركل حقيقية بـSHA-256. بتختار المعاملة، فيحسب المسار: 3 بصمات بس (96 بايت) بدل 8 معاملات كاملة. التحقق بيعيد الدمج من بصمة معاملتك لحد الجذر ويقارن. فعّل «حرّف المعاملة»: بصمة الورقة بتتغيّر، فالناتج ما بيطابقش الجذر، والعدّاد بيقول «مرفوضة». لاحظ إن المحفظة ما شافتش باقي المعاملات ولا مرة.",
      "الفايدة خارج الدرس إنها بتوريك المقايضة بوضوح: SPV بتستبدل تحميل البلوكات بثقة في إن أطول سلسلة رؤوس هي الحقيقية. عشان كده هي مناسبة للموبايل، وأضعف من عقدة كاملة، ومحتاجة الحذر اللي شرحناه في محطة العزل."
    ],
    en: [
      "A light wallet, SPV, solves a practical problem: a phone cannot download every block, hundreds of gigabytes. The answer is that the wallet downloads headers only, 80 bytes each, and asks a full node for a Merkle path proving your transaction sits inside a given block. That path is a handful of digests connecting your transaction's digest to the transaction root carried in the header.",
      "Think of confirming your name appears in a very long register without reading the register. Someone tells you page three, under such and such a heading, and you compare the numbers against the summary you already hold. If any digit is wrong, the summary will not match.",
      "On screen a block holds eight transactions and the program builds a real SHA-256 Merkle tree. You pick a transaction and it computes the path: three digests, 96 bytes, instead of eight whole transactions. Verification recombines from your transaction's digest up to the root and compares. Switch on \"tamper with it\": the leaf digest changes, the result no longer matches the root, and the counter reads rejected. Note that the wallet never saw the other transactions at all.",
      "Beyond the lesson it makes the trade plain. SPV swaps downloading blocks for trusting that the longest header chain is the real one. That is what suits a phone, what makes it weaker than a full node, and what needs the care described in the eclipse station."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر المعاملة وشوف المسار بيتغيّر، بعدين حرّف معاملة وشوف التحقق بيفشل.',
    en: 'Change the transaction and watch the path change, then tamper with one and watch verification fail.'
  },
  task: { ar: 'تحقق من معاملة بمسار واحد من غير ما تشوف باقي البلوك.', en: 'Verify one transaction from a single path without seeing the rest of the block.' },
  schematic: false,
  source: { label: 'Bitcoin whitepaper §8 — Simplified Payment Verification', url: 'https://bitcoin.org/bitcoin.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var txids = [], pick = 3, tamper = false;
    for (var i = 0; i < 8; i++) txids.push(B.sha256hex(B.utf8('tx-' + (i + 1) + '-alice-bob-' + (100 + i))));
    var mRoot = api.metric({ label: { ar: 'جذر المعاملات', en: 'Tx root' } });
    var mVerdict = api.metric({ label: { ar: 'التحقق', en: 'Check' } });
    var mSize = api.metric({ label: { ar: 'حجم الإثبات', en: 'Proof size' }, unit: 'B' });

    api.ui.slider(api.panel, { label: { ar: 'المعاملة', en: 'Transaction' }, min: 0, max: 7, step: 1, value: 3, oninput: function (v) { pick = v; calc(); } });
    api.ui.toggle(api.panel, { label: { ar: 'حرّف المعاملة', en: 'Tamper with it' }, value: false, onLabel: { ar: 'محرّفة', en: 'tampered' }, offLabel: { ar: 'سليمة', en: 'clean' }, onchange: function (v) { tamper = v; calc(); } });

    function pair(a, b) { return B.sha256hex(B.concat(B.hexToBytes(a), B.hexToBytes(b))); }
    function levels(list) {
      var lv = [list.slice()], cur = list.slice();
      while (cur.length > 1) {
        var nx = [];
        for (var i = 0; i < cur.length; i += 2) nx.push(pair(cur[i], cur[i + 1]));
        lv.push(nx); cur = nx;
      }
      return lv;
    }

    function calc() {
      var lv = levels(txids);
      var root = lv[lv.length - 1][0];
      var path = [], idx = pick;
      for (var l = 0; l < lv.length - 1; l++) { path.push({ h: lv[l][idx ^ 1], left: (idx ^ 1) < idx }); idx >>= 1; }
      var leaf = tamper ? B.sha256hex(B.utf8('tx-forged')) : txids[pick];
      var h = leaf;
      path.forEach(function (p) { h = p.left ? pair(p.h, h) : pair(h, p.h); });
      var ok = h === root;
      mRoot.set(root.slice(0, 12) + '…');
      mVerdict.set(ok ? api.t('مثبتة', 'proven') : api.t('مرفوضة', 'rejected'));
      mSize.set(String(path.length * 32));
      draw(lv, root, path, ok);
    }

    function draw(lv, root, path, ok) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 34;
      var rev = lv.slice().reverse();
      var levelH = (h - 80) / rev.length;
      ctx.textAlign = 'center';
      rev.forEach(function (level, li) {
        var y = 34 + li * levelH;
        var gap = (w - padX * 2) / level.length;
        level.forEach(function (node, ni) {
          var x = padX + gap * ni + gap / 2;
          var onPath = li === rev.length - 1 ? ni === pick : (ni === (pick >> (rev.length - 1 - li)));
          ctx.beginPath(); ctx.arc(x, y, li === 0 ? 8 : 4, 0, Math.PI * 2);
          ctx.fillStyle = li === 0 ? '#ffce78' : (onPath ? '#78beff' : 'rgba(120,150,185,0.5)');
          ctx.fill();
        });
      });
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('جذر المعاملات فوق · 8 معاملات تحت', 'Tx root on top · 8 transactions below'), padX, 20);
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.font = '600 10.5px ui-monospace,monospace';
      ctx.fillStyle = ok ? '#5bd97a' : '#ef6472';
      ctx.fillText((ok ? 'proof valid' : 'proof invalid') + '  ·  ' + path.length + ' siblings × 32 B', padX, h - 30);
      ctx.restore();
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('الإثبات بيوصّل الورقة للجذر بـ ' + path.length + ' هاش بس، مش 8 معاملات.', 'The proof reaches the root with only ' + path.length + ' hashes, not 8 transactions.'), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> SPV بتستبدل تحميل البلوكات بثقة في أطول سلسلة رؤوس. خفيفة وسريعة، وأضعف من عقدة كاملة.',
      '<b>Takeaway:</b> SPV trades downloading blocks for trust in the longest header chain. Light and fast, and weaker than a full node.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
