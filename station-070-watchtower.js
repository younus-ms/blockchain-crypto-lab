LAB.define({
  id: 'watchtower', num: 70, category: 'scaling',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7l7-4z"/><path d="M9 12l2 2 4-4"/></svg>',
  title: { ar: 'برج المراقبة: مين بيمنع الحالة القديمة', en: 'Watchtower: who stops the old state' },
  subtitle: { ar: 'التوسّع', en: 'Scaling' },
  card: { ar: 'لو القناة مقفولة وأنت offline، حد ممكن ينشر حالة قديمة. برج المراقبة بيرد بالغرامة قبل ما المدة تخلص.', en: 'If your channel is closed while you are offline, someone may publish an old state. A watchtower answers with the penalty before the delay runs out.' },
  fact: {
    ar: 'في قنوات البرق، الحالة القديمة بتدي صاحبها مبلغ أكبر، ففيه incentive ينشرها. الحماية إن الحالة القديمة بتفتح نافذة (مثلًا 144 بلوك) يقدر فيها الطرف التاني ينشر مفتاح الإبطال وياخد كل رصيد القناة. لو الطرف مش متصل، برج المراقبة بيشتغل بالنيابة عنه. الحساب هنا حقيقي: عدد البلوكات × 12 ثانية، وتكلفة الغش مقابل الغرامة.',
    en: 'In Lightning channels an old state gives its publisher more money, so there is an incentive to publish it. The defence is that a revoked state opens a window (say 144 blocks) in which the other side can publish the revocation key and take the entire channel balance. If that side is offline, a watchtower acts for it. The computation here is real: blocks × 12 seconds, and the cost of cheating against the penalty.'
  },
  plain: {
    ar: [
      "في قناة الدفع، الحالة القديمة بتدي صاحبها مبلغ أكبر، ففيه دافع حقيقي إنه ينشرها بدل الحالة الأخيرة. الحماية إن نشر حالة قديمة بيفتح نافذة زمنية (مثلًا 144 بلوك، يعني حوالي 29 ساعة) بيقدر الطرف التاني فيها ينشر «مفتاح الإبطال» وياخد كل رصيد القناة كغرامة. المشكلة إن الطرف التاني لازم يكون متصل ومراقب في اللحظة دي، وده مش واقعي على موبايل بيقفل.",
      "تخيّلها زي ما تسيب مفتاح لصاحبك وانت مسافر: لو حصل حريق أو حد حاول يفتح، هو بيفتح ويتصرف بدالك. البرج هو الصاحب ده، بس بيفتح بالنيابة عنك في الوقت الصح.",
      "في الشاشة قناة 1 بيتكوين، والمفتاح بيحدد إذا في برج مراقبة شغال. لو مفيش برج، الغشاش بينشر الحالة القديمة، ومحدش بيرد، فيقبض الفرق (0.5 بيتكوين) بعد انتهاء النافذة. لو في برج، البرج بيرد بعد عدد بلوكات محدد (افتراضي 6)، والغرامة بتتنفّذ والغشاش بيخسر القناة كلها. المنزلقات بتحدد طول النافذة وتأخير البرج، والبرنامج بيقارنهم: لو التأخير أكبر من النافذة، الغش بيفوت.",
      "الفايدة خارج الدرس إن أي نظام بيعتمد على «حد لازم يراقب» فيه نقطة ضعف: الناس بتقفل موبايلها. الحل الهندسي هو تفويض المراقبة لطرف تالت مش لازم يبقى موثوق بالكامل، لأن اللي بيحميه إنه مش عارف مفتاحك الخاص."
    ],
    en: [
      "In a payment channel an old state gives its publisher more money, so there is a real incentive to publish it instead of the latest one. The defence is that publishing a revoked state opens a time window, say 144 blocks or about twenty-nine hours, during which the other side can publish the revocation key and take the entire channel balance as a penalty. The catch is that the other side must be online and watching at that moment, which is unrealistic on a phone that gets closed.",
      "Think of leaving a key with a neighbour while you travel. If there is a fire or someone tries the door, they open up and act for you. The watchtower is that neighbour, except it acts on your behalf at exactly the right moment.",
      "On screen the channel holds one bitcoin and the switch decides whether a watchtower is active. With no tower, the cheater publishes the old state, nobody answers, and it keeps the difference of half a bitcoin once the window closes. With a tower, it replies after a set number of blocks, six by default, the penalty executes and the cheater loses the whole channel. The sliders set the window length and the tower's delay, and the program compares them: if the delay exceeds the window, the cheat slips through.",
      "Beyond the lesson, any system that depends on someone watching has a weak point: people close their phones. The engineering answer is to delegate watching to a third party that need not be fully trusted, because what protects you is that it never learns your private key."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اقفل برج المراقبة وشوف الغش بيربح، بعدين افتحه وشوف الغرامة.',
    en: 'Turn the watchtower off and watch cheating win, then turn it on and see the penalty.'
  },
  task: { ar: 'امنع الغش من غير ما تكون متصل.', en: 'Stop the cheat without being online.' },
  schematic: false,
  source: { label: 'Lightning docs — justice transactions and watchtowers', url: 'https://docs.lightning.engineering/the-lightning-network/payment-lifecycle' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var tower = true, blocksLeft = 144, towerDelay = 6;
    var goal = api.goal(api.t('شغّل المحاولة.', 'Run the attempt.'));
    var mVerdict = api.metric({ label: { ar: 'النتيجة', en: 'Outcome' } });
    var mTime = api.metric({ label: { ar: 'الوقت المتاح', en: 'Time available' }, unit: 'h' });
    var mGain = api.metric({ label: { ar: 'ربح الغشاش', en: 'Cheater gain' }, unit: 'BTC' });

    api.ui.toggle(api.panel, { label: { ar: 'برج المراقبة شغّال', en: 'Watchtower active' }, value: true, onLabel: { ar: 'شغّال', en: 'on' }, offLabel: { ar: 'مطفي', en: 'off' }, onchange: function (v) { tower = v; run(); } });
    api.ui.slider(api.panel, { label: { ar: 'نافذة الإبطال (بلوكات)', en: 'Revocation window (blocks)' }, min: 12, max: 288, step: 12, value: 144, oninput: function (v) { blocksLeft = v; run(); } });
    api.ui.slider(api.panel, { label: { ar: 'تأخير البرج (بلوكات)', en: 'Tower delay (blocks)' }, min: 1, max: 60, step: 1, value: 6, oninput: function (v) { towerDelay = v; run(); } });

    function run() {
      // القناة: 1 BTC. الحالة القديمة بتدي الغشاش 0.9، الحالة الصح 0.4
      var cheatGain = 0.9 - 0.4;
      var caught = tower && towerDelay < blocksLeft;
      mVerdict.set(caught ? api.t('الغرامة اتنفّذت', 'penalty executed') : api.t('الغش نجح', 'cheat succeeded'));
      mTime.set((blocksLeft * 12 / 3600).toFixed(1));
      mGain.set(caught ? '0' : cheatGain.toFixed(2));
      goal.set(caught, caught
        ? api.t('البرج رد في ' + towerDelay + ' بلوك من أصل ' + blocksLeft + '، والغشاش خسر كل القناة.', 'The tower answered in ' + towerDelay + ' of ' + blocksLeft + ' blocks; the cheater lost the whole channel.')
        : api.t('محدش رد في الوقت: الغشاش قبض الفرق.', 'Nobody answered in time: the cheater kept the difference.'));
      draw(caught, cheatGain);
    }

    function draw(caught, cheatGain) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, barY = 60, barH = 26, barW = w - padX * 2;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('نافذة الإبطال', 'Revocation window'), padX, 24);
      ctx.fillStyle = 'rgba(120,150,185,0.22)';
      ctx.fillRect(padX, barY, barW, barH);
      // بلوك الغشاش
      ctx.fillStyle = 'rgba(239,100,114,0.8)';
      ctx.fillRect(padX, barY, 10, barH);
      // رد البرج
      if (tower) {
        var tx = padX + barW * Math.min(1, towerDelay / blocksLeft);
        ctx.fillStyle = 'rgba(91,217,122,0.9)';
        ctx.fillRect(tx, barY, 8, barH);
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = '#9be8b4';
        ctx.fillText(api.t('رد البرج', 'tower reply'), tx + 12, barY - 8);
      }
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(200,220,240,0.9)';
      ctx.fillText(api.t('نشر الحالة القديمة', 'old state published'), padX + 14, barY - 8);
      ctx.fillText(api.t(blocksLeft + ' بلوك = ' + (blocksLeft * 12 / 3600).toFixed(1) + ' ساعة', blocksLeft + ' blocks = ' + (blocksLeft * 12 / 3600).toFixed(1) + ' h'), padX + barW - 150, barY + barH + 18);
      var rows = [
        [api.t('ربح الغش لو نجح', 'Cheater gain if it works'), '+' + cheatGain.toFixed(2) + ' BTC'],
        [api.t('خسارة الغش لو اتمسك', 'Loss if caught'), '-' + (1.0).toFixed(2) + ' BTC (القناة كلها)'],
        [api.t('النتيجة', 'Outcome'), caught ? api.t('اتمسك', 'caught') : api.t('نجح', 'worked')]
      ];
      rows.forEach(function (r, i) {
        var y = barY + barH + 40 + i * 30;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 24);
        ctx.strokeStyle = 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 24);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(190,210,235,0.92)';
        ctx.fillText(r[0], padX + 10, y + 16);
        ctx.font = '600 10.5px ui-monospace,monospace';
        ctx.fillStyle = i === 2 ? (caught ? '#5bd97a' : '#ef6472') : '#cfe0f5';
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.fillText(r[1], w - padX - 190, y + 16);
        ctx.restore();
      });
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القناة بتفترض إن حد بيشوف. لو مفيش، الغرامة محتاجة وكيل: برج مراقبة بيحمل نسخة من مفتاح الإبطال ويرد بدالك.',
      '<b>Takeaway:</b> A channel assumes someone is watching. If nobody is, the penalty needs an agent: a watchtower holding a copy of the revocation key and answering for you.'));
    run();
    st.onDraw(function () { run(); });
  }
});
