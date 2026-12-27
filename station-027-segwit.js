LAB.define({
  id: 'segwit', num: 27, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 12h4l2-6 3 12 2-6h7"/></svg>',
  title: { ar: 'SegWit: الوزن بدل الحجم', en: 'SegWit: weight instead of size' },
  subtitle: { ar: 'الوزن', en: 'Weight' },
  card: { ar: 'حرّك عدد الشهود وشوف الوزن والـvsize والرسوم بتتغيّر، والـtxid بيفضل ثابت.', en: 'Move the witness size and watch weight, vsize and fee change while the txid stays put.' },
  fact: {
    ar: 'SegWit نقل التوقيعات (الشهود) لخانة منفصلة، وحدّد الوزن: بايت البيانات الأساسية = 4 وحدات وزن، وبايت الشهود = 1. الحد الأقصى للبلوك 4 مليون وحدة وزن = 1 ميجابايت × 4. الـtxid بيتحسب على البيانات الأساسية بس (من غير الشهود)، فالتوقيع ما يقدرش يغيّر هوية المعاملة. الرسوم بتتحسب على الـvsize = الوزن ÷ 4.',
    en: 'SegWit moved signatures (the witness) to a separate field and defined weight: a byte of base data is 4 weight units, a witness byte is 1. The block limit is 4 million weight units, i.e. 1 MB × 4. The txid is computed over base data only (no witness), so a signature can no longer change a transaction\'s identity. Fees are charged on vsize = weight ÷ 4.'
  },
  plain: {
    ar: [
      "المشكلة اللي حلّها SegWit كانت إن التوقيعات (اللي بتثبت ملكية العملة) كانت جزء من البايتات اللي بيتحسب عليها الـtxid، فكانت قابلة للتغيير من غير إذنك. الحل: فصل التوقيعات في خانة منفصلة اسمها «الشهود» (witness)، وحساب الـtxid على البيانات الأساسية بس. وبما إن التوقيع بقى أحيانًا جزء كبير من حجم المعاملة، اتعمل مقياس جديد اسمه «الوزن»: بايت البيانات الأساسية = 4 وحدات وزن، وبايت الشهود = وحدة واحدة، والحد الأقصى للبلوك 4 مليون وحدة وزن.",
      "تخيّلها زي ما تفصل الفاتورة عن إيصال الدفع: الإيصال بيتحط في جيب تاني، فلو اتغيّر شكله أو اتزوّدت عليه حاجة، رقم الفاتورة نفسه ما بيتغيّرش.",
      "في الشاشة: البيانات الأساسية مفترضة 82 بايت، والوزن = 82 × 4 + عدد بايتات الشهود اللي بتحدده بالمنزلق. الـvsize (الحجم اللي بتتحاسب عليه) = الوزن ÷ 4 مقرّبًا لأعلى، والرسوم = الـvsize × معدل الرسوم لكل بايت. جرّب تحرّك الشهود من صفر لـ400: الوزن بيزيد بمقدار كل بايت، والـvsize بيزيد بحوالي ربع العدد، والرسوم بتزيد معاه — لكن الـtxid اللي تحت ما بيتغيّرش، لأنه بيتحسب على البيانات الأساسية بس. المعادلات مكتوبة سطر سطر تحت الشريط، والشريط نفسه بيقارن وزن معاملتك بحد البلوك.",
      "الفايدة خارج الدرس إن الفصل بين «البيانات» و«الإثبات» حل مشكلتين مرة واحدة: ثبّت هوية المعاملة، وسمح بسعة أكبر بنفس الأمان، لأنه خلى التوقيعات تتكلف ربع تكلفة البيانات العادية في حدود البلوك."
    ],
    en: [
      "The problem SegWit solved was that signatures, the proof of who owns a coin, were part of the bytes the txid was computed over, which made them changeable without your permission. The fix separates signatures into their own field called the witness and computes the txid over base data only. Since a signature can be a large share of a transaction, a new measure came with it: weight, where a byte of base data is four weight units and a witness byte is one, and a block may hold at most four million weight units.",
      "Think of separating the invoice from the proof of payment. The receipt goes into a different pocket, so if its shape changes or something is added to it, the invoice number does not move.",
      "On screen the base data is assumed to be 82 bytes, and weight is 82 × 4 plus the witness bytes you set with the slider. The vsize, the size you are billed for, is weight divided by four rounded up, and the fee is vsize times the rate per byte. Move the witness from zero to four hundred: weight rises by each byte, vsize rises by about a quarter of that, and the fee follows, while the txid underneath does not move because it is computed over base data only. The arithmetic is written out line by line below the bar, and the bar itself compares your transaction's weight against the block limit.",
      "Beyond the lesson, separating data from proof solved two problems at once. It fixed transaction identity, and it allowed more capacity at the same security by making signatures cost a quarter of what ordinary data costs against the block limit."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد الشهود: الـvsize يكبر والرسوم تزيد، والـtxid زي ما هو.',
    en: '<b>Try this:</b> grow the witness: vsize and fee rise, the txid does not move.'
  },
  schematic: false,
  source: { label: 'BIP-141 — Segregated Witness (weight and vsize)', url: 'https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var B = window.BCL;
    var witnessBytes = 107, feeRate = 20;
    var mW = api.metric({ label: { ar: 'الوزن', en: 'Weight' }, unit: 'WU' });
    var mV = api.metric({ label: { ar: 'vsize', en: 'vsize' }, unit: 'vB' });
    var mFee = api.metric({ label: { ar: 'الرسوم', en: 'Fee' }, unit: 'sats' });
    var mTxid = api.metric({ label: { ar: 'txid', en: 'txid' } });

    api.ui.slider(api.panel, { label: { ar: 'حجم الشهود (بايت)', en: 'Witness size (bytes)' }, min: 0, max: 400, step: 1, value: witnessBytes,
      format: function (v) { return String(v); }, oninput: function (v) { witnessBytes = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'معدل الرسوم (سات/vB)', en: 'Fee rate (sat/vB)' }, min: 1, max: 100, step: 1, value: feeRate,
      format: function (v) { return String(v); }, oninput: function (v) { feeRate = v; render(); } });

    function render() {
      var base = 82; // بايت البيانات الأساسية (تقديري لمعاملة بمدخل واحد ومخرجين)
      var weight = base * 4 + witnessBytes;
      var vsize = Math.ceil(weight / 4);
      var fee = vsize * feeRate;
      var txid = B.bytesToHex(B.sha256d(B.utf8('base:' + base)));
      mW.set(api.fmt(weight));
      mV.set(String(vsize));
      mFee.set(api.fmt(fee));
      mTxid.set(txid.slice(0, 10) + '…');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, y = 40, total = 4e6;
      // شريط الوزن مقابل حد البلوك
      var bw = w - padX * 2;
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(padX, y, bw, 22);
      var baseW = base * 4, witW = witnessBytes;
      ctx.fillStyle = '#37d6c2';
      ctx.fillRect(padX, y, bw * baseW / total, 22);
      ctx.fillStyle = '#9a8cf8';
      ctx.fillRect(padX + bw * baseW / total, y, bw * witW / total, 22);
      ctx.strokeStyle = '#24374f'; ctx.strokeRect(padX, y, bw, 22);
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('وزن المعاملة مقابل حد البلوك (4 مليون وحدة وزن)', 'transaction weight against the block limit (4M WU)'), padX, y - 8);

      // معادلات
      var lines = [
        'weight = 82 × 4 + ' + witnessBytes + ' = ' + api.fmt(weight) + ' WU',
        'vsize  = ceil(' + api.fmt(weight) + ' / 4) = ' + vsize + ' vB',
        'fee    = ' + vsize + ' × ' + feeRate + ' = ' + api.fmt(fee) + ' sats',
        'txid   = SHA256d(base only) = ' + txid.slice(0, 16) + '…'
      ];
      ctx.font = '500 11px ui-monospace,Menlo,Consolas,monospace';
      lines.forEach(function (l, i) {
        ctx.fillStyle = i === 3 ? '#f0b429' : 'rgba(200,215,235,0.92)';
        ctx.fillText(l, padX, 100 + i * 22);
      });
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('الشهود بيأثّر في الوزن والرسوم، ومش بيأثّر في الـtxid — وده اللي قفل قابلية التغيير.',
        'The witness affects weight and fee, not the txid — which is what closed malleability.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الفصل بين «البيانات» و«الإثبات» خلّى هوية المعاملة ثابتة، وسمح بحد بلوك بالوزن بدل الحجم — أي سعة أكبر بنفس الأمان.',
      '<b>Takeaway:</b> Separating "data" from "proof" fixed transaction identity and allowed a weight-based block limit: more capacity at the same security.'));

    render();
    st.onDraw(function () { render(); });
  }
});
