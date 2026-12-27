LAB.define({
  id: 'erc20-allowance', num: 51, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="9" cy="12" r="5"/><circle cx="16" cy="12" r="5"/></svg>',
  title: { ar: 'بدل ERC-20: approve وبعدها تغيّر رأيك', en: 'ERC-20 allowance: approve, then change your mind' },
  subtitle: { ar: 'الرموز', en: 'Tokens' },
  card: { ar: 'جرّب سباق الموافقة: أنت وافقت لبوب على 100، بعدها غيّرت رأيك لـ 50. هل بوب صرف 50 ولا 150؟', en: 'Run the approval race: you approved Bob for 100, then changed your mind to 50. Did Bob spend 50 or 150?' },
  fact: {
    ar: 'عقد ERC-20 بيحفظ لكل مالك مبلغ مسموح (allowance) لصاحب آخر. لو غيّرت المبلغ من 100 لـ 50، التغيير مش بيمنع بوب من إنه يصرف الـ 100 القديمة الأول: هو شاف الـ approve قبل ما يتم التعدين، فبيقدّم معاملة الصرف بسرعة. النتيجة: 150 بدل 50. الحل المشهور: approve بصفر الأول أو increaseAllowance/decreaseAllowance. الحساب هنا حقيقي: منطق ERC-20 (require على الرصيد والمسموح، ثم خصم) بيتنفّذ بترتيب معاملات فعلي.',
    en: 'An ERC-20 contract stores an allowance per spender. If you change it from 100 to 50, that change does not stop Bob from spending the old 100 first: he saw your approve in the mempool and front-runs it. The result is 150 spent instead of 50. The known fixes are approving zero first, or using increase/decreaseAllowance. The computation here is real: ERC-20 logic (require on balance and allowance, then decrement) executed in an actual transaction order.'
  },
  plain: {
    ar: [
      "عقد ERC-20 مش بيعرف «إذن دائم» ولا «إلغاء إذن»: عنده خريطة اسمها allowance فيها رقم لكل (مالك، صارف). لما تقول «وافقت لبوب على 100»، العقد بيخزّن 100. لما تغيّرها لـ50، العقد بيستبدل الرقم بـ50 — بس ده مش بيمنع بوب من إنه كان شايف الـ100 قبل التغيير. لو هو بعت معاملة صرف بمجرد ما شاف موافقتك في الميمبول، معاملته هتتنفّذ قبل معاملة التعديل، فيصرف 100، وبعدها التعديل ينزل لـ50 ويصرفهم كمان.",
      "تخيّلها زي ما تقول لسواق «خد 100 من جيبي» وبعدين تقول «لأ، 50 بس»: لو هو مدّ إيده ونزل الـ100 قبل ما تكمّل جملتك، هياخد 100 وبعدها 50. الغلط مش في السواق، في إن الكلام وصل متأخر.",
      "في الشاشة المفتاح بيختار ترتيب المعاملتين في البلوك. في ترتيب «الصرف الأول»: الموافقة 100 (من الأول)، صرف 100، موافقة 50، صرف 50، والمجموع 150. في ترتيب «الموافقة الأول»: الموافقة 50 تتنفّذ الأول، فمعاملة صرف الـ100 بترفض لأن المسموح 50 بس، وبعدها صرف 50 ينجح، والمجموع 50. السجل بيعرض كل معاملة بالنتيجة والسبب، والعدّادات بتوري رصيد بوب والمسموح المتبقي.",
      "الفايدة خارج الدرس إن الموافقات في التطبيقات اللامركزية أخطر مما تبان: لما توافق على عقد «بلا حدود» أو على مبلغ كبير، إنت بتدي رقم في العقد مش أمر تنفيذي. والعلاج المعروف: الموافقة على صفر الأول، أو استخدام دوال الزيادة والنقصان، أو موافقة بمبلغ محدد ومدة محددة."
    ],
    en: [
      "An ERC-20 contract has no concept of a permanent permission or of revoking one: it holds a map called allowance with a number per (owner, spender) pair. When you say \"I approve Bob for 100\", the contract stores 100. When you change it to 50, it replaces the number with 50, which does not stop Bob from having seen the 100 beforehand. If he sent a spend transaction the moment he saw your approval in the mempool, his transaction executes before the change, he takes 100, and then the change lands at 50 and he takes that too.",
      "Think of telling a driver \"take 100 from my pocket\", then saying \"no, only 50\". If his hand was already in your pocket before you finished the sentence, he takes 100 and then 50. The driver is not at fault; the message arrived late.",
      "On screen the switch chooses the order of the two transactions in the block. In \"spend first\": approve 100, spend 100, approve 50, spend 50, for a total of 150. In \"approve first\": the approve-50 lands first, so the spend of 100 reverts because the allowance is only 50, and then the spend of 50 succeeds, for a total of 50. The log shows each transaction with its result and reason, and the counters show Bob's balance and the allowance left.",
      "Beyond the lesson, allowances in decentralised apps are more dangerous than they look. Approving an unlimited amount, or a large one, writes a number into a contract rather than issuing a command. The known remedies are approving zero first, using increase and decrease functions, or approving a specific amount for a limited time."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> بدّل ترتيب المعاملتين وشوف الفرق في رصيد بوب.',
    en: '<b>Try this:</b> flip the order of the two transactions and watch Bob\u2019s balance change.'
  },
  task: { ar: 'خلّي بوب يصرف 150 وأنت قصدك 50.', en: 'Make Bob spend 150 when you meant 50.' },
  schematic: false,
  source: { label: 'EIP-20: Token Standard (allowance, transferFrom)', url: 'https://eips.ethereum.org/EIPS/eip-20' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var race = true;
    var goal = api.goal(api.t('شغّل السباق.', 'Run the race.'));
    var mBob = api.metric({ label: { ar: 'صرف بوب', en: 'Bob spent' }, unit: 'TKN' });
    var mAllow = api.metric({ label: { ar: 'المسموح المتبقي', en: 'Allowance left' }, unit: 'TKN' });
    var mAlice = api.metric({ label: { ar: 'رصيد أليس', en: 'Alice balance' }, unit: 'TKN' });
    var log = [];

    api.ui.segmented(api.panel, {
      label: { ar: 'ترتيب المعاملات في البلوك', en: 'Transaction order in the block' },
      value: 'race',
      options: [
        { value: 'safe', label: { ar: 'الموافقة الأول', en: 'approve first' } },
        { value: 'race', label: { ar: 'الصرف الأول (سباق)', en: 'spend first (race)' } }
      ],
      onchange: function (v) { race = v === 'race'; run(); }
    });
    api.ui.button(api.panel, { label: { ar: 'شغّل المعاملات', en: 'Run transactions' }, onclick: function () { run(); } });

    // حالة الرمز: نفس حقول ERC-20 الحقيقية
    function run() {
      var bal = { alice: 1000n, bob: 0n };
      var allow = { bob: 0n };
      log = [];
      function approve(spender, amt) {
        allow[spender] = amt;
        log.push({ t: 'approve(bob,' + amt + ')', ok: true, note: api.t('المسموح بقى ' + amt, 'allowance set to ' + amt) });
      }
      function transferFrom(from, to, amt) {
        if (bal[from] < amt) { log.push({ t: 'transferFrom(' + amt + ')', ok: false, note: api.t('مرفوض: الرصيد أقل', 'reverted: balance too low') }); return; }
        if (allow[to] < amt) { log.push({ t: 'transferFrom(' + amt + ')', ok: false, note: api.t('مرفوض: المسموح ' + allow[to] + ' بس', 'reverted: allowance is only ' + allow[to]) }); return; }
        allow[to] -= amt; bal[from] -= amt; bal[to] += amt;
        log.push({ t: 'transferFrom(' + amt + ')', ok: true, note: api.t('تم: اتحوّل ' + amt, 'ok: moved ' + amt) });
      }
      // أليس وافقت 100 في الأول (الحالة الابتدائية قبل المشهد)
      approve('bob', 100n);
      if (race) { transferFrom('alice', 'bob', 100n); approve('bob', 50n); transferFrom('alice', 'bob', 50n); }
      else { approve('bob', 50n); transferFrom('alice', 'bob', 100n); transferFrom('alice', 'bob', 50n); }
      var spent = bal.bob;
      mBob.set(String(spent));
      mAllow.set(String(allow.bob));
      mAlice.set(String(bal.alice));
      if (spent > 50n) goal.set(true, api.t('بوب صرف ' + spent + ' وأنت قصدك 50 — السباق نجح.', 'Bob spent ' + spent + ' when you meant 50 — the race worked.'));
      else goal.set(false, api.t('بوب صرف ' + spent + ' بس. الترتيب ده آمن.', 'Bob spent only ' + spent + '. This order is safe.'));
      draw();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('سجل المعاملات (بالترتيب)', 'Transaction log (in order)'), padX, 24);
      log.forEach(function (s, i) {
        var y = 40 + i * 34;
        ctx.fillStyle = 'rgba(12,20,33,0.92)';
        ctx.fillRect(padX, y, w - padX * 2, 26);
        ctx.strokeStyle = s.ok ? 'rgba(91,217,122,0.55)' : 'rgba(239,100,114,0.6)';
        ctx.strokeRect(padX, y, w - padX * 2, 26);
        ctx.font = '500 10.5px ui-monospace,Menlo,monospace';
        ctx.fillStyle = s.ok ? '#9be8b4' : '#ef6472';
        ctx.fillText('\u202A' + s.t, padX + 10, y + 17);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(200,215,235,0.9)';
        ctx.fillText(s.note, padX + 210, y + 17);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('القصد: 50 · المصروف فعليًا: ' + (log.length ? String(log.filter(function (x) { return x.ok && x.t.indexOf('transferFrom') === 0; }).length) : '—') + ' معاملة تحويل', 'Intent: 50 · actual transfers: ' + (log.length ? String(log.filter(function (x) { return x.ok && x.t.indexOf('transferFrom') === 0; }).length) : '—')), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المسموح مش أمر نهائي: هو رقم بيتغيّر، والمعاملة اللي اتبعتت قبل التغيير بتنفّذ بالقيمة القديمة. غيّر لصفر الأول، أو استخدم زيادة/نقصان.',
      '<b>Takeaway:</b> An allowance is not a final order: it is a number that changes, and a transaction sent before the change executes against the old value. Set it to zero first, or use increase/decrease.'));
    run();
    st.onDraw(function () { draw(); });
  }
});
