LAB.define({
  id: 'evm-stack', num: 41, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
  title: { ar: 'آلة EVM: مكدّس بيتنفّذ خطوة بخطوة', en: 'The EVM: a stack machine, one step at a time' },
  subtitle: { ar: 'الآلة', en: 'The machine' },
  card: { ar: 'شغّل برنامج EVM حقيقي خطوة خطوة: شوف الـpc والمكدّس والغاز بعد كل تعليمة.', en: 'Run a real EVM program step by step: watch pc, stack and gas after every instruction.' },
  fact: {
    ar: 'EVM مش معالج عادي: هي آلة مكدّس 256 بت. كل تعليمة بتسحب من المكدّس وترجع عليه، والكود بايتات (كل تعليمة أو بايت أو أكثر). مفيش متغيّرات: التخزين والذاكرة والمكدّس. الحساب هنا حقيقي: مفسّر EVM بينفّذ نفس البايتات اللي هتتنفّذ على الشبكة، وبيحسب الغاز بنفس الجدول.',
    en: 'The EVM is not a normal processor: it is a 256-bit stack machine. Each instruction pops from the stack and pushes back, and code is bytes (one or more per instruction). There are no variables, only stack, memory and storage. The computation here is real: an EVM interpreter executes the same bytes the network would, with the same gas schedule.'
  },
  plain: {
    ar: [
      "الآلة اللي بتشغّل العقود الذكية اسمها EVM، وهي مش معالج عادي: هي «آلة مكدّس». يعني مفيش متغيّرات بأسماء، فيه كومة أرقام (المكدّس) وكل تعليمة بتاخد من فوق الكومة وترجّع عليها. التعليمة PUSH بتحط رقم، وADD بتشيل رقمين وتجمعهم وتحط الناتج، وSSTORE بتشيل رقمين وتحفظ واحد في التخزين الدائم. الكود نفسه بايتات، وكل تعليمة ليها بايت أو أكتر.",
      "تخيّلها زي كومة أطباق: كل عملية بتشيل طبقين من فوق وتحط مكانهم طبق واحد فيه الناتج. مفيش وصول لطبق في النص، دايماً من فوق. وده اللي بيخلي التنفيذ بسيط ومحدد.",
      "في الشاشة برنامج صغير: يحط 2، يحط 3، يجمعهم، يحط 4، يضرب، يحفظ الناتج في التخزين. زر «خطوة» بينفّذ تعليمة واحدة، وبتشوف ثلاث حاجات بتتغيّر: الـpc (مؤشر مكان التنفيذ في الكود)، والغاز المستخدم (فاتورة كل تعليمة)، وعمق المكدّس. لما تخلص، الناتج 20 محفوظ في التخزين، والمكدّس رجع فاضي لأن SSTORE سحبت القيمتين.",
      "الفايدة خارج الدرس إن كل عقد على إيثريوم، من أبسط توكن لأكبر منصة إقراض، بينفّذ في الآخر على الآلة البسيطة دي. لما تفهم إنها كومة وتعليمات، بتفهم ليه الغاز بيتحسب كده، وليه أي حلقة لا نهائية بتاكل الغاز كله وتفشل بدل ما تعلّق الشبكة."
    ],
    en: [
      "The machine that runs smart contracts is called the EVM, and it is not an ordinary processor: it is a stack machine. There are no named variables, only a pile of numbers, the stack, and each instruction takes from the top and pushes back. PUSH puts a number on, ADD takes two off, adds them and puts the result back, and SSTORE takes two off and writes one into permanent storage. The code itself is bytes, one or more per instruction.",
      "Think of a stack of plates. Every operation lifts two plates off the top and puts one back holding the result. You never reach into the middle of the pile, always the top, and that is what keeps execution simple and predictable.",
      "On screen is a small program: push 2, push 3, add, push 4, multiply, store the result. The step button executes one instruction, and three things move: the pc, which marks where execution has reached in the code; gas used, the bill for each instruction; and the stack depth. When it finishes, the value 20 sits in storage and the stack is empty again because SSTORE consumed both values.",
      "Beyond the lesson, every contract on Ethereum, from the simplest token to the largest lending market, ends up executing on this plain machine. Once you see it as a stack and a list of instructions, you understand why gas is metered the way it is, and why an endless loop burns all its gas and fails instead of hanging the network."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> امشِ خطوة خطوة وشوف المكدّس وهو بيتبني: PUSH ثم PUSH ثم ADD.',
    en: '<b>Try this:</b> step through and watch the stack build: PUSH, PUSH, ADD.'
  },
  schematic: false,
  source: { label: 'Ethereum Yellow Paper — EVM instruction set and gas', url: 'https://ethereum.github.io/yellowpaper/paper.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var src = 'PUSH1 2\nPUSH1 3\nADD\nPUSH1 4\nMUL\nPUSH1 1\nSSTORE\nSTOP';
    var code = B.EVM.assemble(src);
    var step = 0, result = null;
    var mPc = api.metric({ label: { ar: 'pc', en: 'pc' } });
    var mGas = api.metric({ label: { ar: 'الغاز المستخدم', en: 'Gas used' } });
    var mStack = api.metric({ label: { ar: 'عمق المكدّس', en: 'Stack depth' } });

    function runTo(n) {
      var storage = {};
      result = B.EVM.run({ code: code, gas: 100000, storage: storage, maxTrace: 200 });
      step = Math.min(n, result.trace.length);
      var t = result.trace.slice(0, step);
      var used = step > 0 ? (result.gasLimit - t[step - 1].gas) : 0;
      mPc.set(t.length ? String(t[t.length - 1].pc) : '0');
      mGas.set(String(t.length ? 100000 - t[t.length - 1].gas : 0));
      mStack.set(String(t.length ? t[t.length - 1].stack.length : 0));
      draw(t);
    }

    api.ui.button(api.panel, { label: { ar: 'خطوة', en: 'Step' }, onclick: function () { runTo(step + 1); } });
    api.ui.button(api.panel, { label: { ar: 'شغّل الكل', en: 'Run all' }, onclick: function () { runTo(9999); } });
    api.ui.button(api.panel, { label: { ar: 'من الأول', en: 'Reset' }, onclick: function () { step = 0; runTo(0); } });

    function draw(trace) {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 24, colW = (w - padX * 2) / 2;
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('الكود', 'code'), padX, 18);
      ctx.fillText(api.t('المكدّس (آخر 4)', 'stack (last 4)'), padX + colW, 18);
      // الكود
      var lines = src.split('\n');
      lines.forEach(function (l, i) {
        var y = 38 + i * 18;
        var active = trace.length && i === trace[trace.length - 1].pcIndex;
        ctx.font = '500 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = i === (trace.length ? trace[trace.length - 1].pc : -1) ? '#f0b429' : 'rgba(190,210,235,0.85)';
        ctx.fillText(l, padX + 8, y);
      });
      // المكدّس
      var stk = trace.length ? trace[trace.length - 1].stack : [];
      stk.forEach(function (v, i) {
        var y = 40 + i * 24;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX + colW, y, colW - 20, 20);
        ctx.strokeStyle = '#24374f';
        ctx.strokeRect(padX + colW, y, colW - 20, 20);
        ctx.font = '600 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = '#37d6c2';
        ctx.fillText(v.toString(16).slice(0, 16), padX + colW + 8, y + 14);
      });
      // آخر تعليمة
      if (trace.length) {
        var last = trace[trace.length - 1];
        ctx.font = '700 12px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = '#f0b429';
        ctx.fillText('pc ' + last.pc + '  ' + last.op + '   gas left ' + api.fmt(last.gas), padX, h - 30);
      }
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('الخطوة ' + trace.length + ' من ' + (result ? result.trace.length : 0), 'step ' + trace.length + ' of ' + (result ? result.trace.length : 0)), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> العقد الذكي برنامج على آلة بسيطة ومحدودة. الغاز هو سعر كل تعليمة، والحد الأقصى هو اللي بيمنع حلقة لا نهائية.',
      '<b>Takeaway:</b> A smart contract is a program on a simple, bounded machine. Gas is the price of each instruction, and the limit is what stops an endless loop.'));

    runTo(0);
    st.onDraw(function () { runTo(step); });
  }
});
