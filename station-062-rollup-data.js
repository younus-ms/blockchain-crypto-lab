LAB.define({
  id: 'rollup-data-cost', num: 62, category: 'scaling',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="4" width="18" height="5" rx="1"/><rect x="3" y="15" width="18" height="5" rx="1"/><path d="M12 9v6"/></svg>',
  title: { ar: 'الرول أب: كلفة البيانات على L1', en: 'Rollups: the cost of L1 data' },
  subtitle: { ar: 'التوسّع', en: 'Scaling' },
  card: { ar: 'كل معاملة على L2 لازم بياناتها توصل L1. احسب الكلفة بالـ calldata مقابل blobs لكل معاملة.', en: 'Every L2 transaction must get its data to L1. Compute the cost per transaction with calldata versus blobs.' },
  fact: {
    ar: 'الرول أب بيشغّل التنفيذ بره L1، لكنه بينشر بيانات المعاملات على L1 عشان أي حد يقدر يعيد بناء الحالة. البيانات دي هي أغلب الكلفة. الـ calldata بتتكلف 16 غاز لكل بايت غير صفري، والـ blobs (EIP-4844) ليها سوق رسوم منفصل: blob واحدة 131,072 بايت و131,072 غاز blob. الأرقام هنا محسوبة من الغاز والسعر اللي في المنزلقات، مش أرقام محفوظة.',
    en: 'A rollup executes off L1 but publishes transaction data on L1 so anyone can rebuild the state. That data is most of the cost. Calldata costs 16 gas per non-zero byte, while blobs (EIP-4844) have a separate fee market: one blob is 131,072 bytes and 131,072 blob gas. The numbers here are computed from the gas and price on the sliders, not stored figures.'
  },
  plain: {
    ar: [
      "الرول أب بيشغّل المعاملات بره الشبكة الرئيسية (L1)، لكنه بينشر بياناتها على L1 عشان أي حد يقدر يعيد بناء الحالة ويتحقق. البيانات دي هي أغلب التكلفة، مش الحساب. الطريقة القديمة كانت تحط البيانات في calldata، واللي بيتحاسب 16 غاز لكل بايت غير صفري. طريقة EIP-4844 حطت البيانات في «blobs»: مساحة أكبر بسعر سوق منفصل، وكل blob سعتها 131,072 بايت وبتتحاسب 131,072 غاز blob.",
      "تخيّلها زي البريد: التكلفة على الوزن، فاللي بيبعت تقرير طويل بيدفع كتير. الـblob زي شحنة مجمّعة بتتبعت في كونتينر: نفس الورق، بس سعر الكيلو أرخص لأنها في مسار مخصص.",
      "في الشاشة بتحدد حجم المعاملة بالبايت (افتراضي 120)، وسعر غاز التنفيذ (20 gwei)، وسعر غاز الـblob (1 gwei). البرنامج بيحسب كلفة المعاملة في الحالة الأولى = الحجم × 16 × السعر. وفي حالة الـblob: بيجمع حجم الدفعة (1000 معاملة)، ويقسم على 131,072 عشان يعرف كام بلوب محتاج، ويضرب في غاز البلوب وسعره، ويقسم على عدد المعاملات. النتيجة: الكلفة لكل معاملة بتنزل من آلاف الوحدات لعشرات، والعدّاد بيوري الفرق (مثلًا 160×).",
      "الفايدة خارج الدرس إن ده يفسّر ليه رسوم L2 بتتراجع فجأة لما شبكة البيانات ترخص، وليه بتطلع لما تزحم. التوسّع الحقيقي مش في سرعة التنفيذ — هو في رخص البيانات."
    ],
    en: [
      "A rollup runs transactions off the main chain but publishes their data on L1 so that anyone can rebuild the state and check it. That data, not the computation, is most of the cost. The older approach put it in calldata, charged at 16 gas per non-zero byte. EIP-4844 put it into blobs: more space at a separate market price, where one blob holds 131,072 bytes and is charged 131,072 blob gas.",
      "Think of postage. The price is by weight, so a long report costs more to send. A blob is like a consolidated shipment in a container: the same paper, at a lower price per kilo because it travels on a dedicated lane.",
      "On screen you set the transaction size in bytes, defaulting to 120, the execution gas price at 20 gwei, and the blob gas price at 1 gwei. The program computes the first case as size × 16 × price. For blobs it totals the batch of a thousand transactions, divides by 131,072 to find how many blobs are needed, multiplies by blob gas and its price, and divides by the transaction count. The result is a per-transaction cost falling from thousands of units to tens, with the counter showing the gap, often a hundredfold.",
      "Beyond the lesson this explains why L2 fees drop sharply when data space gets cheap and rise when it fills. Real scaling is not faster execution, it is cheaper data."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر سعر غاز الـ blob وشوف الكلفة لكل معاملة بتتغيّر إزاي مقابل الـ calldata.',
    en: 'Change the blob gas price and watch the per-transaction cost move against calldata.'
  },
  task: { ar: 'احسب كلفة المعاملة الواحدة في الحالتين وقارن.', en: 'Compute the per-transaction cost in both cases and compare.' },
  schematic: false,
  source: { label: 'EIP-4844: Shard Blob Transactions', url: 'https://eips.ethereum.org/EIPS/eip-4844' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var txSize = 120, txPerBatch = 1000, calldataPrice = 20, blobPrice = 1;
    var mCal = api.metric({ label: { ar: 'كلفة/معاملة (calldata)', en: 'Cost/tx (calldata)' }, unit: 'gwei' });
    var mBlob = api.metric({ label: { ar: 'كلفة/معاملة (blob)', en: 'Cost/tx (blob)' }, unit: 'gwei' });
    var mRatio = api.metric({ label: { ar: 'الفرق', en: 'Ratio' }, unit: '×' });

    api.ui.slider(api.panel, { label: { ar: 'حجم المعاملة (بايت)', en: 'Tx size (bytes)' }, min: 40, max: 300, step: 10, value: 120, oninput: function (v) { txSize = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'سعر غاز التنفيذ (gwei)', en: 'Execution gas price (gwei)' }, min: 1, max: 60, step: 1, value: 20, oninput: function (v) { calldataPrice = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'سعر غاز الـ blob (gwei)', en: 'Blob gas price (gwei)' }, min: 1, max: 20, step: 1, value: 1, oninput: function (v) { blobPrice = v; calc(); } });

    function calc() {
      // calldata: 16 غاز لكل بايت + 21000 غاز أساسي للمعاملة (تقريب مهمل هنا لكل معاملة داخل الدفعة)
      var calGas = txSize * 16;
      var calCost = calGas * calldataPrice;
      // blob: كل بلوب 131072 بايت و131072 غاز blob؛ دفعة من txPerBatch معاملة
      var bytesTotal = txSize * txPerBatch;
      var blobs = Math.ceil(bytesTotal / 131072);
      var blobGas = blobs * 131072;
      var blobCostWei = blobGas * blobPrice;
      var blobCostPerTx = blobCostWei / txPerBatch;
      mCal.set(calCost.toFixed(0));
      mBlob.set(blobCostPerTx.toFixed(2));
      mRatio.set((calCost / blobCostPerTx).toFixed(1));
      draw(calCost, blobCostPerTx, blobs, bytesTotal);
    }

    function draw(calCost, blobCostPerTx, blobs, bytesTotal) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الدفعة: ' + txPerBatch + ' معاملة × ' + txSize + ' بايت = ' + bytesTotal.toLocaleString('en-US') + ' بايت', 'Batch: ' + txPerBatch + ' txs × ' + txSize + ' bytes = ' + bytesTotal.toLocaleString('en-US') + ' bytes'), padX, 24);
      var baseY = h - 60, maxH = h - 120;
      var maxC = Math.max(calCost, blobCostPerTx);
      [[api.t('calldata', 'calldata'), calCost, '#ffce78'], [api.t('blob (EIP-4844)', 'blob (EIP-4844)'), blobCostPerTx, '#5bd97a']].forEach(function (b, i) {
        var bh = Math.max(2, (b[1] / maxC) * maxH);
        var x = padX + 60 + i * 220;
        ctx.fillStyle = b[2];
        ctx.globalAlpha = 0.8;
        ctx.fillRect(x, baseY - bh, 110, bh);
        ctx.globalAlpha = 1;
        ctx.font = '600 10.5px ui-monospace,monospace';
        ctx.fillStyle = '#cfe0f5';
        ctx.fillText(b[1] >= 100 ? Math.round(b[1]).toLocaleString('en-US') : b[1].toFixed(2), x, baseY - bh - 8);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(b[0], x, baseY + 16);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.9)';
      ctx.fillText(api.t('البلوبات المطلوبة للدفعة: ' + blobs + ' (كل بلوب 131,072 بايت)', 'Blobs needed for the batch: ' + blobs + ' (each 131,072 bytes)'), padX, baseY + 44);
      ctx.fillText(api.t('الكلفة بوحدة gwei لكل معاملة', 'Cost in gwei per transaction'), padX, h - 20);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التوسّع الحقيقي في الرول أب جاي من رخص البيانات، مش من سرعة التنفيذ. لو البيانات غليت، المعاملة على L2 بتغلى معاها.',
      '<b>Takeaway:</b> Real rollup scaling comes from cheap data, not faster execution. When data gets expensive, the L2 transaction gets expensive with it.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
