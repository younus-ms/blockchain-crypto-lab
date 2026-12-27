LAB.define({
  id: 'call-types', num: 47, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h8a4 4 0 0 1 0 8H8"/><path d="M10 19l-4-4 4-4"/></svg>',
  title: { ar: 'CALL وDELEGATECALL: مين بيتغيّر؟', en: 'CALL vs DELEGATECALL: whose state changes?' },
  subtitle: { ar: 'النداءات', en: 'Calls' },
  card: { ar: 'نفس الكود بيتنفّذ بثلاث طرق. شوف تخزين مين بيتغيّر، ومتى يفشل الاستدعاء.', en: 'The same code runs three ways. See whose storage changes, and when the call fails.' },
  fact: {
    ar: 'CALL بينفّذ كود العقد الآخر في سياقه هو (تخزينه هو). DELEGATECALL بينفّذ كود الآخر لكن في سياق المستدعي (تخزين المستدعي وعنوانه) — ده أساس المكتبات وproxy. STATICCALL نفس CALL بس ممنوع أي تعديل حالة، وأي SSTORE بيفشل. الحساب هنا حقيقي: نفس الكود بيتنفّذ على مفسّر EVM بالثلاث طرق.',
    en: 'CALL runs the other contract\'s code in its own context (its storage). DELEGATECALL runs that code in the caller\'s context (the caller\'s storage and address), which is how libraries and proxies work. STATICCALL is CALL with state changes forbidden, so any SSTORE fails. The computation here is real: the same code runs on an EVM interpreter all three ways.'
  },
  plain: {
    ar: [
      "لما عقد بينادي عقد تاني، فيه تلات طرق، والفرق بينهم مش شكلي: هو فرق في «مين بيتغيّر». CALL بينفّذ كود العقد التاني في سياقه هو، فتخزين العقد التاني هو اللي بيتغيّر. DELEGATECALL بينفّذ نفس الكود لكن في سياق المستدعي، فتخزين المستدعي هو اللي بيتغيّر — وده اللي بيسمح بالمكتبات والـproxy. STATICCALL نفس CALL بس ممنوع أي تعديل حالة، فأي محاولة كتابة بتفشل.",
      "تخيّلها زي ما تدي موظف توكيل يشتغل: لو اشتغل في مكتبه هو، الأوراق بتتحفظ في مكتبه؛ ولو اشتغل في مكتبك، الأوراق بتتحفظ في مكتبك. نفس الموظف ونفس الشغل، والمكان هو اللي بيفرق.",
      "في الشاشة عقد «ضحية» فيه تعليمة بسيطة: احفظ 9 في خانة رقم 1. المستدعي بينادي العقد ده بالطريقة اللي تختارها، والبرنامج بينفّذ الكود فعلًا على مفسّر EVM، وبعدها بيقرا تخزين الطرفين. في CALL: خانة الكالي = 9، وخانة المستدعي = 0. في DELEGATECALL: العكس تمامًا، المستدعي = 9 والكالي = 0. في STATICCALL: الكتابة بترفض والنداء بيفشل، والتخزين بيفضل زي ما هو.",
      "الفايدة خارج الدرس إن DELEGATECALL بيدي كود غريب سلطة على تخزينك الخاص. عشان كده أي proxy أو مكتبة لازم تتحقق من عنوانها، وثغرات كتير حصلت لأن العقد نادى عنوان مش متحقق منه. ده مش تفصيل تقني، ده فرق بين عقد آمن وعقد بيتسرق."
    ],
    en: [
      "When one contract calls another there are three ways to do it, and the difference is not cosmetic: it decides whose state changes. CALL runs the other contract's code in its own context, so the callee's storage is what moves. DELEGATECALL runs the same code in the caller's context, so the caller's storage moves, which is what enables libraries and proxies. STATICCALL is CALL with state changes forbidden, so any write fails.",
      "Think of handing an employee a power of attorney. If they work in their own office the paperwork lands in their files; if they work in yours it lands in yours. Same employee, same work, and the desk makes the difference.",
      "On screen a victim contract holds one simple instruction: store 9 in slot 1. The caller invokes it the way you choose, the program really executes the code on an EVM interpreter, and then reads both parties' storage. With CALL the callee's slot reads 9 and the caller's reads 0. With DELEGATECALL it is exactly reversed. With STATICCALL the write is refused, the call fails, and storage is untouched.",
      "Beyond the lesson, DELEGATECALL hands foreign code authority over your own storage. That is why any proxy or library must verify the address it calls, and why many exploits began with a call to an unchecked address. This is not a technical footnote; it is the difference between a safe contract and a robbed one."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> بدّل بين الأنواع الثلاثة: في CALL بيتغيّر تخزين الكالي، وفي DELEGATECALL تخزين المستدعي، وفي STATICCALL بيفشل.',
    en: '<b>Try this:</b> switch between the three: CALL changes the callee\'s storage, DELEGATECALL the caller\'s, STATICCALL fails.'
  },
  schematic: false,
  source: { label: 'Ethereum Yellow Paper — CALL, DELEGATECALL, STATICCALL semantics', url: 'https://ethereum.github.io/yellowpaper/paper.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var B = window.BCL;
    var mode = 'CALL';
    var callerAddr = '0x00000000000000000000000000000000000000c2';
    var calleeAddr = '0x00000000000000000000000000000000000000c1';
    var mCallee = api.metric({ label: { ar: 'تخزين الكالي', en: 'Callee storage' } });
    var mCaller = api.metric({ label: { ar: 'تخزين المستدعي', en: 'Caller storage' } });
    var mVerdict = api.metric({ label: { ar: 'النتيجة', en: 'Result' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'نوع النداء', en: 'Call type' },
      options: [{ value: 'CALL', label: { ar: 'CALL', en: 'CALL' } },
        { value: 'DELEGATECALL', label: { ar: 'DELEGATECALL', en: 'DELEGATECALL' } },
        { value: 'STATICCALL', label: { ar: 'STATICCALL', en: 'STATICCALL' } }],
      value: 'CALL', onchange: function (v) { mode = v; render(); }
    });

    function render() {
      var calleeCode = B.EVM.assemble('PUSH1 9\nPUSH1 1\nSSTORE\nSTOP');
      var state = { accounts: {} };
      state.accounts[calleeAddr] = { balance: 0n, storage: {}, code: calleeCode };
      state.accounts[callerAddr] = { balance: 0n, storage: {}, code: new Uint8Array(0) };
      var callerStorage = state.accounts[callerAddr].storage;
      // كود المستدعي: ينادي الكالي بالنوع المختار
      var callOp = mode === 'DELEGATECALL' ? 'DELEGATECALL' : mode === 'STATICCALL' ? 'STATICCALL' : 'CALL';
      var args = callOp === 'CALL'
        ? ['PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH20 ' + calleeAddr, 'GAS', callOp]
        : ['PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH20 ' + calleeAddr, 'GAS', callOp];
      var callerCode = B.EVM.assemble(args.concat(['POP', 'STOP']).join('\n'));
      var res = B.EVM.run({ code: callerCode, gas: 200000, state: state, address: callerAddr, storage: callerStorage });
      var calleeVal = state.accounts[calleeAddr].storage['0'.repeat(63) + '1'] || '0';
      var callerVal = callerStorage['0'.repeat(63) + '1'] || '0';
      mCallee.set(calleeVal);
      mCaller.set(callerVal);
      mVerdict.set(res.ok ? api.t('نجح', 'ok') : api.t('فشل', 'failed'));
      mVerdict.tone(res.ok ? '#5bd97a' : '#ef6472');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      function box(x, y, label, val, color, sub) {
        ctx.fillStyle = color + '1c';
        ctx.strokeStyle = color;
        ctx.fillRect(x, y, 190, 70);
        ctx.strokeRect(x, y, 190, 70);
        ctx.textAlign = 'left';
        ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = color;
        ctx.fillText(label, x + 12, y + 22);
        ctx.font = '700 16px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = '#eaf1fa';
        ctx.fillText('slot1 = ' + val, x + 12, y + 46);
        ctx.font = '500 9px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(150,175,205,0.8)';
        ctx.fillText(sub, x + 12, y + 62);
      }
      box(padX, 40, api.t('المستدعي', 'caller'), callerVal, '#37d6c2', callerAddr.slice(0, 14) + '…');
      box(padX + 230, 40, api.t('الكالي', 'callee'), calleeVal, '#f7b23f', calleeAddr.slice(0, 14) + '…');
      ctx.strokeStyle = 'rgba(120,160,200,0.5)';
      ctx.beginPath(); ctx.moveTo(padX + 190, 75); ctx.lineTo(padX + 230, 75); ctx.stroke();
      ctx.textAlign = 'left';
      ctx.font = '700 12px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = '#9a8cf8';
      ctx.fillText(mode, padX, 140);
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      var explain = mode === 'CALL' ? api.t('الكود اشتغل في سياق الكالي: تخزين الكالي هو اللي اتغيّر.', 'The code ran in the callee\'s context: the callee\'s storage changed.')
        : mode === 'DELEGATECALL' ? api.t('الكود اشتغل في سياق المستدعي: تخزين المستدعي هو اللي اتغيّر.', 'The code ran in the caller\'s context: the caller\'s storage changed.')
          : api.t('STATICCALL بيمنع تعديل الحالة، فالتخزين اشتغل في وضع قراءة فقط والفشل رجع.', 'STATICCALL forbids state changes, so the write failed and the call returned failure.');
      ctx.fillText(explain, padX, 166);
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillText(api.t('ده الفرق اللي بيبني الـproxy والـlibraries، وهو نفسه أصل ثغرات لو المستدعي مش متأكد مين بينادي.', 'This difference builds proxies and libraries, and it is the root of bugs when a caller is unsure who it is calling.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> نفس البايتات، سياق مختلف. DELEGATECALL بيدي الكود سلطة على تخزينك، فالتحقق من العنوان المسموح بيه مش رفاهية.',
      '<b>Takeaway:</b> Same bytes, different context. DELEGATECALL hands code authority over your storage, so checking the allowed address is not optional.'));

    render();
    st.onDraw(function () { render(); });
  }
});
