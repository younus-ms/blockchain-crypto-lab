LAB.define({
  id: 'difficulty', num: 8, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 18h16M6 18V9M12 18V5M18 18v-6"/><path d="M3 6l4-2 4 3 4-3 4 2"/></svg>',
  title: { ar: 'تعديل الصعوبة: الشبكة بتعدّل نفسها', en: 'Difficulty adjustment: the network corrects itself' },
  subtitle: { ar: 'الصعوبة', en: 'Difficulty' },
  card: { ar: 'كل 2016 بلوك، الشبكة بتقيس الوقت الفعلي وتعدّل الصعوبة عشان تفضل 10 دقايق للبلوك.', en: 'Every 2016 blocks the network measures how long the epoch took and retunes difficulty to keep blocks at ten minutes.' },
  fact: {
    ar: 'القاعدة في البيتكوين: كل 2016 بلوك (أسبوعين تقريبًا) العقد بتقارن الوقت الفعلي بالوقت المستهدف (2016 × 10 دقايق = 201600 ثانية). الصعوبة الجديدة = القديمة × (الوقت الفعلي ÷ 201600)، ومحدودة بتغيير 4× فوق أو 4× تحت في المرة الواحدة. لو المعدّنين زوّدوا الأجهزة والبلوكات بقت أسرع، الصعوبة تزيد تلقائيًا، والعكس.',
    en: 'The Bitcoin rule: every 2016 blocks (about two weeks) a node compares the actual time the epoch took with the target (2016 × 10 minutes = 201,600 seconds). New difficulty = old × (actual / 201,600), clamped to a factor of four up or down per adjustment. If miners add hardware and blocks come faster, difficulty rises on its own; if they leave, it falls.'
  },
  plain: {
    ar: [
      "الشبكة عايزة بلوك كل 10 دقايق تقريبًا، بس قوة التعدين بتتغيّر: ناس بتدخل أجهزة جديدة، وناس بتطفي. عشان كده البيتكوين فيها قاعدة تصحيح ذاتي: كل 2016 بلوك (حوالي أسبوعين) كل عقدة بتعدّ الوقت اللي الدورة دي خدته فعلًا، وتقارنه بالوقت المفروض وهو 2016 × 10 دقايق = 201,600 ثانية. لو الدورة خلصت أسرع، معناها الأجهزة زادت، فالصعوبة تزيد. لو خلصت أبطأ، الصعوبة تنزل.",
      "تخيّلها زي ترموستات التكييف: مش حد بيقعد يراقب ويقول «زوّد التبريد»، الجهاز بيقيس الحرارة ويعدّل نفسه بنفسه. هنا الحرارة هي زمن البلوك، والتبريد هو الصعوبة، والقياس بيحصل كل أسبوعين مش كل دقيقة.",
      "الحساب على الشاشة: الصعوبة الجديدة = القديمة × (201600 ÷ الزمن الفعلي للدورة). لو متوسط البلوك 5 دقايق بدل 10، الدورة بتاخد نص الوقت، فالنسبة تبقى 201600 ÷ 100800 = 2، والصعوبة تتضاعف. عند 20 دقيقة النسبة 0.5 والصعوبة تنزل للنص. فيه حد أقصى للتغيير في المرة الواحدة: 4 أضعاف فوق أو 4 أضعاف تحت، عشان تقلّب واحد ما يهزّ الشبكة. الرسم بيحسب 12 دورة متتالية بنفس المعدل، والخط مرسوم بمقياس لوغاريتمي لأن الصعوبة بتتضاعف فبتطلع أرقام ضخمة بسرعة، والسطر اللي تحت بيقول كل دورة خدت كام ساعة بدل 336 ساعة المفروضة.",
      "الفايدة خارج الدرس إن ده أوضح مثال على نظام بيصحّح نفسه من غير مدير: مفيش لجنة بتقرر الصعوبة، فيه معادلة كل عقدة بتحسبها لوحدها وبتوصل لنفس الرقم، وده اللي بيخلي الإصدار المنتظم للعملة حاجة مضمونة مش وعد."
    ],
    en: [
      "The network wants a block roughly every ten minutes, but mining power keeps moving: some people plug in new machines, others switch off. So Bitcoin carries a self-correcting rule. Every 2016 blocks, about two weeks, each node measures how long that stretch actually took and compares it with the intended 2016 × 10 minutes = 201,600 seconds. If the stretch ran fast, more hardware is at work and difficulty rises. If it ran slow, difficulty falls.",
      "Think of a thermostat. Nobody sits watching and deciding to cool harder; the device measures the temperature and adjusts itself. Here the temperature is block time, the cooling is difficulty, and the measurement happens every two weeks rather than every minute.",
      "The arithmetic on screen: new difficulty = old × (201,600 ÷ the time the epoch actually took). If blocks average five minutes instead of ten, the epoch takes half the time, the ratio is 201,600 ÷ 100,800 = 2, and difficulty doubles. At twenty minutes the ratio is 0.5 and difficulty halves. One adjustment is capped at four times up or four times down, so a single wild swing cannot shake the network. The chart runs twelve consecutive epochs at the rate you set, drawn on a log scale because doubling quickly produces huge numbers, and the line underneath reports how many hours each epoch took against the intended 336.",
      "Outside the classroom this is the clearest example of a system that corrects itself with no manager. No committee sets difficulty; one equation is computed independently by every node, all of them land on the same number, and that is what makes the steady issuance of the currency a fact rather than a promise."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي متوسط البلوك 5 دقايق (ضِعف السرعة) وشوف الصعوبة بتضرب في 2 كل دورة. بعدين خلّيه 20 دقيقة وشوفها بتنزل للنص.',
    en: '<b>Try this:</b> set the average block time to five minutes (twice as fast) and watch difficulty double each epoch. Then set twenty minutes and watch it halve.'
  },
  schematic: false,
  source: { label: 'Bitcoin Core — pow.cpp GetNextWorkRequired (2016-block retarget)', url: 'https://github.com/bitcoin/bitcoin/blob/master/src/pow.cpp' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var blockSec = 600;       // متوسط زمن البلوك الحالي
    var epochs = 12;
    var startDiff = 1;

    var mNew = api.metric({ label: { ar: 'الصعوبة الجديدة', en: 'New difficulty' }, unit: '×' });
    var mChange = api.metric({ label: { ar: 'التغيير', en: 'Change' }, unit: '%' });
    var mTarget = api.metric({ label: { ar: 'زمن البلوك المستهدف', en: 'Target block time' }, unit: 's' });

    api.ui.slider(api.panel, {
      label: { ar: 'متوسط زمن البلوك في الدورة', en: 'Average block time this epoch' }, min: 60, max: 1800, step: 30, value: blockSec,
      format: function (v) { return (v / 60).toFixed(1) + ' min'; },
      oninput: function (v) { blockSec = v; render(); }
    });

    function series() {
      var out = [startDiff], d = startDiff;
      for (var i = 0; i < epochs; i++) {
        var actual = 2016 * blockSec;
        var ratio = 201600 / actual;                 // أسرع = نسبة أكبر = صعوبة أعلى
        ratio = Math.max(0.25, Math.min(4, ratio));  // حد 4× لكل تعديل
        d = d * ratio;
        out.push(d);
      }
      return out;
    }

    function render() {
      var s = series();
      var lastRatio = 201600 / (2016 * blockSec);
      var clamped = Math.max(0.25, Math.min(4, lastRatio));
      mNew.set(s[s.length - 1].toFixed(2));
      mChange.set(((clamped - 1) * 100).toFixed(1));
      mChange.tone(clamped >= 1 ? '#f7b23f' : '#4aa8e0');
      mTarget.set('600');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 46, padTop = 26, padBot = 34;
      var maxD = Math.max.apply(null, s);
      var minD = Math.min.apply(null, s);
      var logMin = Math.log10(Math.max(0.01, minD)), logMax = Math.log10(Math.max(0.02, maxD));
      if (logMax - logMin < 0.2) { logMax = logMin + 0.2; }
      function X(i) { return padX + (w - padX - 16) * i / (s.length - 1); }
      function Y(v) {
        var t = (Math.log10(Math.max(0.001, v)) - logMin) / (logMax - logMin);
        return h - padBot - (h - padTop - padBot) * t;
      }
      // شبكة أفقية
      ctx.strokeStyle = 'rgba(36,55,79,0.8)';
      ctx.lineWidth = 1;
      for (var g = 0; g <= 4; g++) {
        var yv = padTop + (h - padTop - padBot) * g / 4;
        ctx.beginPath(); ctx.moveTo(padX, yv); ctx.lineTo(w - 16, yv); ctx.stroke();
      }
      // خط الصعوبة
      ctx.strokeStyle = '#f0b429';
      ctx.lineWidth = 2;
      ctx.beginPath();
      s.forEach(function (v, i) { if (i === 0) ctx.moveTo(X(i), Y(v)); else ctx.lineTo(X(i), Y(v)); });
      ctx.stroke();
      s.forEach(function (v, i) {
        ctx.fillStyle = '#f0b429';
        ctx.beginPath(); ctx.arc(X(i), Y(v), i === s.length - 1 ? 4.5 : 3, 0, Math.PI * 2); ctx.fill();
        if (i % 2 === 0) {
          ctx.textAlign = 'center';
          ctx.font = '500 9.5px ui-monospace,Menlo,Consolas,monospace';
          ctx.fillStyle = 'rgba(150,175,205,0.8)';
          ctx.fillText(v >= 100 ? Math.round(v) : v.toFixed(2), X(i), h - padBot + 16);
        }
      });
      // خط الهدف (زمن 10 دقايق)
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الصعوبة عبر ' + epochs + ' دورة تعديل (مقياس لوغاريتمي)', 'Difficulty across ' + epochs + ' retargets (log scale)'), padX, 16);
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = clamped >= 1 ? '#f7b23f' : '#4aa8e0';
      ctx.fillText(api.t('كل دورة: ×' + clamped.toFixed(2) + ' — زمن الدورة ' + Math.round(2016 * blockSec / 3600) + ' ساعة بدل 336',
        'Each epoch: ×' + clamped.toFixed(2) + ' — epoch takes ' + Math.round(2016 * blockSec / 3600) + ' h instead of 336'), padX, h - 8);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الصعوبة مش قرار حد؛ هي معادلة. الشبكة بتقيس زمن الدورة وتعدّل الهدف، فمتوسط 10 دقايق بيتحافظ عليه مهما زادت قوة التعدين.',
      '<b>Takeaway:</b> Difficulty is not anyone\'s decision; it is an equation. The network measures the epoch and moves the target, so the ten-minute average holds however much mining power arrives.'));

    render();
    st.onDraw(function () { render(); });
  }
});
