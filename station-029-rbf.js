LAB.define({
  id: 'rbf', num: 29, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 14-5"/><path d="M20 12a8 8 0 0 1-14 5"/><path d="M18 3v4h-4M6 21v-4h4"/></svg>',
  title: { ar: 'استبدال بالرسوم: مزاد على نفس المكان', en: 'Replace-by-fee: an auction for the same slot' },
  subtitle: { ar: 'الرسوم', en: 'Fees' },
  card: { ar: 'معاملة عالقة. ارفع الرسوم وشوف قواعد الاستبدال: لازم رسوم أكتر ومعدل أعلى.', en: 'A stuck transaction. Raise the fee and watch the replacement rules: more absolute fee and a higher rate.' },
  fact: {
    ar: 'RBF (BIP-125) بيسمح باستبدال معاملة غير مؤكدة بنسخة برسوم أعلى. القاعدة: النسخة الجديدة لازم تدفع رسوم أكتر بالقيمة المطلقة، ومعدل رسوم أعلى لكل بايت، وتعويض عن كل بايت اتشال. المعدّن بيفضّل الأعلى معدل. الحساب هنا: مقارنة المعدلين والقيمة المطلقة على حجمين حقيقيين.',
    en: 'RBF (BIP-125) allows an unconfirmed transaction to be replaced by a version paying more. The rule: the replacement must pay more in absolute fees, a higher fee rate per byte, and compensate for the bytes it removes. Miners prefer the higher rate. The computation here compares both rates and absolute fees on real sizes.'
  },
  plain: {
    ar: [
      "أحيانًا معاملة بتعلق في الميمبول لأن الرسوم قليلة والزحمة عالية. RBF (استبدال بالرسوم) بيسمح لك تبعت نسخة جديدة من نفس المعاملة برسوم أعلى تحل مكان القديمة. القاعدة مش «رسوم أكتر» بس: لازم الرسوم الجديدة تزيد بالقيمة المطلقة، والمعدل لكل بايت يزيد كذلك، وتعوّض عن أي بايت اتشال من النسخة القديمة. السبب إن المعدّن بيقارن المعدل، مش المجموع.",
      "تخيّلها زي ما تزوّد عرضك في مزاد شغال: مش كفاية تساوي أعلى عرض، لازم تزيد عنه فعليًا، وإلا عرضك ما بيتقبلش.",
      "في الشاشة معاملة أصلية 250 بايت برسوم 2,500 ساتوشي، يعني معدل 10 سات لكل بايت. المنزلق بيحدد رسوم النسخة الجديدة، والبرنامج بيحسب المعدل الجديد ويقارن الشرطين: رسوم أكتر بالقيمة المطلقة، ومعدل أعلى لكل بايت. لو أي شرط فشل، الاستبدال مرفوض والنسخة القديمة تفضل في الميمبول — والحالة دي بتحصل فعليًا لو زوّدت 100 ساتوشي بس: القيمة زادت، لكن المعدل زاد بنسبة ضئيلة، ولو الحجم اتغيّر (زي ما بيحصل لو النسخة الجديدة فيها مدخل إضافي) ممكن المعدل ينزل.",
      "الفايدة خارج الدرس إنها بتديك أداة عملية: لما معاملة تعلق، مش لازم تستنى، تقدر ترفع السعر. بس لازم تفهم إن السعر محسوب لكل بايت، وإن زيادة صغيرة في المجموع مش بالضرورة زيادة في السعر."
    ],
    en: [
      "Sometimes a transaction gets stuck in the mempool because its fee is low while the queue is long. RBF, replace by fee, lets you send a new version of the same transaction paying more so it takes the old one's place. The rule is not simply \"pay more\": the new fee must be higher in absolute terms, the fee rate per byte must also be higher, and any bytes removed from the old version must be compensated. The reason is that a miner compares rates, not totals.",
      "Think of raising your bid in a live auction. Matching the top bid is not enough; you have to beat it, or your bid is not taken.",
      "On screen an original transaction of 250 bytes pays 2,500 satoshis, a rate of ten satoshis per byte. The slider sets the new fee, and the program computes the new rate and checks both conditions: more absolute fee, and a higher rate per byte. If either fails, the replacement is rejected and the original stays in the mempool. That case is real: add only a hundred satoshis and the absolute fee rises while the rate barely moves, and if the size also grows, as it does when the new version carries an extra input, the rate can fall outright.",
      "Beyond the lesson this is a practical tool. When a transaction is stuck you do not have to wait; you can raise the price. But you have to understand that the price is per byte, and a small increase in the total is not necessarily an increase in the price."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> ارفع الرسوم شوية بس: لو المعدل ما زادش، الاستبدال بيترفض.',
    en: '<b>Try this:</b> raise the fee only a little: if the rate does not increase, the replacement is rejected.'
  },
  schematic: false,
  source: { label: 'BIP-125 — Opt-in Full Replace-by-Fee', url: 'https://github.com/bitcoin/bips/blob/master/bip-0125.mediawiki' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var size = 250, fee1 = 2500; // 10 sat/vB
    var fee2 = 4000;
    var mR1 = api.metric({ label: { ar: 'معدل الأصلي', en: 'Original rate' }, unit: 'sat/vB' });
    var mR2 = api.metric({ label: { ar: 'معدل الجديد', en: 'New rate' }, unit: 'sat/vB' });
    var mVerdict = api.metric({ label: { ar: 'الاستبدال', en: 'Replacement' } });

    api.ui.slider(api.panel, { label: { ar: 'رسوم النسخة الجديدة (سات)', en: 'New fee (sats)' }, min: 1000, max: 12000, step: 100, value: fee2,
      format: function (v) { return api.fmt(v); }, oninput: function (v) { fee2 = v; render(); } });

    function render() {
      var r1 = fee1 / size, r2 = fee2 / size;
      var okAbs = fee2 > fee1, okRate = r2 > r1;
      var ok = okAbs && okRate;
      mR1.set(r1.toFixed(1));
      mR2.set(r2.toFixed(1));
      mVerdict.set(ok ? api.t('مقبول', 'accepted') : api.t('مرفوض', 'rejected'));
      mVerdict.tone(ok ? '#5bd97a' : '#ef6472');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      function box(y, label, fee, rate, color) {
        ctx.fillStyle = color + '1c';
        ctx.strokeStyle = color;
        ctx.fillRect(padX, y, w - padX * 2, 52);
        ctx.strokeRect(padX, y, w - padX * 2, 52);
        ctx.textAlign = 'left';
        ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = color;
        ctx.fillText(label, padX + 12, y + 20);
        ctx.font = '500 10.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(220,232,245,0.95)';
        ctx.fillText(api.fmt(fee) + ' sats / ' + size + ' B', padX + 12, y + 40);
        ctx.textAlign = 'right';
        ctx.font = '700 14px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = color;
        ctx.fillText(rate.toFixed(1) + ' sat/vB', w - padX - 12, y + 34);
      }
      box(40, api.t('المعاملة الأصلية (عالقة)', 'original (stuck)'), fee1, r1, '#f7b23f');
      box(112, api.t('النسخة الجديدة', 'replacement'), fee2, r2, ok ? '#5bd97a' : '#ef6472');
      ctx.textAlign = 'left';
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('شرط 1: رسوم أكتر بالقيمة المطلقة — ' + (okAbs ? 'تحقق' : 'فشل'), 'Rule 1: more absolute fee — ' + (okAbs ? 'pass' : 'fail')), padX, 200);
      ctx.fillText(api.t('شرط 2: معدل أعلى لكل بايت — ' + (okRate ? 'تحقق' : 'فشل'), 'Rule 2: higher rate per byte — ' + (okRate ? 'pass' : 'fail')), padX, 222);
      ctx.fillStyle = ok ? '#9ef0b4' : '#ffb3bc';
      ctx.fillText(ok ? api.t('المعدّن هياخد النسخة الجديدة.', 'A miner takes the replacement.') : api.t('النسخة القديمة تفضل في الميمبول.', 'The original stays in the mempool.'), padX, 252);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> RBF بيحوّل العالق لمزاد. عشان تسبق، لازم تدفع أكتر لكل بايت — مش بس أكتر في المجموع.',
      '<b>Takeaway:</b> RBF turns a stuck transaction into an auction. To jump the queue you must pay more per byte, not just more in total.'));

    render();
    st.onDraw(function () { render(); });
  }
});
