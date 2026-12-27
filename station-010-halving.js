LAB.define({
  id: 'halving', num: 10, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 7h7a3 3 0 0 1 0 6H7h8a3 3 0 0 1 0 6H7"/></svg>',
  title: { ar: 'التنصيف: 21 مليون مش رقم اعتباطي', en: 'The halving: 21 million is not arbitrary' },
  subtitle: { ar: 'العرض النقدي', en: 'Supply' },
  card: { ar: 'حرّك مؤشر ارتفاع البلوك وشوف المكافأة بتنصّف كل 210,000 بلوك، والمجموع بيقرب من 21 مليون.', en: 'Move the block-height cursor and watch the reward halve every 210,000 blocks while the total approaches 21 million.' },
  fact: {
    ar: 'مكافأة البلوك بدأت 50 بيتكوين، وبتنصّف كل 210,000 بلوك. مجموع السلسلة = 210,000 × 50 × (1 + 1/2 + 1/4 + …) = 210,000 × 100 = 21,000,000 بالظبط. الحساب هنا حقيقي: بنجمع المكافآت بلوك بلوك، وبنحسب التضخّم السنوي في كل حقبة.',
    en: 'The block reward started at 50 bitcoin and halves every 210,000 blocks. The total is 210,000 × 50 × (1 + 1/2 + 1/4 + …) = 210,000 × 100 = 21,000,000 exactly. The numbers here are computed: rewards are summed block by block, and the annual inflation rate is derived for each era.'
  },
  plain: {
    ar: [
      "مكافأة البلوك، اللي هي عملات جديدة بتتولد للمعدّن، بتبدأ 50 بيتكوين وبتنصّف كل 210,000 بلوك. يعني بعد الحقبة الأولى بتبقى 25، وبعدها 12.5، وبعدها 6.25، وهكذا. المجموع الكلي مش رقم اتقرر في اجتماع، هو ناتج جمع كل المكافآت دي: 210,000 × (50 + 25 + 12.5 + ...) = 210,000 × 100 = 21 مليون بيتكوين بالظبط، لأن مجموع المتسلسلة 50 + 25 + 12.5 + ... بيساوي 100.",
      "تخيّل إنك بتحط مية في برميل على مراحل: المرة الأولى نص البرميل، بعدين نص اللي فاضل، بعدين نص اللي فاضل تاني، وهكذا. البرميل عمره ما يفوّر، بس في نفس الوقت عمره ما بيقف عند رقم معيّن بالظبط غير لما تخلص المراحل — الفرق إن هنا المراحل ليها نهاية عند بلوك معيّن، فالسقف بيتحقق فعليًا.",
      "في الشاشة المنزلق بيحرّك ارتفاع البلوك، والمكافأة بتتحسب بـ 50 ÷ 2 أس (رقم الحقبة)، والحقبة هي ارتفاع البلوك مقسوم على 210,000. «المجموع» بيتحسب بالجمع بلوك بلوك لحد الارتفاع اللي إنت واقف عنده، مش بمعادلة مختصرة. «تضخّم سنوي» = المكافأة × 52,560 بلوك في السنة ÷ المجموع الحالي × 100، و52,560 دي عدد البلوكات في السنة لو البلوك كل 10 دقايق. عشان كده التضخّم بينزل مع الوقت: البسط بينصّف كل حقبة، والمقام بيكبر.",
      "الفايدة خارج الدرس إن ده الفرق بين عملة سياستها النقدية مكتوبة في كود بيشتغل لوحده، وعملة سياستها قرار بنك مركزي بيتغيّر. اللي بيحدد السقف هنا مش وعد، هو متسلسلة رياضية كل عقدة بتحسبها بنفس الطريقة."
    ],
    en: [
      "The block reward, the new coins created for the miner, starts at 50 bitcoin and halves every 210,000 blocks. After the first era it is 25, then 12.5, then 6.25, and so on. The total supply was not decided in a meeting; it is what those rewards add up to: 210,000 × (50 + 25 + 12.5 + …) = 210,000 × 100 = 21 million bitcoin exactly, because the series 50 + 25 + 12.5 + … sums to 100.",
      "Imagine filling a barrel in stages, each time pouring half of what is still missing: half the barrel, then half the remainder, then half of that. The barrel never overflows, and it also never stops exactly at a round level until the stages run out. Here the stages do run out at a particular block, so the ceiling is actually reached.",
      "On screen the slider moves block height, and the reward is 50 ÷ 2 to the power of the era number, where the era is the height divided by 210,000. The total is computed by summing block by block up to the height you are standing on, not through a shortcut formula. Yearly inflation is reward × 52,560 blocks per year ÷ current total × 100, and 52,560 is how many blocks a year holds at one block every ten minutes. That is why inflation falls over time: the top of the fraction halves each era while the bottom keeps growing.",
      "Outside the classroom this is the difference between a currency whose monetary policy is written in code that runs by itself and one whose policy is a central bank's decision that can change. What sets the ceiling here is not a promise, it is a series that every node computes the same way."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك المؤشر على 6,930,000 بلوك (نهاية الحقبة الرابعة) وشوف التضخّم السنوي نزل تحت 1%.',
    en: '<b>Try this:</b> slide to block 6,930,000 (end of the fourth era) and watch annual inflation fall below 1%.'
  },
  schematic: false,
  source: { label: 'Bitcoin source — GetBlockSubsidy / consensus.nSubsidyHalvingInterval', url: 'https://github.com/bitcoin/bitcoin/blob/master/src/validation.cpp' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var H = 0, MAXH = 8 * 210000;   // 8 حقب
    var mHeight = api.metric({ label: { ar: 'الارتفاع', en: 'Height' } });
    var mReward = api.metric({ label: { ar: 'المكافأة', en: 'Reward' }, unit: 'BTC' });
    var mSupply = api.metric({ label: { ar: 'المجموع', en: 'Total supply' }, unit: 'BTC' });
    var mInfl = api.metric({ label: { ar: 'تضخّم سنوي', en: 'Yearly inflation' }, unit: '%' });

    api.ui.slider(api.panel, {
      label: { ar: 'ارتفاع البلوك', en: 'Block height' }, min: 0, max: MAXH, step: 21000, value: 0,
      format: function (v) { return api.fmt(v); },
      oninput: function (v) { H = v; render(); }
    });

    function rewardAt(h) { return 50 / Math.pow(2, Math.floor(h / 210000)); }
    function supplyAt(h) {
      var total = 0, era = 0;
      while (era * 210000 < h) {
        var inEra = Math.min(h, (era + 1) * 210000) - era * 210000;
        total += inEra * (50 / Math.pow(2, era));
        era++;
      }
      return total;
    }

    function render() {
      var reward = rewardAt(H);
      var supply = supplyAt(H);
      var yearly = reward * 52560; // 52560 بلوك في السنة تقريبًا (10 دقايق)
      var infl = supply > 0 ? (yearly / supply) * 100 : 0;
      mHeight.set(api.fmt(H));
      mReward.set(reward >= 0.001 ? reward.toFixed(reward < 1 ? 4 : 0) : reward.toExponential(2));
      mSupply.set(api.fmt(Math.round(supply)));
      mInfl.set(infl.toFixed(2));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 44, padTop = 24, padBot = 34;
      function X(hh) { return padX + (w - padX - 18) * hh / MAXH; }
      function Y(s) { return h - padBot - (h - padTop - padBot) * (s / 21000000); }
      // منحنى العرض
      ctx.strokeStyle = '#f0b429';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (var i = 0; i <= 200; i++) {
        var hh = MAXH * i / 200;
        var s = supplyAt(hh);
        if (i === 0) ctx.moveTo(X(hh), Y(s)); else ctx.lineTo(X(hh), Y(s));
      }
      ctx.stroke();
      // خط 21 مليون
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(91,217,122,0.7)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(padX, Y(21000000)); ctx.lineTo(w - 18, Y(21000000)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'right';
      ctx.font = '600 10px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = '#5bd97a';
      ctx.fillText('21,000,000', w - 22, Y(21000000) - 6);
      // حدود الحقب
      for (var e = 1; e < 8; e++) {
        var x = X(e * 210000);
        ctx.strokeStyle = 'rgba(36,55,79,0.9)';
        ctx.beginPath(); ctx.moveTo(x, padTop); ctx.lineTo(x, h - padBot); ctx.stroke();
        ctx.fillStyle = 'rgba(150,175,205,0.75)';
        ctx.font = '500 9px ui-monospace,Menlo,Consolas,monospace';
        ctx.textAlign = 'center';
        ctx.fillText((e * 210000 / 1000) + 'k', x, h - padBot + 14);
      }
      // المؤشر الحالي
      ctx.fillStyle = '#37d6c2';
      ctx.beginPath(); ctx.arc(X(H), Y(supply), 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(55,214,194,0.5)';
      ctx.beginPath(); ctx.moveTo(X(H), padTop); ctx.lineTo(X(H), h - padBot); ctx.stroke();
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('العرض التراكمي عبر الحقب — المجموع بيتقارب لـ 21 مليون', 'Cumulative supply across eras — converging on 21 million'), padX, 14);
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#f0b429';
      ctx.fillText('\u2066' + api.t('الحقبة ' + (Math.floor(H / 210000) + 1) + ' — مكافأة ' + reward.toFixed(4) + ' BTC',
        'Era ' + (Math.floor(H / 210000) + 1) + ' — reward ' + reward.toFixed(4) + ' BTC') + '\u2069', padX, h - 8);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> سقف 21 مليون نتيجة متسلسلة هندسية، مش قرار. وكل ما العرض يكبر، التضخّم السنوي بيقل، لحد ما المكافأة تختفي.',
      '<b>Takeaway:</b> The 21 million cap is the sum of a geometric series, not a decree. As supply grows, yearly inflation shrinks, until the reward runs out.'));

    render();
    st.onDraw(function () { render(); });
  }
});
