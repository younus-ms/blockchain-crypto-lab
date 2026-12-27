LAB.define({
  id: 'overflow', num: 49, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 12h6M14 12h6"/><path d="M10 8l4 8M14 8l-4 8"/></svg>',
  title: { ar: 'الطفح: 255 + 1 = 0', en: 'Overflow: 255 + 1 = 0' },
  subtitle: { ar: 'الثغرات', en: 'Bugs' },
  card: { ar: 'شوف الجمع بينطفح في EVM، وإزاي عقد بيحسب رصيد غلط لما يطرح أكتر من الموجود.', en: 'Watch addition wrap in the EVM, and how a contract computes a wrong balance when it subtracts more than exists.' },
  fact: {
    ar: 'EVM بيشتغل بأرقام 256 بت بدون إشارة، والجمع والطرح بيلفّوا (wrap) عند الحد. لو عقد قديم (Solidity أقل من 0.8) طرح أكتر من الرصيد، النتيجة بتبقى رقم ضخم بدل ما تفشل. Solidity 0.8+ بيضيف فحص وبيرفض. الحساب هنا حقيقي: تنفيذ EVM فعلي بيوضّح اللف، ومقارنة مع الفحص.',
    en: 'The EVM works in unsigned 256-bit words, and addition and subtraction wrap at the boundary. In older contracts (Solidity before 0.8) subtracting more than the balance produced a huge number instead of failing. Solidity 0.8 and later adds checks and reverts. The computation here is real EVM execution showing the wrap, compared with a checked version.'
  },
  plain: {
    ar: [
      "الأرقام في EVM مش أبدية: كل قيمة 256 بت بدون إشارة، يعني من صفر لحد 2 أس 256 ناقص واحد، والجمع والطرح بيلفّوا عند الحد. يعني 255 + 1 في خانة 8 بت = 0، وفي EVM: أكبر رقم + 1 = 0. المشكلة القديمة إن عقد يطرح مبلغ أكبر من الرصيد كان بيطلع رقم ضخم بدل ما يفشل، وبعدها بقى الرصيد ده «حقيقي» في نظر العقد.",
      "تخيّلها زي عدّاد كيلومترات في عربية قديمة: لما يوصل 999,999 بيرجع صفر، مش 1,000,000. العداد مظبوط، بس مساحته محدودة، وأي حساب بيعتمد على إن الرقم بيكبر للأبد بيغلط.",
      "في الشاشة حالة بسيطة: رصيد صفر، وعايز تسحب 1. في الوضع بدون فحص، البرنامج بينفّذ تعليمة SUB على مفسّر EVM حقيقي، والنتيجة 2 أس 256 ناقص واحد — رقم طويل جدًا بيبدأ بـ115792... والعدّاد بيعرض أول وآخر خانات. في وضع الفحص (Solidity 0.8+)، البرنامج بيقارن الأول: لو الرصيد أقل من المبلغ، يرفض (revert) والعملية ما بتكملش. لاحظ إن «الرفض» هو السلوك الصح، مش عيب.",
      "الفايدة خارج الدرس إن الفحص في اللغة بيحمي المبرمج، لكن الفهم هو اللي بيمنع تصميم عقد بيعتمد على اللف. وثغرات الطفح دي من أشهر أسباب الخسائر، وفي منها نسخ بتحصل حتى في عقود حديثة لما المبرمج بيستخدم تعليمات غير آمنة عن قصد أو جهل."
    ],
    en: [
      "EVM numbers are not unbounded. Every value is 256 bits unsigned, from zero up to 2^256 minus one, and addition and subtraction wrap at the edge. So 255 + 1 in an 8-bit field is 0, and in the EVM the largest value plus one is 0. The old failure was a contract subtracting more than the balance and getting a huge number instead of an error, after which that number counted as a real balance.",
      "Think of the odometer in an old car. At 999,999 it rolls to zero rather than to a million. The gauge is working, its range is simply limited, and any calculation that assumes the number grows forever goes wrong.",
      "On screen one simple case: the balance is zero and you want to withdraw one. Without a check, the program executes SUB on a real EVM interpreter and the result is 2^256 minus one, a very long number beginning 115792 and the counter shows its first and last digits. With the check, as in Solidity 0.8 and later, the program compares first: if the balance is below the amount it reverts and nothing continues. Note that reverting is the correct behaviour, not a defect.",
      "Beyond the lesson, language checks protect the programmer, but understanding is what prevents a design that relies on wrapping. Overflow bugs are among the classic causes of loss, and versions of them still appear in recent contracts when unsafe operations are chosen deliberately or out of ignorance."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اسحب 1 من رصيد 0: في EVM القديم بيطلع رقم ضخم، وفي الفحص بيفشل.',
    en: '<b>Try this:</b> withdraw 1 from a balance of 0: old EVM gives a huge number, checked arithmetic fails.'
  },
  schematic: false,
  source: { label: 'Solidity 0.8 release notes — checked arithmetic by default', url: 'https://docs.soliditylang.org/en/latest/080-breaking-changes.html' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var B = window.BCL;
    var checked = false;
    var mBefore = api.metric({ label: { ar: 'الرصيد قبل', en: 'Balance before' } });
    var mAfter = api.metric({ label: { ar: 'الرصيد بعد', en: 'Balance after' } });
    var mVerdict = api.metric({ label: { ar: 'النتيجة', en: 'Result' } });

    api.ui.toggle(api.panel, { label: { ar: 'فحص الطفح (Solidity 0.8+)', en: 'Overflow check (Solidity 0.8+)' }, value: false,
      onLabel: { ar: 'مفعّل', en: 'on' }, offLabel: { ar: 'مطفي', en: 'off' },
      onchange: function (v) { checked = v; render(); } });

    function render() {
      // balance = 0، نسحب 1
      // الفحص: لو الرصيد أقل من المبلغ ارجع. بدون فحص: اطرح ولف.
      var code = checked
        ? B.EVM.assemble(['PUSH1 1', 'PUSH1 0', 'LT', 'PUSH2 @rev', 'JUMPI', 'STOP', 'rev:', 'JUMPDEST', 'PUSH1 0', 'PUSH1 0', 'REVERT'].join('\n'))
        : B.EVM.assemble('PUSH1 1\nPUSH1 0\nSUB\nPUSH1 0\nMSTORE\nSTOP');
      var res = B.EVM.run({ code: code, gas: 50000 });
      var after;
      if (checked) after = res.ok ? '0' : api.t('رفض', 'reverted');
      else {
        var mem = res.memory;
        var hex = '';
        for (var i = 0; i < 32; i++) hex += ('0' + (mem[i] || 0).toString(16)).slice(-2);
        after = BigInt('0x' + hex).toString();
      }
      mBefore.set('0');
      mAfter.set(after.length > 14 ? after.slice(0, 6) + '…' + after.slice(-4) : after);
      mVerdict.set(res.ok ? api.t('نجح (نتيجة غلط)', 'ok (wrong result)') : api.t('رفض', 'reverted'));
      mVerdict.tone(res.ok && !checked ? '#ef6472' : '#5bd97a');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('حساب: الرصيد (0) − السحب (1)', 'Arithmetic: balance (0) − withdraw (1)'), padX, 24);
      ctx.font = '500 10.5px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = checked ? '#5bd97a' : '#ef6472';
      if (checked) {
        ctx.fillText('require(balance >= amount)  →  revert', padX, 54);
      } else {
        ctx.fillText("\u202A0 - 1  (mod 2^256)", padX, 54);
        ctx.fillStyle = '#ef6472';
        ctx.fillText(after, padX, 78);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillText(api.t('ده رقم ضخم، مش −1: EVM مفيش فيه سالب. عقد قديم كان بيقبله كرصيد.', 'That is a huge number, not −1: the EVM has no negatives. An old contract accepted it as a balance.'), padX, 102);
      }
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('255 + 1 في uint8 = 0 · 2^256 − 1 + 1 = 0 في EVM', '255 + 1 in uint8 = 0 · 2^256 − 1 + 1 = 0 in the EVM'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الأرقام في EVM مش أبدية: ليها حد بيلفّ. الفحص في اللغة بيحمي، لكن الفهم هو اللي بيمنع تصميم عقد بيعتمد على لف.',
      '<b>Takeaway:</b> EVM numbers are not unbounded: they wrap. Language checks protect you, but understanding is what stops a contract design that relies on wrapping.'));

    render();
    st.onDraw(function () { render(); });
  }
});
