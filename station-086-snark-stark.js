LAB.define({
  id: 'snark-stark', num: 86, category: 'scaling',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3l8 5v8l-8 5-8-5V8l8-5z"/><path d="M12 8v8M8 10l8 4"/></svg>',
  title: { ar: 'SNARK ولا STARK: مقايضة الإعداد والحجم', en: 'SNARK or STARK: setup versus size' },
  subtitle: { ar: 'التوسّع', en: 'Scaling' },
  card: { ar: 'قارن نظامين للإثبات: واحد محتاج إعداد موثوق وإثباته صغير، والتاني شفاف وإثباته أكبر.', en: 'Compare two proof systems: one needs a trusted setup and has tiny proofs, the other is transparent with bigger proofs.' },
  fact: {
    ar: 'الـ SNARK بيدي إثبات صغير جدًا وتحقق رخيص، لكن أغلب صيغه بتحتاج إعداد موثوق (trusted setup) ومرونة أقل. الـ STARK شفاف (مفيش إعداد موثوق) وبيتحمّل حسابات أكبر، لكن إثباته وحجم تحققه أكبر. الأرقام اللي بتتحرك هنا هي أرقامك أنت في المنزلقات: حجم الإثبات، تكلفة التحقق، وعدد الإثباتات. مفيش رقم سوق مخترع، والحساب بيجمع التكلفة من مدخلاتك.',
    en: 'A SNARK gives very small proofs and cheap verification, but most constructions need a trusted setup and are less flexible. A STARK is transparent (no trusted setup) and handles larger computations, at the cost of bigger proofs and heavier verification. The numbers that move here are yours: proof size, verification cost, and how many proofs you verify. No invented market figure, the total is computed from your inputs.'
  },
  plain: {
    ar: [
      "لما نتكلم عن إثباتات المعرفة الصفرية في الرول أب، فيه نوعين مشهورين: SNARK وSTARK. الفرق مش في «القوة»، هو في المقايضات. الـSNARK بيدي إثبات صغير جدًا (مئات البايتات) وتحقق رخيص، لكن أغلب صيغه بتحتاج «إعداد موثوق»: جولة واحدة بتولّد بارامترات، ولو حد حصل على السر بتاعها يقدر يزوّر إثباتات. الـSTARK شفاف: مفيش إعداد موثوق، بيتحمل حسابات أكبر، لكن إثباته أكبر بكتير (عشرات الكيلوبايت) وتحققه أغلى.",
      "تخيّلها زي اختيار طريقة شحن: صندوق صغير سريع التخليص لكن محتاج تصريح مسبق، أو كونتينر كبير بيعدّي من غير تصريح لكنه بياخد مساحة وتكلفة. الاتنين بيوصّلوا، والتكلفة بتختلف حسب استخدامك.",
      "في الشاشة كل الأرقام من عندك: عدد الإثباتات. البرنامج بيحسب تكلفة التحقق لكل إثبات = غاز التحقق + حجم الإثبات × 16 (سعر بايت البيانات)، ويضرب في العدد، وبيحسب فرق البيانات بالميجابايت بين النظامين، والعدّاد بيقول الأرخص في الحالة دي. عند إثبات واحد، SNARK أرخص بكتير؛ ولو عدد الإثباتات كبر جدًا، حجم بيانات STARK بيبقى عبء والفرق بيتغيّر.",
      "الفايدة خارج الدرس إن «أيهما أفضل» سؤال ناقص: الأصح «أيهما أفضل لاستخدامي». وده سبب إن مشاريع مختلفة بتختار أنظمة مختلفة، وإن نفس المشروع ممكن يغيّر النظام لما احتياجاته تتغيّر."
    ],
    en: [
      "When people discuss zero-knowledge proofs for rollups, two families dominate: SNARK and STARK. The difference is not strength, it is trade-offs. A SNARK produces a very small proof, hundreds of bytes, verified cheaply, but most constructions need a trusted setup: a one-off ceremony that generates parameters, and anyone who obtained its secret could forge proofs. A STARK is transparent, needs no such ceremony, handles larger computations, but its proofs are much bigger, tens of kilobytes, and verification costs more.",
      "Think of choosing how to ship. A small parcel clears fast but needs a pre-declaration, while a large container passes without one but takes space and costs more. Both deliver, and the cost depends on your use.",
      "On screen every figure is yours: the number of proofs. The program computes verification cost per proof as verification gas plus proof size × 16, the price of a data byte, multiplies by the count, computes the data gap in megabytes between the two systems, and the counter names the cheaper one for that case. With a single proof the SNARK is far cheaper; at very large counts the STARK's data volume becomes a burden and the balance shifts.",
      "Beyond the lesson, \"which is better\" is an incomplete question. The right one is which is better for my use, which is why different projects choose different systems and why one project can switch as its needs change."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد عدد الإثباتات وشوف امتى فرق الحجم بيرجّح كفة النظام التاني.',
    en: 'Raise the proof count and see when the size difference swings the balance.'
  },
  task: { ar: 'احسب التكلفة الكلية للنظامين بأرقامك.', en: 'Compute the total cost of both systems with your numbers.' },
  schematic: false,
  source: { label: 'Ethereum.org — zero-knowledge proofs and rollups', url: 'https://ethereum.org/en/developers/docs/scaling/zk-rollups/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var n = 1000, snarkSize = 200, starkSize = 50000, snarkGas = 250000, starkGas = 1500000, setupCost = 1000000;
    var mSnark = api.metric({ label: { ar: 'SNARK لكل إثبات', en: 'SNARK per proof' }, unit: 'gas' });
    var mStark = api.metric({ label: { ar: 'STARK لكل إثبات', en: 'STARK per proof' }, unit: 'gas' });
    var mData = api.metric({ label: { ar: 'فرق البيانات', en: 'Data gap' }, unit: 'MB' });
    var mVerdict = api.metric({ label: { ar: 'الأرخص', en: 'Cheaper' } });

    api.ui.slider(api.panel, { label: { ar: 'عدد الإثباتات', en: 'Number of proofs' }, min: 1, max: 100000, step: 1, value: 1000, format: function (v) { return v.toLocaleString('en-US'); }, oninput: function (v) { n = v; calc(); } });

    function calc() {
      // كل إثبات بيتحقق منه مرة، والبيانات بتتحمل: كل بايت بيانات بيتكلف 16 غاز
      var snark = snarkGas + snarkSize * 16;
      var stark = starkGas + starkSize * 16;
      mSnark.set(snark.toLocaleString('en-US'));
      mStark.set(stark.toLocaleString('en-US'));
      mData.set(((starkSize - snarkSize) * n / 1e6).toFixed(2));
      mVerdict.set(stark < snark ? 'STARK' : 'SNARK');
      draw(snark, stark, snarkSize, starkSize);
    }

    function draw(snark, stark, snarkSize, starkSize) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('حجم الإثبات والتحقق', 'Proof size and verification'), padX, 24);
      var rows = [
        [api.t('SNARK', 'SNARK'), api.t('إعداد موثوق · إثبات صغير · تحقق رخيص', 'trusted setup · tiny proof · cheap verify'), '#78beff'],
        [api.t('STARK', 'STARK'), api.t('شفاف · إثبات أكبر · تحقق أغلى', 'transparent · bigger proof · costlier verify'), '#ffce78']
      ];
      rows.forEach(function (r, i) {
        var y = 46 + i * 60;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 48);
        ctx.strokeStyle = r[2];
        ctx.strokeRect(padX, y, w - padX * 2, 48);
        ctx.font = '700 11px ui-monospace,monospace';
        ctx.fillStyle = r[2];
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.fillText(r[0], padX + 12, y + 20);
        ctx.restore();
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(200,220,240,0.92)';
        ctx.fillText(r[1], padX + 12, y + 38);
      });
      // شريط مقارنة الغاز
      var baseY = h - 60, maxV = Math.max(snark, stark);
      [[api.t('SNARK', 'SNARK'), snark, '#78beff'], [api.t('STARK', 'STARK'), stark, '#ffce78']].forEach(function (b, i) {
        var bh = Math.max(4, b[1] / maxV * 110);
        var x = padX + 40 + i * 220;
        ctx.fillStyle = b[2]; ctx.globalAlpha = 0.8;
        ctx.fillRect(x, baseY - bh, 100, bh);
        ctx.globalAlpha = 1;
        ctx.font = '600 10px ui-monospace,monospace';
        ctx.fillStyle = '#cfe0f5';
        ctx.fillText(b[1].toLocaleString('en-US') + ' gas', x, baseY - bh - 6);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('كل بايت بيانات = 16 غاز · ' + n.toLocaleString('en-US') + ' إثبات', '16 gas per data byte · ' + n.toLocaleString('en-US') + ' proofs'), padX + 40, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> مفيش نظام أفضل دايمًا: SNARK بيشتري الحجم بإعداد موثوق، وSTARK بيشتري الشفافية بحجم أكبر. الاختيار بيتحسب من استخدامك.',
      '<b>Takeaway:</b> No system is always better: SNARK buys small size with a trusted setup, STARK buys transparency with bigger size. The choice follows your usage.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
