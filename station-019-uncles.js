LAB.define({
  id: 'uncles', num: 19, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3v5M6 8v4M18 8v4M6 12h12M6 12v5M18 12v5M12 8v13"/></svg>',
  title: { ar: 'البلوكات العمياء: GHOST مش أطول سلسلة', en: 'Stale blocks: GHOST is not longest chain' },
  subtitle: { ar: 'شجرة البلوكات', en: 'Block tree' },
  card: { ar: 'شجرة فيها بلوكات جانبية. قارن «الأطول» بـ«الأكثر شغلًا مع الأبناء» وشوف مين اللي بيكسب.', en: 'A tree with side blocks. Compare "longest" with "heaviest including descendants" and see who wins.' },
  fact: {
    ar: 'في شبكة حقيقية، بلوكات بتطلع في نفس الوقت وبتتوزّع بسرعة مختلفة. البيتكوين بتختار السلسلة الأطول وتترك الباقي «بلوكات عمياء» (stale) بلا مكافأة. إيثريوم (سابقًا) استخدمت GHOST: بتحسب البلوكات العمياء كأوزان في اختيار الفرع، فبتقلل خسارة المعدّنين. الحساب هنا: وزن كل فرع = عدد البلوكات في الشجرة الفرعية.',
    en: 'In a real network, blocks appear at the same moment and spread at different speeds. Bitcoin follows the longest chain and leaves the rest as stale blocks with no reward. Ethereum used GHOST: stale blocks count as weight when choosing the branch, which reduces miners\' losses. The arithmetic here: each branch\'s weight is the number of blocks in its subtree.'
  },
  plain: {
    ar: [
      "في شبكة حقيقية، بلوكين ممكن يطلعوا في نفس اللحظة من معدّنين مختلفين، وكل واحد يوصل لناس مختلفة. البلوك اللي ما دخلش السلسلة الرسمية اسمه بلوك عمياء (stale) — شغل حقيقي اتعمل وضاع. البيتكوين بتحل الموضوع بإنها تتبع السلسلة الأطول وتترك التانية، وإيثريوم استخدمت قاعدة GHOST اللي بتحسب البلوكات الجانبية كأوزان في اختيار الفرع، فبتقلل الخسارة وتسمح بزمن بلوك أقصر.",
      "تخيّلها زي ما تعدّ شجرة عيلة: مش بتقيس طول أطول فرع بس، بتعدّ كل الأفراد في كل الفروع. الفروع الجانبية مش موجودة على الورق، هي جزء من العيلة، وعشان كده بتتحسب في الوزن.",
      "الأرقام على الشاشة: كل فرع ليه عمق (عدد البلوكات على طوله) وعدد بلوكات جانبية. قاعدة «الأطول» بتقارن العمق بس، وقاعدة GHOST بتقارن الوزن = العمق + البلوكات الجانبية. عندك أربع منزلقات، وكل حركة بتعيد حساب الفائز والبلوكات العمياء، والبلوكات العمياء هنا = وزن الفرع الخاسر، لأنها كلها بتتشال من وجهة نظر السلسلة الرسمية. الفرع اللي GHOST بيختاره بيتلوّن أخضر، فبتشوف بعينك الحالة اللي القاعدتين بيختلفوا فيها.",
      "الفايدة خارج الدرس إن اختيار قاعدة الاختيار مش تفصيلة: قاعدة بسيطة بترمي شغل ناس حقيقيين، وقاعدة أعدل بتقلل الفاقد لكنها بتزوّد التعقيد. وكل شبكة جديدة بتختار، والاختيار ده بيحدد كفاءتها وأمانها."
    ],
    en: [
      "On a real network two miners can produce blocks at the same instant and each reaches a different part of the network. The block that does not end up in the canonical chain is called stale: real work performed and thrown away. Bitcoin resolves this by following the longest chain and discarding the other, while Ethereum used GHOST, which counts side blocks as weight when choosing a branch, cutting the loss and allowing shorter block times.",
      "Think of counting a family tree. You do not measure only the deepest branch; you count every person in every branch. The side branches are not on paper only, they are part of the family, and that is why they carry weight.",
      "The numbers on screen: each branch has a depth, the number of blocks along it, and a number of side blocks. The \"longest\" rule compares depth alone, while GHOST compares weight, which is depth plus side blocks. Four sliders drive it, and every move recomputes the winner and the stale count, where stale here means the losing branch's weight, since all of it is dropped from the canonical chain's point of view. The branch GHOST picks turns green, so you can see with your own eyes the case where the two rules disagree.",
      "What stays with you is that the choice of selection rule is not a detail. A simple rule discards real people's work, and a fairer rule cuts the waste at the price of complexity. Every new chain makes that choice, and the choice sets both its efficiency and its security."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضيف بلوكات على الفرع القصير بس بكتلة أكبر، وشوف GHOST بيختاره و«الأطول» ما بيختارهوش.',
    en: '<b>Try this:</b> add blocks to the short branch but with a bigger subtree, and watch GHOST pick it while "longest" does not.'
  },
  schematic: false,
  source: { label: 'Sompolinsky & Zohar, Secure High-Rate Transaction Processing (GHOST)', url: 'https://eprint.iacr.org/2013/881' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    // شجرة مبسطة: الجذر ثم فرعان
    var A = 2, B = 3;  // عمق كل فرع
    var aKids = 1, bKids = 2;
    var mLong = api.metric({ label: { ar: 'الأطول', en: 'Longest' } });
    var mGhost = api.metric({ label: { ar: 'GHOST (الأثقل)', en: 'GHOST (heaviest)' } });
    var mStale = api.metric({ label: { ar: 'بلوكات عمياء', en: 'Stale blocks' } });

    api.ui.slider(api.panel, { label: { ar: 'طول الفرع A', en: 'Branch A depth' }, min: 1, max: 5, step: 1, value: A,
      format: function (v) { return String(v); }, oninput: function (v) { A = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'طول الفرع B', en: 'Branch B depth' }, min: 1, max: 5, step: 1, value: B,
      format: function (v) { return String(v); }, oninput: function (v) { B = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'بلوكات جانبية على A', en: 'Side blocks on A' }, min: 0, max: 4, step: 1, value: aKids,
      format: function (v) { return String(v); }, oninput: function (v) { aKids = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'بلوكات جانبية على B', en: 'Side blocks on B' }, min: 0, max: 4, step: 1, value: bKids,
      format: function (v) { return String(v); }, oninput: function (v) { bKids = v; render(); } });

    function render() {
      var wA = A + aKids, wB = B + bKids;
      var longWin = A >= B ? 'A' : 'B';
      var ghostWin = wA >= wB ? 'A' : 'B';
      mLong.set(longWin);
      mGhost.set(ghostWin);
      mStale.set(String((longWin === 'A' ? B + bKids : A + aKids)));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var cx = w / 2, top = 26;
      function node(x, y, label, color, big) {
        var r = big ? 15 : 11;
        ctx.fillStyle = color + '33';
        ctx.strokeStyle = color;
        ctx.lineWidth = big ? 1.8 : 1.2;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (label) {
          ctx.textAlign = 'center';
          ctx.font = '600 9px ui-monospace,Menlo,Consolas,monospace';
          ctx.fillStyle = 'rgba(230,240,250,0.95)';
          ctx.fillText(label, x, y + 3);
        }
      }
      node(cx, top, 'gen', '#93a6c0', true);
      // الفرعان
      var dx = Math.min(120, w * 0.16), dy = 46;
      var aColor = ghostWin === 'A' ? '#5bd97a' : '#37d6c2';
      var bColor = ghostWin === 'B' ? '#5bd97a' : '#f7b23f';
      for (var i = 0; i < Math.max(A, B); i++) {
        var y = top + (i + 1) * dy;
        if (i < A) {
          var ax = cx - dx;
          ctx.strokeStyle = 'rgba(120,160,200,0.35)';
          ctx.beginPath(); ctx.moveTo(i === 0 ? cx : ax, i === 0 ? top : y - dy); ctx.lineTo(ax, y); ctx.stroke();
          node(ax, y, 'A' + (i + 1), aColor, i === A - 1);
        }
        if (i < B) {
          var bx = cx + dx;
          ctx.strokeStyle = 'rgba(120,160,200,0.35)';
          ctx.beginPath(); ctx.moveTo(i === 0 ? cx : bx, i === 0 ? top : y - dy); ctx.lineTo(bx, y); ctx.stroke();
          node(bx, y, 'B' + (i + 1), bColor, i === B - 1);
        }
      }
      // البلوكات الجانبية
      for (var k = 0; k < aKids; k++) node(cx - dx - 34 - k * 22, top + A * dy, 'a' + (k + 1), '#4aa8e0', false);
      for (var k2 = 0; k2 < bKids; k2++) node(cx + dx + 34 + k2 * 22, top + B * dy, 'b' + (k2 + 1), '#9a8cf8', false);
      ctx.textAlign = 'left';
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('وزن A = ' + wA + ' · وزن B = ' + wB + ' — الأخضر هو الفرع اللي GHOST بيختاره.',
        'A weight = ' + wA + ' · B weight = ' + wB + ' — green is the branch GHOST picks.'), 26, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> «أطول سلسلة» قاعدة بسيطة لكنها بترمي شغل حقيقي. GHOST بتحسب الشجرة كلها، فبتقلل الفاقد وتسمح بزمن بلوك أقصر.',
      '<b>Takeaway:</b> "Longest chain" is simple but throws away real work. GHOST counts the whole tree, which cuts the waste and allows shorter block times.'));

    render();
    st.onDraw(function () { render(); });
  }
});
