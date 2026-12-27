LAB.define({
  id: 'node-sync', num: 77, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 12a8 8 0 0 1 14-5"/><path d="M20 12a8 8 0 0 1-14 5"/><path d="M18 3v4h-4M6 21v-4h4"/></svg>',
  title: { ar: 'مزامنة عقدة: كم يوم للّحاق بالسلسلة', en: 'Node sync: how many days to catch up' },
  subtitle: { ar: 'الشبكة', en: 'The network' },
  card: { ar: 'احسب وقت المزامنة الكاملة من عدد البلوكات وسرعة المعالجة، وقارن بالمزامنة من نقطة تفتيش.', en: 'Compute full sync time from block count and processing speed, and compare with checkpoint sync.' },
  fact: {
    ar: 'العقدة الجديدة لازم تتحقق من كل بلوك من البداية (أو تبدأ من نقطة تفتيش موثوقة). الوقت = عدد البلوكات ÷ سرعة التحقق. التحقق بيتضمن توقيعات وتنفيذ معاملات، فبياخد وقت أطول بكتير من تنزيل الملفات. الحساب هنا حقيقي من مدخلاتك: عدد البلوكات وسرعة التحقق، مش رقم محفوظ.',
    en: 'A new node must verify every block from genesis (or start from a trusted checkpoint). Time = blocks ÷ verification speed. Verification includes signatures and transaction execution, so it is far slower than downloading files. The computation here is real from your inputs: block count and verification speed, not a stored figure.'
  },
  plain: {
    ar: [
      "لما تشغّل عقدة جديدة، لازم تلحق بالسلسلة. فيه طريقتين: مزامنة كاملة (تتحقق من كل بلوك من الجينيسس)، أو مزامنة من نقطة تفتيش (تبدأ من حالة حديثة موثوقة). المزامنة الكاملة أأمن لأنك اتحققت من كل حاجة بنفسك، بس الوقت = عدد البلوكات ÷ سرعة التحقق، والتحقق بيتضمن توقيعات وتنفيذ معاملات، فبياخد وقت طويل.",
      "تخيّلها زي كتاب كبير: المزامنة الكاملة إنك تقرا كل صفحة بنفسك، ونقطة التفتيش إنك تبدأ من الفصل الأخير بناءً على فهرس من ناشر تثق فيه. الأول أبطأ وأأمن، والتاني أسرع وأخف.",
      "في الشاشة منزلق لعدد البلوكات (حتى 25 مليون) ومنزلق لسرعة التحقق بالبلوكات في الثانية. البرنامج بيحسب الزمن بالثواني ويحوّله لأيام، وبعدين بيحسب المزامنة من نقطة تفتيش = 5% من الزمن (افتراض تعليمي معلن)، وبيطلع الفرق بينهم. عند 20 مليون بلوك و200 بلوك/ثانية: 100,000 ثانية = 1.16 يوم مزامنة كاملة، مقابل حوالي ساعة ونص من نقطة تفتيش.",
      "الفايدة خارج الدرس إن ده يفسّر ليه تشغيل عقدة بيتكلموا عنه كحاجة «ثقيلة»: مش التحميل هو المشكلة، التحقق هو المشكلة. ويفسّر ليه المحافظ والمنصات بتستخدم نقاط تفتيش ونقاط وصول بدل ما كل واحد يشغّل عقدة كاملة."
    ],
    en: [
      "When you start a new node it has to catch up with the chain. There are two routes: a full sync, verifying every block from genesis, or a checkpoint sync, starting from a recent trusted state. A full sync is safer because you verified everything yourself, but time equals blocks divided by verification speed, and verification includes signatures and transaction execution, so it takes a long while.",
      "Think of a large book. A full sync is reading every page yourself; a checkpoint is starting from the last chapter on the word of a publisher you trust. The first is slower and safer, the second faster and lighter.",
      "On screen a slider sets the block count, up to twenty-five million, and another sets verification speed in blocks per second. The program computes the time in seconds, converts it to days, then computes checkpoint sync as five percent of that, a declared teaching assumption, and reports the gap. At twenty million blocks and two hundred blocks a second, that is a hundred thousand seconds, about 1.16 days for a full sync against roughly an hour and a half from a checkpoint.",
      "Beyond the lesson this explains why running a node is described as heavy work: the download is not the problem, verification is. It also explains why wallets and services lean on checkpoints and hosted endpoints instead of everyone running a full node."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> نزّل سرعة التحقق للنص وشوف الوقت بيتضاعف، بعدين قارن بنقطة تفتيش.',
    en: 'Halve verification speed and watch the time double, then compare with a checkpoint.'
  },
  task: { ar: 'احسب وقت المزامنة الكاملة بشروطك.', en: 'Compute full sync time under your conditions.' },
  schematic: false,
  source: { label: 'Ethereum.org — nodes and clients (sync modes)', url: 'https://ethereum.org/en/developers/docs/nodes-and-clients/#sync-modes' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var blocks = 20000000, perSec = 200, checkpoint = 0.05;
    var mDays = api.metric({ label: { ar: 'مزامنة كاملة', en: 'Full sync' }, unit: 'days' });
    var mCp = api.metric({ label: { ar: 'من نقطة تفتيش', en: 'From checkpoint' }, unit: 'days' });
    var mRatio = api.metric({ label: { ar: 'الفرق', en: 'Ratio' }, unit: '×' });

    api.ui.slider(api.panel, { label: { ar: 'عدد البلوكات', en: 'Blocks' }, min: 100000, max: 25000000, step: 100000, value: 20000000, format: function (v) { return (v / 1e6).toFixed(1) + 'M'; }, oninput: function (v) { blocks = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'بلوكات/ثانية', en: 'Blocks per second' }, min: 10, max: 2000, step: 10, value: 200, oninput: function (v) { perSec = v; calc(); } });

    function calc() {
      var secs = blocks / perSec;
      var days = secs / 86400;
      var cpDays = days * checkpoint;
      mDays.set(days.toFixed(2));
      mCp.set(cpDays.toFixed(3));
      mRatio.set((days / cpDays).toFixed(0));
      draw(days, cpDays, secs);
    }

    function draw(days, cpDays, secs) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, barY = 60, barH = 28, barW = w - padX * 2;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الزمن على خط واحد (لوغاريتمي)', 'Time on one line (log scale)'), padX, 24);
      var maxD = Math.max(days, 0.001);
      function bar(label, d, color, y) {
        var wd = Math.max(4, Math.log10(d * 1000 + 1) / Math.log10(maxD * 1000 + 1) * barW);
        ctx.fillStyle = color;
        ctx.fillRect(padX, y, wd, barH);
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = '#cfe0f5';
        ctx.fillText(label + '  ' + (d < 1 ? (d * 24).toFixed(1) + ' ' + api.t('ساعة', 'h') : d.toFixed(2) + ' ' + api.t('يوم', 'days')), padX + 8, y + 19);
      }
      bar(api.t('مزامنة كاملة', 'full sync'), days, 'rgba(120,190,255,0.85)', barY);
      bar(api.t('نقطة تفتيش', 'checkpoint'), cpDays, 'rgba(91,217,122,0.85)', barY + barH + 16);
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('المزامنة الكاملة = ' + Math.round(secs).toLocaleString('en-US') + ' ثانية تحقق متواصل', 'Full sync = ' + Math.round(secs).toLocaleString('en-US') + ' seconds of continuous verification'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التحقق من كل بلوك هو اللي بيخلي العقدة مستقلة، وهو نفسه اللي بيكلّفها وقت. نقطة التفتيش بتشتري السرعة بثقة في حد تاني.',
      '<b>Takeaway:</b> Verifying every block is what makes a node independent, and it is exactly what costs it time. A checkpoint buys speed with trust in someone else.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
