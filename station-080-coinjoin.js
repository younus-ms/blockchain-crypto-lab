LAB.define({
  id: 'coinjoin', num: 80, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 6h6l6 12h2"/><path d="M17 6h2M5 18h2"/></svg>',
  title: { ar: 'CoinJoin: حجم مجموعة الإخفاء', en: 'CoinJoin: the size of the anonymity set' },
  subtitle: { ar: 'الخصوصية', en: 'Privacy' },
  card: { ar: 'دمج مدفوعات عدة أشخاص في معاملة واحدة. شوف مجموعة الإخفاء بتكبر إزاي، وإمتى بتنكسر.', en: 'Merging several people\u2019s payments into one transaction. See how the anonymity set grows, and when it breaks.' },
  fact: {
    ar: 'في CoinJoin، عدة أشخاص بيساهموا بمبالغ متساوية في معاملة واحدة بمخرجات متطابقة. من بره، مش واضح أي مخرج لمين: مجموعة الإخفاء = عدد المشاركين. لكن لو حد عارف الربط (منسّق خبيث، أو تحليل توقيت، أو مبالغ غير متساوية) المجموعة بترجع 1. الحساب هنا حقيقي: احتمالات الاختيار الصحيح = 1/n، وأثر الانقسام لمخرجات متساوية أو غير متساوية.',
    en: 'In a CoinJoin, several people contribute equal amounts to one transaction with identical outputs. From outside it is unclear which output belongs to whom: the anonymity set is the number of participants. But if someone knows the mapping (a malicious coordinator, timing analysis, or unequal amounts), the set collapses to one. The computation here is real: the chance of guessing right is 1/n, and unequal outputs break the equal-output assumption.'
  },
  plain: {
    ar: [
      "CoinJoin هي فكرة بسيطة: مجموعة أشخاص بيدفعوا مبالغ متساوية في معاملة واحدة، ومعاها مخرجات متطابقة. من بره، محدش يعرف أي مخرج لمين، لأن كل المخرجات شكلها واحد. مقياس الخصوصية هنا اسمه «مجموعة الإخفاء»: عدد الاحتمالات اللي مخرجك ممكن يكون واحد منهم. لو 10 مشاركين، فاحتمال تخمين المخرج الصح 10%.",
      "تخيّلها زي ما عشرة أشخاص يحطوا أوراق فئة واحدة في صندوق، وبعدين كل واحد ياخد ورقة من الصندوق. الورقة اللي في إيدك مش هي ورقتك بالضرورة، لكنها بنفس القيمة — وده بالظبط اللي بيخلي التتبع مستحيل.",
      "في الشاشة بتحدد عدد المشاركين (حتى 20)، وفي مفتاحين: «المنسّق خبيث» و«مبالغ متساوية». البرنامج بيحسب مجموعة الإخفاء: لو المنسّق خبيث، عنده خريطة الربط، فالمجموعة بترجع 1 (مكشوف تمامًا). لو المبالغ مختلفة، المخرج بيتعرف من قيمته، فالمجموعة بتقع لجزء صغير (تلت العدد تقريبًا). والاحتمال = 1 ÷ حجم المجموعة. العدّادات بتعرض المجموعة والاحتمال والحالة.",
      "الفايدة خارج الدرس إن الخصوصية الحقيقية مش «إخفاء المعاملة»، هي إن المعاملة تبان زي غيرها بالظبط. وأي تفصيلة بتفرّقها — مبلغ مختلف، توقيت مختلف، منسّق شايف الربط — بترجّع الخصوصية لأقل من اللي اتوقعت."
    ],
    en: [
      "CoinJoin is a simple idea: a group of people contribute equal amounts into one transaction with identical outputs. From outside nobody knows which output belongs to whom, because every output looks the same. The measure of privacy here is the anonymity set: the number of candidates your output could be. With ten participants the chance of guessing the right output is ten percent.",
      "Think of ten people putting notes of the same denomination into a box, then each taking one note out. The note in your hand is not necessarily yours, but it has the same value, which is exactly what makes tracing impossible.",
      "On screen you set the participant count up to twenty, with two switches: \"malicious coordinator\" and \"equal amounts\". The program computes the anonymity set. With a malicious coordinator the mapping is known, so the set collapses to one and you are fully exposed. With unequal amounts an output is identified by its value, so the set falls to a small fraction, about a third of the count. The guess chance is one over the set size, and the counters show the set, the chance and the state.",
      "Beyond the lesson, real privacy is not hiding a transaction, it is making it look exactly like the others. Any detail that makes it stand out, a different amount, a different time, a coordinator who sees the mapping, pulls privacy below what you assumed."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد المشاركين وشوف الاحتمال بيقل، بعدين فعّل «المنسّق خبيث» وشوف المجموعة بتنكسر.',
    en: 'Add participants and watch the odds fall, then turn on a malicious coordinator and watch the set collapse.'
  },
  task: { ar: 'كبّر مجموعة الإخفاء من غير ما تنكسر.', en: 'Grow the anonymity set without breaking it.' },
  schematic: false,
  source: { label: 'Bitcoin Wiki — CoinJoin and anonymity sets', url: 'https://en.bitcoin.it/wiki/CoinJoin' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var n = 5, malicious = false, equal = true;
    var mSet = api.metric({ label: { ar: 'مجموعة الإخفاء', en: 'Anonymity set' } });
    var mGuess = api.metric({ label: { ar: 'احتمال التخمين', en: 'Guess chance' }, unit: '%' });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'State' } });
    var goal = api.goal(api.t('كبّر المجموعة.', 'Grow the set.'));

    api.ui.slider(api.panel, { label: { ar: 'عدد المشاركين', en: 'Participants' }, min: 2, max: 20, step: 1, value: 5, oninput: function (v) { n = v; calc(); } });
    api.ui.toggle(api.panel, { label: { ar: 'المنسّق خبيث', en: 'Malicious coordinator' }, value: false, onLabel: { ar: 'خبيث', en: 'malicious' }, offLabel: { ar: 'أمين', en: 'honest' }, onchange: function (v) { malicious = v; calc(); } });
    api.ui.toggle(api.panel, { label: { ar: 'مبالغ متساوية', en: 'Equal amounts' }, value: true, onLabel: { ar: 'متساوية', en: 'equal' }, offLabel: { ar: 'مختلفة', en: 'unequal' }, onchange: function (v) { equal = v; calc(); } });

    function calc() {
      var set = malicious ? 1 : (equal ? n : Math.max(1, Math.floor(n / 3)));
      var guess = 1 / set * 100;
      mSet.set(String(set));
      mGuess.set(guess.toFixed(1));
      mState.set(set > 1 ? api.t('مخفي بين ' + set, 'hidden among ' + set) : api.t('مكشوف', 'exposed'));
      goal.set(set >= 10 && !malicious && equal, api.t('مجموعة ' + set + ' مشارك: التخمين ' + guess.toFixed(1) + '%.', 'A set of ' + set + ': guessing is ' + guess.toFixed(1) + '%.'));
      draw(set, guess);
    }

    function draw(set, guess) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, cx = w / 2, cy = 100;
      ctx.textAlign = 'center';
      // المدخلات
      for (var i = 0; i < n; i++) {
        var x = padX + 20 + i * ((w - padX * 2 - 40) / Math.max(1, n - 1));
        ctx.beginPath(); ctx.arc(x, 44, 9, 0, Math.PI * 2);
        ctx.fillStyle = malicious && i === 0 ? '#ef6472' : 'rgba(120,190,255,0.8)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(120,150,185,0.4)';
        ctx.beginPath(); ctx.moveTo(x, 53); ctx.lineTo(cx + (i - (n - 1) / 2) * 4, cy - 12); ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,206,120,0.9)'; ctx.fill();
      ctx.font = '700 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#0a1220'; ctx.fillText('join', cx, cy + 4);
      // المخرجات المتطابقة
      var shown = Math.min(n, 10);
      for (var j = 0; j < shown; j++) {
        var ox = padX + 20 + j * ((w - padX * 2 - 40) / Math.max(1, shown - 1));
        ctx.beginPath(); ctx.arc(ox, cy + 70, 9, 0, Math.PI * 2);
        ctx.fillStyle = set > 1 ? 'rgba(91,217,122,0.8)' : 'rgba(239,100,114,0.8)';
        ctx.fill();
      }
      ctx.textAlign = 'left';
      ctx.font = '600 11px ui-monospace,monospace';
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.fillStyle = '#cfe0f5';
      ctx.fillText('anonymity set = ' + set + '   ·   P(guess) = ' + guess.toFixed(1) + '%', padX, h - 56);
      ctx.restore();
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('كل ما المجموعة تكبر، التخمين بيصعب. أي ربط خارجي بيرجّعها لواحد.', 'The bigger the set, the harder the guess. Any outside link collapses it back to one.'), padX, h - 30);
      ctx.fillText(api.t('المخرجات المتساوية شرط: لو المبالغ مختلفة، المخرج بيتعرف من قيمته.', 'Equal outputs are the condition: with unequal amounts, an output is identified by its value.'), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الخصوصية في البلوكتشين مش إخفاء المعاملة: هي إن المعاملة تبان زي غيرها. مجموعة الإخفاء هي المقياس الحقيقي.',
      '<b>Takeaway:</b> Blockchain privacy is not hiding the transaction: it is making it look like the others. The anonymity set is the real measure.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
