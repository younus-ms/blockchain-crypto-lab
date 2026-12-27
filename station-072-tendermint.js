LAB.define({
  id: 'tendermint', num: 72, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/><circle cx="18" cy="18" r="2.5"/></svg>',
  title: { ar: 'Tendermint: ثلثين وإقفال', en: 'Tendermint: two thirds and a lock' },
  subtitle: { ar: 'الإجماع', en: 'Consensus' },
  card: { ar: 'وزّع القوة التصويتية على 4 مدققين وشوف امتى البلوك بيتقفل، وإيه اللي بيحصل لو الثلثين مش موجودين.', en: 'Spread voting power across four validators and see when a block finalises, and what happens when two thirds are not there.' },
  fact: {
    ar: 'Tendermint بيدور على 2/3+ من القوة التصويتية: prevote ثم precommit، والبلوك بيتقفل لما 2/3 يوقّعوا precommit على نفس البلوك. لو القوة متوزعة على أكتر من ثلث، مفيش قرار: البروتوكول بيقف (liveness) لكن مش بيكذب (safety). الحساب هنا حقيقي: النصاب محسوب من مجموع القوة، والقرار بيتحدد لما الوزن المؤيد يعدّي الحد.',
    en: 'Tendermint needs more than two thirds of voting power: prevote then precommit, and a block finalises when two thirds precommit on it. If power is spread so no side reaches two thirds, nothing is decided: the protocol stalls (liveness) but does not lie (safety). The computation here is real: the threshold comes from total power, and the decision is taken when the yes weight crosses it.'
  },
  plain: {
    ar: [
      "Tendermint (وخليفته CometBFT) بيشتغل بمنطق مختلف شوية عن PBFT: كل مدقق عنده «قوة تصويتية» مش صوت واحد، والبروتوكول بيدور على أكتر من ثلثين القوة، مش عدد رؤوس. المراحل: prevote ثم precommit، والبلوك بيتقفل لما أكتر من ثلثين القوة توقّع precommit على نفس البلوك. لو القوة متوزعة بحيث مفيش جانب يوصل للثلثين، مفيش قرار: البروتوكول بيقف.",
      "تخيّلها زي ما تحمل صندوق تقيل: لو أكتر من تلتين الناس شدوا في نفس الاتجاه، الصندوق بيتحرك؛ ولو الشد متفرق، الصندوق بيفضل مكانه. مفيش حالة «الصندوق اتحرك نص حركة»، إما اتحرك إما لأ.",
      "في الشاشة أربع مدققين، وكل واحد ليه قوة بتحددها بالمنزلق (افتراضي 40 و30 و20 و10). البرنامج بيحسب نسبة القوة اللي بتصوّت فعليًا (بعد استبعاد اللي offline)، ويقارنها بخط الثلثين المرسوم على الشريط. لو النسبة عدّت 66.7%، البلوك بيتقفل. لو نزّلت مدققين offline، أو وزّعت القوة بالتساوي، النسبة بتنزل تحت الخط والعدّاد بيقول «وقف» — مش «غلط»، وقف.",
      "الفايدة خارج الدرس إن ده يوضّح الفرق بين «السلامة» و«الحياة»: البروتوكول بيفضّل يقف على إنه يقفل بلوك ممكن يتلغي بعدين. وده اللي بيفسّر ليه بعض الشبكات بتوقف تمامًا لما الثلثين ما بيتحققوش، بدل ما تكمل بسرعة وبتاريخ ممكن ينقلب."
    ],
    en: [
      "Tendermint, and its successor CometBFT, works a little differently from PBFT: each validator holds voting power rather than a single vote, and the protocol looks for more than two thirds of the power rather than a head count. The phases are prevote then precommit, and a block finalises when more than two thirds of the power precommits on the same block. If power is spread so no side reaches two thirds, nothing is decided and the protocol stalls.",
      "Think of lifting a heavy crate. If more than two thirds of the people pull in the same direction it moves; if the pulling is scattered it stays put. There is no state of \"half moved\", it either moves or it does not.",
      "On screen there are four validators, each with power you set by a slider, 40, 30, 20 and 10 by default. The program computes the share of power actually voting, after excluding those offline, and compares it with the two-thirds line drawn on the bar. Cross 66.7 percent and the block finalises. Take validators offline, or spread the power evenly, and the share falls below the line and the counter reads stalled, not wrong, stalled.",
      "Beyond the lesson this makes the difference between safety and liveness concrete. The protocol prefers to stop rather than finalise a block that might later be undone. That is why some networks halt outright when two thirds cannot be reached, instead of racing ahead with a history that may flip."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي أليس لوحدها فوق الثلثين، بعدين وزّع القوة بالتساوي وشوف الوقوف.',
    en: 'Give Alice more than two thirds alone, then split power evenly and watch it stall.'
  },
  task: { ar: 'وصّل البروتوكول لقرار.', en: 'Get the protocol to a decision.' },
  schematic: false,
  source: { label: 'Tendermint / CometBFT consensus specification', url: 'https://docs.cometbft.com/main/spec/consensus/consensus' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var weights = [40, 30, 20, 10];
    var offline = 0;
    var mVotes = api.metric({ label: { ar: 'الوزن المصوّت', en: 'Voting weight' }, unit: '%' });
    var mNeed = api.metric({ label: { ar: 'المطلوب', en: 'Needed' }, unit: '%' });
    var mVerdict = api.metric({ label: { ar: 'القرار', en: 'Decision' } });
    var goal = api.goal(api.t('وصّل لقرار.', 'Reach a decision.'));

    var sliders = [];
    ['أليس', 'بوب', 'كارول', 'ديف'].forEach(function (name, i) {
      sliders.push(api.ui.slider(api.panel, {
        label: { ar: 'قوة ' + name, en: name + ' power' }, min: 0, max: 100, step: 5, value: weights[i],
        format: function (v) { return v + '%'; },
        oninput: function (v) { weights[i] = v; calc(); }
      }));
    });
    api.ui.slider(api.panel, { label: { ar: 'مدققين offline', en: 'Offline validators' }, min: 0, max: 3, step: 1, value: 0, oninput: function (v) { offline = v; calc(); } });

    function calc() {
      var total = weights.reduce(function (a, b) { return a + b; }, 0) || 1;
      // آخر offline مدققين مش بيصوّتوا
      var voting = 0;
      for (var i = 0; i < weights.length - offline; i++) voting += weights[i];
      var pct = voting / total * 100;
      var need = 66.67;
      var decided = pct > need;
      mVotes.set(pct.toFixed(1));
      mNeed.set('> 66.7');
      mVerdict.set(decided ? api.t('اتقفل', 'finalised') : api.t('وقف', 'stalled'));
      goal.set(decided, decided ? api.t('الوزن المصوّت ' + pct.toFixed(1) + '% عدّى الثلثين: البلوك اتقفل.', 'Voting weight ' + pct.toFixed(1) + '% crossed two thirds: the block finalised.') : api.t('أقل من ثلثين: مفيش قرار، والبروتوكول مستني.', 'Below two thirds: no decision, the protocol waits.'));
      draw(pct, decided);
    }

    function draw(pct, decided) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, barY = 60, barH = 30, barW = w - padX * 2;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('شريط القوة التصويتية', 'Voting power bar'), padX, 24);
      var total = weights.reduce(function (a, b) { return a + b; }, 0) || 1;
      var x = padX;
      var colors = ['rgba(120,190,255,0.85)', 'rgba(91,217,122,0.85)', 'rgba(255,206,120,0.85)', 'rgba(190,150,255,0.85)'];
      weights.forEach(function (wt, i) {
        var wd = wt / total * barW;
        ctx.fillStyle = i >= weights.length - offline ? 'rgba(120,140,165,0.35)' : colors[i];
        ctx.fillRect(x, barY, wd, barH);
        if (wd > 26) {
          ctx.font = '600 9.5px ui-monospace,monospace';
          ctx.fillStyle = '#0a1220';
          ctx.fillText(wt + '%', x + 6, barY + 19);
        }
        x += wd;
      });
      // خط الثلثين
      var tx = padX + barW * 0.6667;
      ctx.strokeStyle = '#ff6b7a';
      ctx.beginPath(); ctx.moveTo(tx, barY - 8); ctx.lineTo(tx, barY + barH + 8); ctx.stroke();
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#ff6b7a';
      ctx.fillText(api.t('الثلثين', 'two thirds'), tx - 18, barY - 14);
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = decided ? '#5bd97a' : '#ffce78';
      ctx.fillText(decided ? api.t('اتقفل: ' + pct.toFixed(1) + '% صوّت', 'finalised: ' + pct.toFixed(1) + '% voted') : api.t('وقف: ' + pct.toFixed(1) + '% بس صوّت', 'stalled: only ' + pct.toFixed(1) + '% voted'), padX, barY + barH + 34);
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('البروتوكول بيفضّل يقف على إنه يكذب: السلامة قبل الحياة.', 'The protocol prefers to stall rather than lie: safety before liveness.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الثلثين مش رقم تحكّم: هو أصغر حد يمنع مجموعتين متناقضتين من إنهم يقفلوا في نفس الوقت.',
      '<b>Takeaway:</b> Two thirds is not a knob: it is the smallest threshold that stops two conflicting groups from finalising at the same time.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
