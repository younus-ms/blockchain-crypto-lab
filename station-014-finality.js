LAB.define({
  id: 'finality', num: 14, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"/></svg>',
  title: { ar: 'النهائية: إمتى البلوك ميتغيّرش خلاص؟', en: 'Finality: when is a block settled for good?' },
  subtitle: { ar: 'BFT / Casper', en: 'BFT / Casper' },
  card: { ar: 'حرّك نسبة الأصوات على نقاط الفحص وشوف متى تبقى «مبرَّرة» ومتى تبقى «نهائية».', en: 'Move the vote share on checkpoints and watch when they become justified, then finalized.' },
  fact: {
    ar: 'في إجماع BFT محتاج أغلبية⅔ (أكتر من الثلثين) عشان تقرر. في Casper FFG على إيثريوم، لو ⅔ من الحصص صوّتوا على نقطة فحص بقت «مبرَّرة»، ولو نقطتين متتاليتين اتبرّروا، الأولى بقت «نهائية» — يعني مش ممكن ترجع إلا لو ثلث الحصص على الأقل اتقصّ (خسارة اقتصادية). الحساب هنا: مجموع الأصوات مقارنة بالعتبة، والنهائية بتتطلب تبرير متتالي.',
    en: 'BFT consensus needs a two-thirds majority to decide. In Ethereum\'s Casper FFG, when two-thirds of stake votes for a checkpoint it becomes justified; when two consecutive checkpoints are justified, the earlier one becomes finalized, meaning it cannot be reverted unless at least a third of the stake is slashed. The arithmetic here compares the vote weight with the threshold, and finality requires consecutive justification.'
  },
  plain: {
    ar: [
      "في إثبات العمل، البلوك «مستقر» لما يعدّي عليه وقت وبلوكات. في إجماع BFT اللي بيستخدمه إثبات الحصّة، الحكاية قرار مش وقت: لو تلتين الحصص (أكتر من 66.6%) صوّتوا على نقطة فحص، النقطة بتبقى «مبرَّرة». ولو نقطتين ورا بعض اتبرّروا، الأولى بتبقى «نهائية»، يعني ما ينفعش ترجع إلا لو تلت الحصص على الأقل اتقصّ، وده خسارة اقتصادية ضخمة.",
      "تخيّلها زي لجنة بتصوّت على قرار: لازم نصاب معيّن يوافق، والقرار ما بيبقاش نهائي غير لما جلستين ورا بعض يثبتوا نفس الاتجاه. مش مسألة إنك تستنى أسبوع، مسألة إن العدد المطلوب تحقق مرتين.",
      "الأرقام على الشاشة: المنزلق بيحدد نسبة الحصص المصوّتة. العتبة مرسومة بخط متقطع عند ⅔ بالظبط. لو النسبة 67% أو أكتر، النقطة مبرَّرة؛ ولو 66% أو أقل، مرفوضة. «نهائية» بتتطلب إن النقطة الحالية مبرَّرة والنقطة اللي قبلها مبرَّرة كذلك، وده اللي البرنامج بيحسبه مع كل ضغطة على «دور جديد». «آخر نقطة نهائية» بيدوّر على آخر نقطة اتحقق فيها الشرطين. الشاشة بتحتفظ بستة أدوار بس، وبتشيل الأقدم، عشان تشوف النمط من غير ما الرسم يزحم.",
      "الفايدة خارج الدرس إن ده بيغيّر طريقة تعاملك مع التأكيدات: في شبكة BFT، التأكيد النهائي معروف بعدد دورات محدد، مش احتمال بيقل بمرور الوقت، والمقابل إن الشبكة لازم تفضل متصلة — لو التصويت اتقطع، النهائية بتتوقف تمامًا."
    ],
    en: [
      "Under proof of work a block becomes settled as time and blocks pass. Under the BFT consensus that proof of stake uses, the matter is a decision rather than a wait: when two thirds of the stake, meaning more than 66.6 percent, votes for a checkpoint, that checkpoint becomes justified. When two consecutive checkpoints are justified, the earlier one becomes finalized, which means it cannot be reverted unless at least a third of the stake is slashed, and that is a huge economic loss.",
      "Picture a committee voting on a resolution. A quorum has to agree, and the decision only becomes final when two sittings in a row confirm the same direction. It is not about waiting a week; it is about the required count being reached twice.",
      "The numbers on screen: the slider sets the voting share. The threshold is drawn as a dashed line at exactly two thirds. At 67 percent or more the checkpoint is justified; at 66 or below it is rejected. Finality requires the current checkpoint to be justified and the one before it to be justified as well, which is what the program checks on every press of \"next epoch\". \"Last finalized\" searches back for the most recent checkpoint that met both conditions. The screen keeps only six epochs and drops the oldest, so the pattern stays visible without crowding the drawing.",
      "This changes how you read confirmations. On a BFT chain finality arrives after a definite number of rounds rather than as a probability shrinking with time, and the price is that the network must stay connected: cut the voting and finality stops outright."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الأصوات 60% وشوف التبرير بيتوقف، بعدين 70% وشوف النهائية بتتحقق بعد دورين.',
    en: '<b>Try this:</b> set votes to 60% and watch justification stall, then 70% and watch finality land after two epochs.'
  },
  schematic: false,
  source: { label: 'Casper FFG paper (Buterin & Griffith) — justification and finality rules', url: 'https://arxiv.org/abs/1710.09437' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var vote = 72, epochs = [];
    var mJust = api.metric({ label: { ar: 'أصوات التبرير', en: 'Justify votes' }, unit: '%' });
    var mFinal = api.metric({ label: { ar: 'آخر نقطة نهائية', en: 'Last finalized' } });
    var mState = api.metric({ label: { ar: 'حالة النقطة الأخيرة', en: 'Latest checkpoint' } });

    api.ui.slider(api.panel, {
      label: { ar: 'نسبة الحصص المصوّتة', en: 'Voting stake share' }, min: 30, max: 100, step: 1, value: vote,
      format: function (v) { return '\u2066' + v + '%\u2069'; },
      oninput: function (v) { vote = v; build(); }
    });
    api.ui.button(api.panel, { label: { ar: 'دور جديد', en: 'Next epoch' }, onclick: function () { push(); } });
    api.ui.button(api.panel, { label: { ar: 'ابدأ من جديد', en: 'Restart' }, onclick: function () { epochs = []; build(); } });

    function push() {
      var justified = vote >= 67;
      var prevJust = epochs.length ? epochs[epochs.length - 1].justified : false;
      epochs.push({ votes: vote, justified: justified, finalized: justified && prevJust });
      if (epochs.length > 6) epochs.shift();
      build();
    }
    function build() {
      var justified = vote >= 67;
      var prevJust = epochs.length ? epochs[epochs.length - 1].justified : false;
      var last = epochs.length ? epochs[epochs.length - 1] : null;
      mJust.set(vote.toFixed(0));
      mJust.tone(justified ? '#5bd97a' : '#ef6472');
      var fin = -1;
      epochs.forEach(function (e, i) { if (e.finalized) fin = i; });
      mFinal.set(fin >= 0 ? 'E' + (fin + 1) : api.t('لا شيء', 'none'));
      mState.set(last ? (last.finalized ? api.t('نهائية', 'finalized') : last.justified ? api.t('مبرَّرة', 'justified') : api.t('مرفوضة', 'rejected'))
        : api.t('—', '—'));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 34, y = h * 0.42;
      // عتبة ⅔
      var bw = w - padX * 2;
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(padX, y, bw, 26);
      ctx.fillStyle = justified ? 'rgba(91,217,122,0.55)' : 'rgba(239,100,114,0.5)';
      ctx.fillRect(padX, y, bw * vote / 100, 26);
      var tx = padX + bw * 2 / 3;
      ctx.strokeStyle = '#f0b429';
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(tx, y - 8); ctx.lineTo(tx, y + 34); ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'center';
      ctx.font = '600 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#f0b429';
      ctx.fillText('⅔', tx, y - 14);
      ctx.font = '700 12px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#eaf1fa';
      ctx.fillText('\u2066' + vote + '%\u2069', padX + bw * vote / 100 - 20, y + 18);

      // سلسلة النقاط
      var n = Math.max(4, epochs.length);
      var cw = Math.min(96, (w - padX * 2) / n - 10);
      for (var i = 0; i < n; i++) {
        var e = epochs[i];
        var x = padX + i * (cw + 12);
        ctx.fillStyle = !e ? 'rgba(12,20,33,0.9)' : e.finalized ? 'rgba(91,217,122,0.16)' : e.justified ? 'rgba(240,180,41,0.14)' : 'rgba(239,100,114,0.12)';
        ctx.strokeStyle = !e ? '#24374f' : e.finalized ? '#5bd97a' : e.justified ? '#f0b429' : '#ef6472';
        ctx.lineWidth = 1.4;
        ctx.fillRect(x, y + 70, cw, 44);
        ctx.strokeRect(x, y + 70, cw, 44);
        ctx.fillStyle = 'rgba(220,232,245,0.95)';
        ctx.font = '600 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillText('E' + (i + 1), x + cw / 2, y + 88);
        ctx.font = '500 9px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = !e ? 'rgba(120,140,165,0.7)' : e.finalized ? '#9ef0b4' : e.justified ? '#ffd88a' : '#ffb3bc';
        ctx.fillText(!e ? '—' : e.finalized ? api.t('نهائية', 'final') : e.justified ? api.t('مبرَّرة', 'justified') : api.t('مرفوضة', 'rejected'), x + cw / 2, y + 104);
        if (i < n - 1) {
          ctx.strokeStyle = 'rgba(120,160,200,0.35)';
          ctx.beginPath(); ctx.moveTo(x + cw, y + 92); ctx.lineTo(x + cw + 12, y + 92); ctx.stroke();
        }
      }
      ctx.textAlign = 'left';
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('النهائية بتحتاج تبرير دورين متتاليين. النقطة النهائية مش بترجع إلا بثمن اقتصادي كبير.',
        'Finality needs two consecutive justifications. A finalized checkpoint only reverts at a large economic cost.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> النهائية في BFT مش احتمال بمرور الوقت زي ناكاموتو: هي قرار بعتبة ⅔ وقابل للتحقق فورًا. المقابل إن الشبكة لازم تكون متصلة، وإلا القرار بيتوقف.',
      '<b>Takeaway:</b> BFT finality is not a probability that grows with time like Nakamoto consensus: it is a two-thirds threshold decision you can check immediately. The trade-off is that the network must stay connected, or decisions stall.'));

    for (var i = 0; i < 3; i++) epochs.push({ votes: vote, justified: vote >= 67, finalized: i > 0 && vote >= 67 });
    build();
    st.onDraw(function () { build(); });
  }
});
