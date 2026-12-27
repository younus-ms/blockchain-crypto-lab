LAB.define({
  id: 'coin-selection', num: 22, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><circle cx="8" cy="16" r="2.5"/><circle cx="16" cy="16" r="2.5"/></svg>',
  title: { ar: 'اختيار العملات: الجشع مش دايمًا الأفضل', en: 'Coin selection: greedy is not always best' },
  subtitle: { ar: 'المحفظة', en: 'Wallet' },
  card: { ar: 'قارن الاختيار الجشع (الأكبر أولًا) ببحث شامل: الباقي والرسوم وحجم المعاملة.', en: 'Compare greedy selection (largest first) with an exhaustive search: change, fee and transaction size.' },
  fact: {
    ar: 'المحفظة لازم تختار مخرجات تغطي المبلغ. الطريقة الشائعة «الأكبر أولًا» سريعة لكنها بتطلع باقي كبير ورسوم أكبر. البحث الشامل (branch and bound) بيدوّر على تركيبة تغطي المبلغ بأقل باقي ممكن، وده بيفرق في الخصوصية والرسوم. الحساب هنا حقيقي: بيتجرّب كل التركيبات (2^10 كحد أقصى) ويقارن.',
    en: 'A wallet must choose outputs that cover the amount. The common "largest first" rule is fast but often produces large change and higher fees. An exhaustive search (branch and bound) looks for the combination that covers the amount with the least change, which affects privacy and fees. The computation here is real: every combination is tried (up to 2^10) and compared.'
  },
  plain: {
    ar: [
      "لما المحفظة تختار عملات تدفع بيها، عندها قرار حقيقي: فيه أكتر من تركيبة تكفي المبلغ، وكل تركيبة ليها نتيجة مختلفة. الطريقة الشائعة اسمها «الأكبر أولًا» (جشع): تاخد أكبر عملة، ولو ما كفتش تاخد اللي بعدها، وده سريع بس ممكن يطلع باقي كبير. البحث الشامل بيجرّب كل التركيبات الممكنة ويختار اللي تغطي المبلغ بأقل زيادة، والباقي الأصغر معناه معاملة أصغر وخصوصية أحسن ورسوم أقل.",
      "تخيّلها زي ما تملأ شنطة سفر بحد وزن: أسرع طريقة إنك تحط أكبر حاجة الأول، لكن ممكن تفضل مساحة مش مستغلة أو تطلع فوق الحد؛ لو فكرت شوية في التركيبة، بتملأ الشنطة أدق.",
      "في الشاشة عشر عملات من 8 لـ0.2 بيتكوين. عندك منزلق للمبلغ، والبرنامج بيحسب بطريقتين: الجشع بياخد الأكبر فالأكبر لحد ما يغطي، والبحث الشامل بيجرّب كل التركيبات (2 أس 10 = 1024 تركيبة كحد أقصى) ويختار أقل مجموع فوق المبلغ. العدّادات بتوريك الباقي في الحالتين، وعدد المدخلات في كل طريقة، والرسوم. الرسوم بتتحسب من حجم تقديري: 11 بايت ثابتة + 68 بايت لكل مدخل + 31 بايت للمخرج، مضروبة في 10 سات لكل بايت افتراضي. كل ما مدخلات أكتر، المعاملة أكبر، والرسوم أعلى.",
      "الفايدة خارج الدرس إن اختيار العملات توازن بين تلات حاجات: الرسوم (حجم المعاملة)، الخصوصية (الباقي بيربط عناوين)، والتكلفة الحسابية. وكل محفظة بتختار سياستها، وإنت اللي بتدفع الفرق."
    ],
    en: [
      "When a wallet picks coins to pay with, it faces a real decision: more than one combination covers the amount, and each combination ends differently. The common approach is largest-first, or greedy: take the biggest coin, then the next if that was not enough. It is fast, but it often leaves a large change. An exhaustive search tries every possible combination and picks the one that covers the amount with the least excess, and smaller change means a smaller transaction, better privacy and lower fees.",
      "Think of filling a suitcase against a weight limit. The quick way is to put the biggest item in first, which may leave usable space or overshoot; a little thought about the combination packs the case more tightly.",
      "The screen holds ten coins from 8 down to 0.2 bitcoin. A slider sets the amount and the program solves it two ways: greedy takes the largest and works down until the amount is covered, while the exhaustive search tries all combinations (2 to the 10, so 1024 at most) and picks the smallest total above the amount. The counters show the change in each case, the number of inputs each approach needs, and the fee. Fees come from an estimated size: 11 fixed bytes, plus 68 bytes per input, plus 31 bytes for the output, times a declared ten satoshis per byte. More inputs mean a bigger transaction and a higher fee.",
      "Beyond the lesson, coin selection trades three things against each other: fees, which follow transaction size; privacy, since change links addresses; and computation. Every wallet picks a policy, and you pay for that choice."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر المبلغ لحد ما الجشع يطلع باقي كبير والبحث الشامل يلاقي تركيبة أدق.',
    en: '<b>Try this:</b> change the amount until greedy leaves a large change and the exhaustive search finds a tighter fit.'
  },
  schematic: false,
  source: { label: 'Bitcoin Core — coin selection (Branch and Bound)', url: 'https://github.com/bitcoin/bitcoin/blob/master/src/wallet/coinselection.cpp' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var coins = [8, 5, 3, 2, 1.5, 1, 0.8, 0.5, 0.3, 0.2];
    var amount = 7.4, feeRate = 10; // sat/vB
    var mGreedy = api.metric({ label: { ar: 'الجشع: باقي', en: 'Greedy: change' }, unit: 'BTC' });
    var mBest = api.metric({ label: { ar: 'الأفضل: باقي', en: 'Best: change' }, unit: 'BTC' });
    var mInputs = api.metric({ label: { ar: 'عدد المدخلات', en: 'Inputs' } });
    var mFee = api.metric({ label: { ar: 'الرسوم', en: 'Fee' }, unit: 'sats' });

    api.ui.slider(api.panel, { label: { ar: 'المبلغ', en: 'Amount' }, min: 0.5, max: 20, step: 0.1, value: amount,
      format: function (v) { return '\u2066' + v.toFixed(1) + ' BTC\u2069'; }, oninput: function (v) { amount = v; render(); } });

    function greedy() {
      var sorted = coins.slice().sort(function (a, b) { return b - a; });
      var picked = [], sum = 0;
      for (var i = 0; i < sorted.length; i++) {
        if (sum >= amount) break;
        picked.push(sorted[i]); sum += sorted[i];
      }
      return { picked: picked, sum: sum };
    }
    function best() {
      var n = coins.length, bestSet = null, bestSum = Infinity;
      for (var mask = 1; mask < (1 << n); mask++) {
        var sum = 0, cnt = 0;
        for (var i = 0; i < n; i++) if (mask & (1 << i)) { sum += coins[i]; cnt++; }
        if (sum >= amount && (sum < bestSum || (sum === bestSum && cnt < (bestSet ? bestSet.length : 99)))) {
          bestSum = sum; bestSet = [];
          for (var j = 0; j < n; j++) if (mask & (1 << j)) bestSet.push(coins[j]);
        }
      }
      return { picked: bestSet || [], sum: bestSum === Infinity ? 0 : bestSum };
    }

    function render() {
      var g = greedy(), b = best();
      var gChange = Math.max(0, g.sum - amount), bChange = Math.max(0, b.sum - amount);
      mGreedy.set(gChange.toFixed(4));
      mBest.set(bChange.toFixed(4));
      mInputs.set(g.picked.length + ' / ' + b.picked.length);
      var vsize = 11 + g.picked.length * 68 + 31; // تقدير حجم معاملة P2WPKH بالبايت
      mFee.set(api.fmt(Math.round(vsize * feeRate)));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      function bar(y, label, set, sum, color) {
        ctx.textAlign = 'left';
        ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = color;
        ctx.fillText(label, padX, y - 6);
        var x = padX, totalW = w - padX * 2, maxSum = 20;
        set.forEach(function (c) {
          var bw = totalW * c / maxSum;
          ctx.fillStyle = color + '44';
          ctx.strokeStyle = color;
          ctx.fillRect(x, y, bw - 2, 26);
          ctx.strokeRect(x, y, bw - 2, 26);
          ctx.textAlign = 'center';
          ctx.font = '600 9.5px ui-monospace,Menlo,Consolas,monospace';
          ctx.fillStyle = 'rgba(230,240,250,0.9)';
          ctx.fillText(c, x + bw / 2 - 1, y + 17);
          x += bw;
        });
        // خط المبلغ المطلوب
        var ax = padX + totalW * amount / maxSum;
        ctx.strokeStyle = '#ef6472';
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(ax, y - 4); ctx.lineTo(ax, y + 30); ctx.stroke();
        ctx.setLineDash([]);
        ctx.textAlign = 'left';
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = '#ef6472';
        ctx.fillText(api.t('المطلوب', 'amount'), ax + 4, y + 40);
        ctx.fillStyle = color;
        ctx.fillText(api.t('الباقي ' + Math.max(0, sum - amount).toFixed(4) + ' BTC', 'change ' + Math.max(0, sum - amount).toFixed(4) + ' BTC'), padX, y + 40);
      }
      bar(46, api.t('الجشع (الأكبر أولًا)', 'greedy (largest first)'), g.picked, g.sum, '#f7b23f');
      bar(140, api.t('البحث الشامل', 'exhaustive search'), b.picked, b.sum, '#37d6c2');
      ctx.textAlign = 'left';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('الرسوم هنا محسوبة من حجم تقديري لمعاملة SegWit بمعدل ' + feeRate + ' سات/بايت·افتراضي.',
        'Fees here come from an estimated SegWit transaction size at ' + feeRate + ' sat/vB.'), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> اختيار العملات مش تفصيلة: بيحدد الباقي (خصوصية) وحجم المعاملة (رسوم). الطريقة السريعة غالبًا أغلى.',
      '<b>Takeaway:</b> Coin selection is not a detail: it sets the change (privacy) and the transaction size (fees). The fast rule is often the expensive one.'));

    render();
    st.onDraw(function () { render(); });
  }
});
