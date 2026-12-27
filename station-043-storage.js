LAB.define({
  id: 'storage', num: 43, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>',
  title: { ar: 'التخزين: أغلى بايت في الشبكة', en: 'Storage: the most expensive byte on the chain' },
  subtitle: { ar: 'الحالة', en: 'State' },
  card: { ar: 'اكتب وامسح قيم في نفس الخانة وشوف الغاز والاسترداد (refund) بيتحسبوا إزاي.', en: 'Write and clear values in the same slot and watch gas and refunds being counted.' },
  fact: {
    ar: 'كل خانة تخزين (32 بايت) بتتحفظ في حالة الشبكة للأبد. القواعد: كتابة قيمة جديدة من صفر = 20000، تغيير قيمة موجودة = 2900، مسح قيمة = 2900 مع استرداد 4800، وإعادة الكتابة لنفس القيمة = 100 فقط. الاسترداد محدود بـ1/5 من الغاز المستخدم (EIP-3529). الحساب هنا حقيقي بمفسّر EVM.',
    en: 'Every storage slot (32 bytes) lives in the network state forever. The rules: writing a new value from zero costs 20000, changing an existing value 2900, clearing a value 2900 with a 4800 refund, and rewriting the same value only 100. The refund is capped at one fifth of gas used (EIP-3529). The computation here is real EVM execution.'
  },
  plain: {
    ar: [
      "التخزين في EVM مش زي ذاكرة الكمبيوتر: كل خانة (32 بايت) بتتحفظ في حالة الشبكة للأبد، وكل عقدة لازم تحتفظ بيها. عشان كده سعره مختلف تمامًا: كتابة قيمة جديدة من صفر بتكلف 20,000 غاز، تغيير قيمة موجودة 2,900، مسح قيمة (إرجاعها لصفر) 2,900 مع استرداد 4,800، وإعادة كتابة نفس القيمة الموجودة بتكلفة 100 بس. الاسترداد ده محدود بخُمس الغاز المستخدم (كان النص قبل EIP-3529).",
      "تخيّلها زي درج في مخزن دائم: أول مرة تحجز الدرج بتدفع تأمين غالي، وتغيير المحتوى أرخص، ولما تفضّي الدرج وتسيب حد تاني يستخدمه بيرجعلك جزء من التأمين. المكان نفسه هو اللي غالي، مش الحركة.",
      "في الشاشة أربع أزرار: اكتب 1 (خانة جديدة)، اكتب 2 (تغيير)، امسح (صفر)، وإعادة. كل ضغطة بتنفّذ تعليمة SSTORE حقيقية على مفسّر EVM، والسجل بيعرض غاز كل عملية والاسترداد اللي حصل. العدّاد «الإجمالي» بيحسب الغاز المدفوع ناقص الاستردادات، والعدّاد «قيمة الخانة» بيوري القيمة الحالية. جرّب: اكتب 1 (20,000)، اكتب 2 (2,900)، امسح (2,900 مع استرداد 4,800)، فالصافي بيقل بشكل ملحوظ.",
      "الفايدة خارج الدرس إن ده السبب في أن العقود بتتعلم «تجميع» (batching) وتقليل الكتابات: كل كتابة تخزين بتتسجل في تاريخ الشبكة للأبد، والمساحة دي بتتضاف على كل عقدة جديدة للأبد. عشان كده كمان في حوافز للتنظيف."
    ],
    en: [
      "EVM storage is not like computer memory. Each slot of 32 bytes is kept in the network state forever, and every node must hold it. That is why its price is different in kind: writing a fresh value from zero costs 20,000 gas, changing an existing value 2,900, clearing a value back to zero 2,900 with a 4,800 refund, and rewriting the value already there only 100. The refund is capped at a fifth of the gas used, which EIP-3529 lowered from one half.",
      "Think of a drawer in a permanent warehouse. Renting the drawer the first time costs a heavy deposit, changing its contents is cheaper, and when you empty it and free it for someone else part of the deposit comes back. It is the space that is expensive, not the movement.",
      "The screen offers four buttons: write 1 (a fresh slot), write 2 (a change), clear to zero, and reset. Each press executes a real SSTORE on an EVM interpreter, and the log shows each operation's gas and any refund. The cumulative counter reports gas paid minus refunds, and the slot-value counter shows the current contents. Try the sequence: write 1 costs 20,000, write 2 costs 2,900, clearing costs 2,900 and refunds 4,800, and the net drops noticeably.",
      "Beyond the lesson, this is why contracts learn to batch work and avoid writes. Every storage write is recorded in the chain's history forever and adds to what every future node must hold, which is also why clearing state is rewarded."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اكتب 1 ثم امسح: الغاز بيتحسب ثم الاسترداد بيرجّع جزء منه. شوف الصافي.',
    en: '<b>Try this:</b> write 1 then clear it: gas is charged and a refund returns part of it. Watch the net.'
  },
  schematic: false,
  source: { label: 'EIP-2200 / EIP-3529 — SSTORE net gas metering and refund cap', url: 'https://eips.ethereum.org/EIPS/eip-3529' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var B = window.BCL;
    var history = [];
    var storage = {};
    var mLast = api.metric({ label: { ar: 'غاز آخر عملية', en: 'Last op gas' } });
    var mRefund = api.metric({ label: { ar: 'استرداد', en: 'Refund' } });
    var mTotal = api.metric({ label: { ar: 'الإجمالي', en: 'Cumulative' } });
    var mVal = api.metric({ label: { ar: 'قيمة الخانة', en: 'Slot value' } });
    var totalGas = 0, totalRefund = 0;

    function op(value) {
      var code = B.EVM.assemble('PUSH1 ' + value + '\nPUSH1 0\nSSTORE\nSTOP');
      var res = B.EVM.run({ code: code, gas: 100000, storage: storage, originalStorage: {} });
      totalGas += res.gasUsed;
      totalRefund += res.refund || 0;
      history.push({ value: value, gas: res.gasUsed, refund: res.refund || 0 });
      mLast.set(api.fmt(res.gasUsed));
      mRefund.set(api.fmt(res.refund || 0));
      mTotal.set(api.fmt(totalGas - totalRefund));
      mVal.set(storage['0'.repeat(64)] || '0');
      render();
    }

    api.ui.button(api.panel, { label: { ar: 'اكتب 1 (جديد)', en: 'Write 1 (new)' }, onclick: function () { op(1); } });
    api.ui.button(api.panel, { label: { ar: 'اكتب 2 (تغيير)', en: 'Write 2 (change)' }, onclick: function () { op(2); } });
    api.ui.button(api.panel, { label: { ar: 'امسح (0)', en: 'Clear (0)' }, onclick: function () { op(0); } });
    api.ui.button(api.panel, { label: { ar: 'إعادة', en: 'Reset' }, onclick: function () { storage = {}; history = []; totalGas = 0; totalRefund = 0; mLast.set('0'); mRefund.set('0'); mTotal.set('0'); mVal.set('0'); render(); } });

    function render() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('سجل عمليات التخزين', 'storage operations'), padX, 18);
      var rowH = Math.min(30, (h - 70) / Math.max(6, history.length));
      history.forEach(function (o, i) {
        var y = 34 + i * rowH;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, rowH - 6);
        ctx.strokeStyle = o.refund ? '#5bd97a' : '#24374f';
        ctx.strokeRect(padX, y, w - padX * 2, rowH - 6);
        ctx.font = '600 10.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(220,232,245,0.95)';
        ctx.fillText('SSTORE(0, ' + o.value + ')', padX + 10, y + rowH / 2 + 3);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#f0b429';
        ctx.fillText(api.fmt(o.gas) + ' gas', w - padX - 90, y + rowH / 2 + 3);
        ctx.fillStyle = o.refund ? '#5bd97a' : 'rgba(120,140,165,0.7)';
        ctx.fillText(o.refund ? '+' + api.fmt(o.refund) : '—', w - padX - 10, y + rowH / 2 + 3);
        ctx.textAlign = 'left';
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('الاسترداد بيتحسب وقت التنفيذ وبيتطبّق بحد أقصى 1/5 من الغاز.', 'Refunds accrue during execution and are capped at one fifth of gas.'), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الشبكة بتسعّر الحالة الدائمة أغلى من الحساب المؤقت. مسح حالة قديمة بيرجّع جزء من التكلفة — حافز لتنظيف الشبكة.',
      '<b>Takeaway:</b> The chain prices permanent state above temporary computation. Clearing old state refunds part of the cost, an incentive to keep the state lean.'));

    render();
    st.onDraw(function () { render(); });
  }
});
