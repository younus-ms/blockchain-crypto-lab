LAB.define({
  id: 'merkle-proof-size', num: 4, category: 'foundations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20V9M10 20V4M16 20v-7M22 20v-4"/></svg>',
  title: { ar: 'حجم الإثبات: لوغاريتم بدل كل حاجة', en: 'Proof size: a logarithm instead of everything' },
  subtitle: { ar: 'ميركل', en: 'Merkle' },
  card: { ar: 'زود عدد المعاملات في البلوك، وشوف إثبات الورقة بيكبر خطوة واحدة كل ما العدد يتضاعف.', en: 'Add transactions to the block and watch the proof grow by one hash each time the count doubles.' },
  fact: {
    ar: 'مع n معاملة في شجرة ميركل، إثبات ورقة واحدة محتاج log₂(n) بصمة بالظبط. 8 معاملات = 3 بصمات، 4096 معاملة = 12 بصمة، مليون معاملة = 20 بصمة. مقارنة بإنك تبعت كل المعاملات: الفرق مش خطي، هو فرق في النوع. الحساب هنا: كل بصمة 32 بايت، وطول الإثبات = log₂(n) مقرّبًا لأعلى.',
    en: 'With n transactions in a Merkle tree, one leaf proof needs exactly log₂(n) hashes: 8 transactions = 3 hashes, 4096 = 12, a million = 20. Compare that with shipping every transaction: the difference is not a constant factor, it is a different shape. Here each hash is 32 bytes and the proof length is ⌈log₂(n)⌉.'
  },
  plain: {
    ar: [
      "هنا بنقيس الفايدة بالأرقام: الإثبات في شجرة ميركل بيكبر ببطء شديد مع عدد المعاملات. السبب إن الإثبات بياخد بصمة واحدة من كل طبقة، وعدد الطبقات هو عدد المرات اللي بتضرب فيها 2 لحد ما توصل لعدد المعاملات. يعني لو ضاعفت المعاملات، الإثبات بيزيد بصمة واحدة بس. الحاجة اللي بتكبر بسرعة رهيبة هي إنك تبعت كل المعاملات، ودي بتزيد بنفس عدد المعاملات.",
      "تخيّلها زي ما تدور على اسم في دليل تليفونات ورقي: إنت ما بتقراش الدليل صفحة صفحة، بتفتح في النص وتقرر النص اللي فيه الاسم ده فوق ولا تحت، وتعيد نفس الحركة. كل ما الدليل يتضاعف حجمه، بتزيد خطوة واحدة بس في البحث. ده الفرق بين «شغل بيزيد مع الحجم» و«شغل بيزيد مع لوغاريتم الحجم».",
      "في الشاشة المنزلق بيحرّك الأس: القيمة 2^س معناها عدد المعاملات، وطول الإثبات = س بصمة بالظبط، وكل بصمة 32 بايت. عند 8 معاملات (2^3) الإثبات 3 بصمات = 96 بايت، وكل المعاملات 8 × 32 = 256 بايت. عند 1,048,576 معاملة (2^20) الإثبات 20 بصمة = 640 بايت، وكل المعاملات 32 ميجابايت. العدّاد الأخير بيقسم الاتنين ويطلع النسبة، والعمودين مرسومين بمقياس لوغاريتمي عشان الفرق الضخم يبان في نفس الصورة.",
      "الفايدة العملية إن محفظة خفيفة على موبايل بلا مساحة ولا إنترنت سريع تقدر تتأكد من معاملتك في مليون معاملة بحجم رسالة واتساب تقريبًا، بدل ما تنزّل البلوك كله."
    ],
    en: [
      "This station puts a number on the saving. A Merkle proof grows very slowly with the number of transactions, because it takes one digest per level, and the number of levels is the number of times you double before reaching the transaction count. Double the transactions and the proof grows by a single digest. What grows ferociously is sending every transaction, which rises in step with the count itself.",
      "Think of looking up a name in a printed phone book. You do not read page after page; you open the middle, decide whether the name falls above or below, and repeat. Each time the book doubles in size, the lookup costs one more step. That is the difference between work that grows with the size and work that grows with the logarithm of the size.",
      "On screen the slider moves the exponent. A value of 2^x is the transaction count, the proof length is exactly x digests, and each digest is 32 bytes. At eight transactions (2^3) the proof is three digests, 96 bytes, against 8 × 32 = 256 bytes for the full list. At 1,048,576 transactions (2^20) the proof is twenty digests, 640 bytes, against 32 MB for the list. The last counter divides one by the other to give the ratio, and the two bars are drawn on a log scale so a gap that large still fits in one picture.",
      "The practical consequence is that a light wallet on a phone, with no storage to spare and a slow connection, can confirm your transaction among a million others using roughly the payload of a WhatsApp message instead of downloading the block."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك المنزلق على 1,048,576 معاملة: الإثبات 20 بصمة بس (640 بايت) مقابل 32 ميجابايت لكل المعاملات.',
    en: '<b>Try this:</b> slide to 1,048,576 transactions: the proof is 20 hashes (640 bytes) against 32 MB for the full list.'
  },
  schematic: false,
  source: { label: 'Bitcoin BIP-37 / SPV: merkle branch verification', url: 'https://github.com/bitcoin/bips/blob/master/bip-0037.mediawiki' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    st.onDraw(function () { render(); });
    var exp = 3; // 2^3 = 8 معاملة

    var mProof = api.metric({ label: { ar: 'طول الإثبات', en: 'Proof' }, unit: 'hashes' });
    var mBytes = api.metric({ label: { ar: 'حجم الإثبات', en: 'Proof size' }, unit: 'bytes' });
    var mAll = api.metric({ label: { ar: 'كل المعاملات', en: 'All transactions' }, unit: 'bytes' });
    var mSave = api.metric({ label: { ar: 'النسبة', en: 'Ratio' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عدد المعاملات (2^س)', en: 'Transactions (2^x)' }, min: 1, max: 20, step: 1, value: exp,
      format: function (v) { return '2^' + v + ' = ' + api.fmt(Math.pow(2, v)); },
      oninput: function (v) { exp = v; render(); }
    });

    function render() {
      var n = Math.pow(2, exp);
      var proofHashes = exp;
      var proofBytes = proofHashes * 32;
      var allBytes = n * 32;
      mProof.set(String(proofHashes));
      mBytes.set(api.fmt(proofBytes));
      mAll.set(allBytes >= 1024 * 1024 ? (allBytes / 1048576).toFixed(1) + ' MB' : api.fmt(allBytes));
      mSave.set(api.fmt(Math.round(allBytes / proofBytes)) + '×');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 40, top = 34, bottom = h - 46;
      // عمودين بمقياس لوغاريتمي للطول (بايت)
      function bar(x, label, bytes, color) {
        var frac = Math.log10(Math.max(1, bytes)) / Math.log10(Math.max(allBytes, 64));
        var bh = (bottom - top) * Math.min(1, frac);
        ctx.fillStyle = color + '22';
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        var bw = Math.min(90, w * 0.14);
        if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x - bw / 2, bottom - bh, bw, bh, 8); ctx.fill(); ctx.stroke(); }
        else { ctx.fillRect(x - bw / 2, bottom - bh, bw, bh); ctx.strokeRect(x - bw / 2, bottom - bh, bw, bh); }
        ctx.textAlign = 'center';
        ctx.font = '700 12px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = color;
        ctx.fillText('\u2066' + (bytes >= 1048576 ? (bytes / 1048576).toFixed(1) + ' MB' : api.fmt(bytes) + ' B') + '\u2069', x, bottom - bh - 8);
        ctx.font = '500 11px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(label, x, bottom + 18);
      }
      bar(w * 0.34, api.t('إثبات ورقة واحدة', 'one leaf proof'), proofBytes, '#37d6c2');
      bar(w * 0.66, api.t('إرسال كل المعاملات', 'send every transaction'), allBytes, '#f7b23f');

      ctx.textAlign = 'left';
      ctx.font = '500 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.9)';
      ctx.fillText(api.t('العمود مرسوم بمقياس لوغاريتمي عشان الاتنين يبانوا.', 'Bars use a log scale so both fit.'), padX, h - 10);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ده السبب إن محفظة خفيفة تقدر تتأكد إن معاملتك جوه بلوك وهي مش محمّلة البلوك كله: 20 بصمة تكفي لمليون معاملة.',
      '<b>Takeaway:</b> This is why a light wallet can confirm your transaction is in a block without holding the block: 20 hashes are enough for a million transactions.'));

    render();
  }
});
