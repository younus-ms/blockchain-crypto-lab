LAB.define({
  id: 'gas', num: 42, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16"/><path d="M4 21h12"/><path d="M14 8h3a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9"/></svg>',
  title: { ar: 'الغاز: فاتورة كل خطوة', en: 'Gas: the bill for every step' },
  subtitle: { ar: 'الغاز', en: 'Gas' },
  card: { ar: 'قارن تحويل بسيط، تحويل توكن، وعقد فيه تخزين: الغاز الفعلي وسبب الفرق.', en: 'Compare a plain transfer, a token transfer and a contract with storage: real gas and where the difference comes from.' },
  fact: {
    ar: 'كل معاملة بتدفع غاز أساسي 21000، زائد 4 لكل بايت صفر و16 لكل بايت غير صفر في البيانات، زائد تنفيذ الكود. أغلى تعليمة عادة هي SSTORE (تخزين جديد = 20000). عشان كده تحويل ETH بسيط 21000، وتحويل ERC-20 بيقرب من 50000، وعمليات معقدة بتوصل مئات الآلاف. الحساب هنا حقيقي بجدول غاز إيثريوم وبمفسّر EVM فعلي.',
    en: 'Every transaction pays 21000 intrinsic gas, plus 4 per zero byte and 16 per non-zero byte of data, plus execution. The expensive instruction is usually SSTORE (a new storage slot costs 20000). That is why a plain ETH transfer is 21000, an ERC-20 transfer lands near 50000, and complex calls reach hundreds of thousands. The computation here uses the real Ethereum gas table and an actual EVM interpreter.'
  },
  plain: {
    ar: [
      "الغاز هو وحدة قياس الشغل في إيثريوم، وكل معاملة بتدفع فاتورة ثابتة + فاتورة متغيّرة. الثابتة 21,000 غاز لأي معاملة، وبتزيد 4 لكل بايت صفر و16 لكل بايت غير صفر في البيانات المرفقة، وبعدها تنفيذ الكود بيتحاسب تعليمة بتعليمة. أغلى تعليمة عادة هي الكتابة في التخزين: 20,000 غاز لخانة جديدة، لأن القيمة دي بتتحفظ في حالة الشبكة للأبد.",
      "تخيّلها زي عداد تاكسي: فيه أجرة فتح العداد، وبعدها كل مشوار ليه تعريفة، والوقوف في إشارة (تخزين) أغلى من المشي. اللي بيفهم التعريفة بيخطط مشواره، واللي ما بيفهمهاش بيدفع زيادة.",
      "في الشاشة تلات حالات: تحويل بسيط (21,000 بالظبط، لأن مفيش بيانات ولا كود)، تحويل توكن (بيانات 68 بايت + تنفيذ، فيقرب من 50,000)، وتخزين جديد (تعليمة SSTORE لوحدها 20,000 + الغاز الأساسي، فيقرب من 43,000). الشريط بيفصل بين الغاز الأساسي وغاز التنفيذ، والعدّاد بيحسب التكلفة بالدولار بمعدل 30 gwei وسعر إيثريوم 3000 دولار — والرقمين دول مدخلات معلنة، مش حقائق ثابتة.",
      "الفايدة خارج الدرس إن الغاز هو اللي بيحوّل مورد محدود (مساحة البلوك وحساب الشبكة) لسعر سوقي. عشان كده بتشوف عقود بتتكلف سنتات وعقود بتتكلف مئات الدولارات، والفرق مش في «الجودة»، هو في عدد التعليمات وتعديلات التخزين."
    ],
    en: [
      "Gas is Ethereum's unit of work, and every transaction pays a fixed part plus a variable part. The fixed part is 21,000 gas for any transaction, raised by 4 for each zero byte and 16 for each non-zero byte of attached data, and then code execution is metered instruction by instruction. The expensive instruction is usually the storage write: 20,000 gas for a fresh slot, because that value is kept in the network's state forever.",
      "Think of a taxi meter. There is a charge for starting the meter, then a tariff for each stretch of the journey, and waiting at a light costs more per minute than driving. Someone who knows the tariff plans the trip; someone who does not pays extra.",
      "The screen shows three cases: a plain transfer at exactly 21,000, since there is no data and no code; a token transfer with 68 bytes of data plus execution, landing near 50,000; and a fresh storage write where SSTORE alone is 20,000 on top of the intrinsic charge, landing near 43,000. The bar separates intrinsic gas from execution gas, and the counter prices the total in dollars at 30 gwei with ether at 3,000 dollars, both declared inputs rather than fixed truths.",
      "Beyond the lesson, gas is what turns a scarce resource, block space and network computation, into a market price. That is why some contracts cost cents and others cost hundreds of dollars, and the difference is not quality: it is the number of instructions and the storage writes."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اختار «تخزين جديد» وشوف الغاز بيقفز 20000 مرة واحدة.',
    en: '<b>Try this:</b> pick "new storage" and watch gas jump by 20000 at once.'
  },
  schematic: false,
  source: { label: 'Ethereum Yellow Paper — gas costs (Gtx, Gsset, Gsreset)', url: 'https://ethereum.github.io/yellowpaper/paper.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var B = window.BCL;
    var kind = 'transfer';
    var mTotal = api.metric({ label: { ar: 'إجمالي الغاز', en: 'Total gas' } });
    var mBase = api.metric({ label: { ar: 'الأساسي', en: 'Intrinsic' } });
    var mExec = api.metric({ label: { ar: 'التنفيذ', en: 'Execution' } });
    var mUSD = api.metric({ label: { ar: 'التكلفة (30 gwei)', en: 'Cost @30 gwei' }, unit: 'USD' });

    api.ui.segmented(api.panel, {
      label: { ar: 'نوع العملية', en: 'Operation' },
      options: [
        { value: 'transfer', label: { ar: 'تحويل بسيط', en: 'plain transfer' } },
        { value: 'token', label: { ar: 'تحويل توكن', en: 'token transfer' } },
        { value: 'storage', label: { ar: 'تخزين جديد', en: 'new storage' } }
      ],
      value: 'transfer', onchange: function (v) { kind = v; render(); }
    });

    var cases = {
      transfer: { data: '', code: '', label: '21,000' },
      token: { data: 'a9059cbb' + '0'.repeat(24) + 'b'.repeat(40) + '0'.repeat(48) + '3e8', code: '', label: '~50k' },
      storage: { data: '', code: B.EVM.assemble('PUSH1 7\nPUSH1 0\nSSTORE\nSTOP'), label: '~43k' }
    };

    function render() {
      var c = cases[kind];
      var intrinsic = B.EVM.intrinsicGas(B.hexToBytes(c.data), false);
      var res = c.code.length ? B.EVM.run({ code: c.code, gas: 200000, calldata: c.data, storage: {} }) : { gasUsed: 0, ok: true };
      var exec = res.gasUsed;
      var total = intrinsic + exec;
      mTotal.set(api.fmt(total));
      mBase.set(api.fmt(intrinsic));
      mExec.set(api.fmt(exec));
      var gwei = 30, ethPrice = 3000;
      mUSD.set('$' + (total * gwei * 1e-9 * ethPrice).toFixed(2));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, y = 50, bw = w - padX * 2, bh = 30;
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(padX, y, bw, bh);
      var baseW = bw * intrinsic / Math.max(total, 1);
      ctx.fillStyle = '#37d6c2';
      ctx.fillRect(padX, y, baseW, bh);
      ctx.fillStyle = '#f0b429';
      ctx.fillRect(padX + baseW, y, bw - baseW, bh);
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#37d6c2';
      ctx.fillText(api.t('أساسي ' + api.fmt(intrinsic), 'intrinsic ' + api.fmt(intrinsic)), padX, y - 10);
      ctx.fillStyle = '#f0b429';
      ctx.textAlign = 'right';
      ctx.fillText(api.t('تنفيذ ' + api.fmt(exec), 'execution ' + api.fmt(exec)), padX + bw, y - 10);
      ctx.textAlign = 'left';
      ctx.font = '700 26px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = '#eaf1fa';
      ctx.fillText(api.fmt(total) + ' gas', padX, y + 78);
      ctx.font = '500 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('تحويل بسيط = 21000 بالظبط. كل بايت بيانات غير صفري +16. تخزين جديد +20000.',
        'Plain transfer = exactly 21000. Each non-zero data byte +16. A new storage slot +20000.'), padX, y + 108);
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('السعر محسوب بمعدل 30 gwei وسعر ETH = 3000 دولار (مدخلات معلنة).', 'Price computed at 30 gwei and ETH = $3000 (declared inputs).'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الغاز بيحوّل الموارد المحدودة لسعر. التخزين أغلى من الحساب لأن حالته بتتحفظ للأبد — وده اللي بيمنع إغراق الشبكة.',
      '<b>Takeaway:</b> Gas prices scarce resources. Storage costs more than computation because its state is kept forever, and that is what keeps the network from being flooded.'));

    render();
    st.onDraw(function () { render(); });
  }
});
