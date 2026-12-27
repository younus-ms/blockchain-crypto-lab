LAB.define({
  id: 'forks', num: 9, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v6c0 2 2 3 4 3h8"/><path d="M6 21v-6c0-2 2-3 4-3"/><path d="M14 9l4 3-4 3"/></svg>',
  title: { ar: 'الشوكة: مين السلسلة اللي تكسب؟', en: 'A fork: which chain wins?' },
  subtitle: { ar: 'الشوكات', en: 'Forks' },
  card: { ar: 'سلسلتان من نفس البلوك. ضيف بلوكات على أي ناحية وشوف القاعدة: الشغل التراكمي الأكبر بيكسب، والخاسر بيتشال.', en: 'Two chains from the same block. Add blocks to either side and watch the rule: the greater cumulative work wins, and the loser is dropped.' },
  fact: {
    ar: 'لما معدّنين يلاقوا بلوكين في نفس الوقت، العقد بتحتفظ بالاتنين مؤقتًا. القاعدة في البيتكوين مش "الأطول" بالعدد، لكن الأكثر شغلًا: مجموع الصعوبة على كل بلوك. أول ما سلسلة تسبق في الشغل التراكمي، العقد بتحوّل لها وبتشيل البلوكات اللي على السلسلة التانية (reorg). البلوكات اللي اتشالت معاملاتها بترجع للميمبول وبتتنفّذ في السلسلة الجديدة لو لسه صالحة.',
    en: 'When miners find two blocks at once, nodes keep both for a while. The Bitcoin rule is not "longest" by count but by work: the sum of difficulty over the chain. As soon as one side has more cumulative work, nodes switch to it and drop the other side\'s blocks (a reorg). Transactions from dropped blocks return to the mempool and are mined again on the winning chain if still valid.'
  },
  plain: {
    ar: [
      "الشوكة بتحصل لما اتنين معدّنين يلاقوا بلوك صالح في نفس اللحظة تقريبًا. ساعتها نص الشبكة بتشوف بلوك، ونصها بيشوف التاني، وكل مجموعة بتكمل على اللي شافته. العقد مش بتقرر «مين الصح» فورًا؛ بتحتفظ بالسلسلتين مؤقتًا، والقرار بييجي بعدين بقاعدة واحدة: السلسلة اللي عليها شغل تراكمي أكتر هي الرسمية. الشغل التراكمي يعني مجموع صعوبة كل بلوك في السلسلة، مش عدد البلوكات.",
      "تخيّل برجين بيتبنوا بالطوب جنب بعض: واحد بيحط طوب تقيل وواحد بيحط طوب خفيف. لما تقارن، المقارنة بوزن الطوب مش بعدده، والبرج اللي شايل وزن أكتر هو اللي بيتحسب. عشان كده سلسلة فيها بلوكات بصعوبة أعلى ممكن تكسب سلسلة أطول بالعدد.",
      "في الشاشة سلسلتين بيبدأوا من نفس البلوك المشترك. كل زرار بيضيف بلوك بصعوبة عشوائية بين 1 و1.6، والعدّاد «شغل A» و«شغل B» بيجمعوا الصعوبات دي. الفائزة هي اللي مجموعها أكبر، ولو التساوي بيبقى «متعادلة». لما الفائزة تتغيّر بعد ما كانت واحدة متقدمة، عدّاد «إعادة التنظيم» بيزيد واحد، والبلوكات اللي على السلسلة الخاسرة بتترسم بحدود حمرا معناها إنها اتشالت من وجهة نظر العقد — معاملاتها بترجع لطابور الانتظار وتتنفّذ في السلسلة الجديدة لو لسه صالحة. الرسم بيقول صراحة إن القاعدة هي الشغل التراكمي مش الطول.",
      "الفايدة خارج الدرس إن ده معنى «التأكيدات»: كل بلوك جديد فوق معاملتك بيصعّب على حد يقلبها. ومش محتاج تثق في حد، محتاج بس تشوف الشغل اللي اتبنى فوق بلوكك."
    ],
    en: [
      "A fork happens when two miners find a valid block at almost the same moment. Part of the network sees one block, part sees the other, and each group keeps building on what it saw. Nodes do not settle \"who is right\" on the spot; they keep both chains for a while, and the decision arrives through a single rule: the chain carrying more cumulative work becomes canonical. Cumulative work is the sum of the difficulty of every block in the chain, not the number of blocks.",
      "Picture two brick towers rising side by side, one builder using heavy bricks and one using light ones. When you compare them you weigh the bricks rather than count them, and the tower carrying more weight is the one that counts. That is why a chain of fewer, harder blocks can beat a longer, easier one.",
      "The screen starts two chains from the same shared block. Each button adds a block with a random difficulty between 1 and 1.6, and the work counters sum those difficulties. The winner is the larger sum, and a tie reads level. When the winner changes after one side had been ahead, the reorg counter steps up by one and the losing chain's blocks are drawn with red outlines, meaning they were dropped from the node's view: their transactions return to the queue and get mined again on the new chain if they are still valid. The drawing states the rule plainly, cumulative work rather than length.",
      "What this gives you outside the classroom is the meaning of confirmations. Each new block on top of your transaction makes it harder for anyone to reverse, and you do not have to trust a person for that, only look at the work piled on top of your block."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضيف بلوكين على A، بعدين تلاتة على B. شوف اللحظة اللي B بتقلب الطاولة والـreorg بيحصل.',
    en: '<b>Try this:</b> add two blocks to A, then three to B, and watch the moment B flips the result and the reorg happens.'
  },
  task: { ar: 'خلّي السلسلة B تكسب بعد ما كانت A متقدمة.', en: 'Make chain B win after A was ahead.' },
  schematic: false,
  source: { label: 'Bitcoin whitepaper §5 — Network (longest chain, reorg)', url: 'https://bitcoin.org/bitcoin.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var A = [{ d: 1 }], B = [{ d: 1 }];   // البلوك المشترك
    var reorgs = 0, lastWinner = null;
    var goal = api.goal(api.t('السلسلتان متساويتان — ضيف بلوك.', 'Both chains are level — add a block.'));

    var mWorkA = api.metric({ label: { ar: 'شغل A', en: 'Work A' } });
    var mWorkB = api.metric({ label: { ar: 'شغل B', en: 'Work B' } });
    var mWin = api.metric({ label: { ar: 'الفائزة', en: 'Winner' } });
    var mReorg = api.metric({ label: { ar: 'مرات إعادة التنظيم', en: 'Reorgs' } });

    api.ui.button(api.panel, {
      label: { ar: 'ضيف بلوك على A', en: 'Add a block to A' },
      onclick: function () { A.push({ d: 1 + Math.random() * 0.6 }); render(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'ضيف بلوك على B', en: 'Add a block to B' },
      onclick: function () { B.push({ d: 1 + Math.random() * 0.6 }); render(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'ابدأ من جديد', en: 'Start over' },
      onclick: function () { A = [{ d: 1 }]; B = [{ d: 1 }]; reorgs = 0; lastWinner = null; render(); }
    });

    function work(c) { return c.reduce(function (s, b) { return s + b.d; }, 0); }

    function render() {
      var wa = work(A), wb = work(B);
      var winner = wa > wb ? 'A' : wb > wa ? 'B' : '=';
      if (lastWinner && winner !== '=' && lastWinner !== '=' && winner !== lastWinner) reorgs++;
      if (winner !== '=') lastWinner = winner;
      mWorkA.set(wa.toFixed(2)); mWorkB.set(wb.toFixed(2));
      mWin.set(winner === '=' ? api.t('متعادلة', 'level') : winner);
      mWin.tone(winner === 'A' ? '#37d6c2' : winner === 'B' ? '#f7b23f' : '#93a6c0');
      mReorg.set(String(reorgs));
      if (A.length > 1 && B.length > 1 && reorgs > 0) goal.set(true, api.t('حصل reorg: السلسلة ' + winner + ' بقت الرسمية، وبلوكات التانية اتشالت.',
        'Reorg happened: chain ' + winner + ' is now canonical and the other side was dropped.'));
      else goal.set(false, api.t('لسه مفيش reorg — خلّي A تتقدم وبعدين B تكسب.', 'No reorg yet — let A lead, then make B win.'));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      var maxLen = Math.max(A.length, B.length);
      var bw = Math.min(52, (w - padX * 2) / (maxLen + 1));
      var bh = 26;
      function drawChain(chain, y, color, label, isWinner) {
        ctx.textAlign = 'left';
        ctx.font = '700 11px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = color;
        ctx.fillText(label, padX, y - 8);
        chain.forEach(function (b, i) {
          var x = padX + i * (bw + 4);
          var dropped = !isWinner && maxLen > 1 && winner !== '=' && i > 0;
          ctx.fillStyle = dropped ? 'rgba(239,100,114,0.10)' : color + '22';
          ctx.strokeStyle = dropped ? 'rgba(239,100,114,0.6)' : color;
          ctx.lineWidth = 1.2;
          ctx.fillRect(x, y, bw, bh);
          ctx.strokeRect(x, y, bw, bh);
          ctx.textAlign = 'center';
          ctx.font = '600 9px ui-monospace,Menlo,Consolas,monospace';
          ctx.fillStyle = dropped ? 'rgba(255,180,190,0.8)' : 'rgba(230,240,250,0.9)';
          ctx.fillText(i === 0 ? 'gen' : 'w' + b.d.toFixed(1), x + bw / 2, y + bh / 2 + 3);
        });
      }
      drawChain(A, 44, '#37d6c2', 'A — work ' + wa.toFixed(2), winner === 'A');
      drawChain(B, 110, '#f7b23f', 'B — work ' + wb.toFixed(2), winner === 'B');
      ctx.textAlign = 'left';
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('القاعدة: الأكثر شغلًا تراكميًا (مش الأطول عددًا بالضرورة) هي الرسمية.', 'Rule: the chain with more cumulative work (not necessarily more blocks) is canonical.'), padX, h - 16);
      if (winner !== '=') {
        ctx.font = '700 12px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = winner === 'A' ? '#37d6c2' : '#f7b23f';
        ctx.fillText(api.t('السلسلة ' + winner + ' هي الرسمية الآن', 'Chain ' + winner + ' is canonical now'), padX, h - 34);
      }
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> مفيش "الحقيقة" في بلوك واحد: العقد بتتبع الشغل التراكمي. الشوكة حالة مؤقتة، والسلسلة اللي فيها شغل أكتر هي اللي بتثبت.',
      '<b>Takeaway:</b> There is no truth in a single block: nodes follow cumulative work. A fork is a temporary state, and the chain carrying more work is the one that settles.'));

    render();
    st.onDraw(function () { render(); });
  }
});
