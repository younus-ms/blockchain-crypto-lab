LAB.define({
  id: 'mempool', num: 28, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/></svg>',
  title: { ar: 'الميمبول: البلوك بيتملي بمعدل الرسوم', en: 'The mempool: blocks fill by fee rate' },
  subtitle: { ar: 'الرسوم', en: 'Fees' },
  card: { ar: 'عندك معاملات مختلفة الأحجام والرسوم. املأ بلوك عرض بأعلى معدل رسوم وشوف اللي بيتشال، ومين اللي بيدخل قبل مين.', en: 'You have transactions of different sizes and fees. Fill a display block by highest fee rate and see what gets left out, and who gets in ahead of whom.' },
  fact: {
    ar: 'المعدّن مش بيدخل المعاملات بترتيب وصولها، بيدخلها بمعدل الرسوم لكل بايت (sat/vB) لأنه بيكسب أكتر بنفس المساحة. يعني معاملة صغيرة برسوم عالية بتسبق معاملة كبيرة برسوم أقل. البلوك القياسي 1 ميجابايت من البيانات الأساسية (أو 4 مليون وحدة وزن مع SegWit)؛ وهنا بنستخدم بلوك عرض 3,000 بايت عشان الحشو يبان بعشر معاملات. الحساب هنا: ترتيب حقيقي بالمعدل وحشو حتى الحد.',
    en: 'A miner does not include transactions in arrival order; it includes them by fee per byte (sat/vB), because that earns more for the same space. A small transaction paying a high rate beats a large one paying less. A standard block is 1 MB of base data (or 4M weight units with SegWit); this station uses a 3,000-byte display block so the packing is visible with ten transactions. The computation here sorts by real fee rate and fills to the limit.'
  },
  plain: {
    ar: [
      "الميمبول هو طابور المعاملات اللي لسه ما دخلتش بلوك. المعدّن مش بيدخلها بترتيب وصولها، بيدخلها بمعدل الرسوم لكل بايت (سات/بايت·افتراضي)، لأنه بياخد أكتر فلوس ممكن من نفس المساحة. يعني معاملة صغيرة برسوم عالية بتسبق معاملة كبيرة برسوم أقل، حتى لو الكبيرة وصلت الأول. المساحة محدودة، فالمزاد حقيقي مش مجازي.",
      "تخيّلها زي ما تحجز مكان في ميكروباص: المقاعد محدودة، واللي بيدفع زيادة بيركب قبل اللي واقف من بدري. مفيش ظلم في ده، فيه سعر للسعة.",
      "في الشاشة عشر معاملات بأحجام ومعدلات مختلفة، والبرنامج بيرتبهم تنازليًا بالمعدل ويحشرهم في بلوك عرض صغير (3,000 بايت، والبلوك الحقيقي مليون بايت) لحد ما المساحة تخلص — والسبب إن البلوك الحقيقي بيسع آلاف المعاملات، فلو استخدمنا حجمه الحقيقي كل المعاملات هتدخل ومش هتشوف حد بيتشال. الأخضر دخل، والأحمر اتشال. العدّادات: كام معاملة دخلت، ومجموع الرسوم (حجم كل معاملة × معدلها)، وحجم البلوك، وأقل معدل دخل — وده أهم رقم، لأنه بيفصل المقبول من المرفوض. جرّب تشيل أو تضيف معاملات وتشوف خط الفصل بيتحرك.",
      "الفايدة خارج الدرس إن ده بيفسّر ليه رسوم البيتكوين بتتغيّر بشكل هستيري وقت الزحمة: مفيش سعر ثابت، فيه مزاد على مساحة ثابتة. واللي بيدفع أقل بيستنى، مش بيترفض للأبد."
    ],
    en: [
      "The mempool is the queue of transactions that have not yet made it into a block. A miner does not include them in arrival order; it includes them by fee per byte, in satoshis per virtual byte, because that earns the most money for the same space. A small transaction paying a high rate beats a large one paying less, even if the large one arrived first. Space is capped, so the auction is real rather than metaphorical.",
      "Think of getting a seat in a shared minibus. Seats are limited, and whoever pays extra rides before the person who has been standing there since early. Nobody is being wronged; there is simply a price for capacity.",
      "The screen holds ten transactions of different sizes and rates, and the program sorts them by rate descending and packs them into a small display block of 3,000 bytes, against the real block's one million, until the space runs out. Green made it, red was dropped. The counters give how many were included, the total fees (each transaction's size times its rate), the block size, and the lowest rate included, which is the most important number because it separates accepted from rejected. Add or remove transactions and watch the cut-off move.",
      "Beyond the classroom this explains why Bitcoin fees swing wildly when the network is busy. There is no fixed price; there is an auction for a fixed space, and whoever pays least waits rather than being refused forever."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر سعر الفلتر وشوف المعاملات الصغيرة بتدخل قبل الكبيرة.',
    en: '<b>Try this:</b> change the cutoff and watch small transactions get in ahead of big ones.'
  },
  schematic: false,
  source: { label: 'Bitcoin Core — block assembly by fee rate (blockmintxfee)', url: 'https://github.com/bitcoin/bitcoin/blob/master/src/node/miner.cpp' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var txs = [
      { id: 'tx1', size: 140, rate: 45 }, { id: 'tx2', size: 900, rate: 12 }, { id: 'tx3', size: 250, rate: 30 },
      { id: 'tx4', size: 1200, rate: 8 }, { id: 'tx5', size: 180, rate: 55 }, { id: 'tx6', size: 600, rate: 20 },
      { id: 'tx7', size: 320, rate: 25 }, { id: 'tx8', size: 1500, rate: 5 }, { id: 'tx9', size: 220, rate: 40 },
      { id: 'tx10', size: 800, rate: 15 }
    ];
    var limit = 3000;   // بلوك عرض صغير (البلوك الحقيقي 1,000,000 بايت) عشان الحشو يبان بمعاملات قليلة
    var mCount = api.metric({ label: { ar: 'دخلت', en: 'Included' } });
    var mFees = api.metric({ label: { ar: 'مجموع الرسوم', en: 'Total fees' }, unit: 'sats' });
    var mSize = api.metric({ label: { ar: 'حجم البلوك', en: 'Block size' }, unit: 'bytes' });
    var mCut = api.metric({ label: { ar: 'أقل معدل دخل', en: 'Lowest rate in' }, unit: 'sat/vB' });

    function pack() {
      var sorted = txs.slice().sort(function (a, b) { return b.rate - a.rate; });
      var size = 0, fees = 0, inc = [];
      sorted.forEach(function (t) {
        if (size + t.size <= limit) { inc.push(t); size += t.size; fees += t.size * t.rate; }
      });
      return { inc: inc, size: size, fees: fees, sorted: sorted };
    }
    function render() {
      var p = pack();
      mCount.set(p.inc.length + ' / ' + txs.length);
      mFees.set(api.fmt(p.fees));
      mSize.set(api.fmt(p.size));
      mCut.set(String(p.inc.length ? p.inc[p.inc.length - 1].rate : 0));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, top = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('المعاملات مرتبة بمعدل الرسوم', 'transactions sorted by fee rate'), padX, 18);
      var rowH = Math.min(26, (h - 80) / txs.length);
      p.sorted.forEach(function (t, i) {
        var y = top + i * rowH;
        var included = p.inc.indexOf(t) >= 0;
        ctx.fillStyle = included ? 'rgba(91,217,122,0.12)' : 'rgba(239,100,114,0.10)';
        ctx.fillRect(padX, y, w - padX * 2, rowH - 4);
        ctx.fillStyle = included ? '#5bd97a' : '#ef6472';
        ctx.fillRect(padX, y, 4, rowH - 4);
        ctx.font = '600 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(230,240,250,0.95)';
        ctx.fillText(t.id, padX + 12, y + rowH / 2 + 3);
        ctx.textAlign = 'right';
        ctx.fillStyle = included ? '#9ef0b4' : '#ffb3bc';
        ctx.fillText(t.rate + ' sat/vB', w - padX - 8, y + rowH / 2 + 3);
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(t.size + ' B', w / 2, y + rowH / 2 + 3);
        ctx.textAlign = 'left';
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('الأخضر دخل البلوك، والأحمر اتشال — رغم إنه ممكن يكون وصل الأول.', 'Green made the block, red was left out — even if it arrived first.'), padX, h - 10);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الميمبول سوق: المساحة محدودة والسعر هو معدل الرسوم لكل بايت. معاملتك مش بتدخل بالوقت، بتدخل بالسعر.',
      '<b>Takeaway:</b> The mempool is a market: space is capped and the price is fee per byte. Your transaction gets in by price, not by time.'));

    render();
    st.onDraw(function () { render(); });
  }
});
