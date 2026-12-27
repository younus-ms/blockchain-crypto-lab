LAB.define({
  id: 'address-poisoning', num: 91, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M12 13v8"/><path d="M7 15l5 3 5-3"/></svg>',
  title: { ar: 'تسميم العناوين: عنوان شبه عنوانك', en: 'Address poisoning: an address that looks like yours' },
  subtitle: { ar: 'الهجمات', en: 'Attacks' },
  card: { ar: 'المهاجم بيبعت مبلغ صغير من عنوان بيشبه عنوانك في أول وآخر حروف، ويستنى تنسخه من السجل.', en: 'The attacker sends a tiny amount from an address matching yours at the start and end, then waits for you to copy it from history.' },
  fact: {
    ar: 'العناوين طويلة، والبشر بيقارنوا أول وآخر حروف. المهاجم بيولّد عنوان بيطابق أول 4 وآخر 4 حروف، وبيبعت منه مبلغ صغير جدًا لمحفظتك، فيظهر في سجل المعاملات. بعد كده لو نسخت «العنوان اللي بعتّ منه قبل كده» من السجل، الفلوس بتروح له. الحساب هنا حقيقي: احتمال مطابقة 4 حروف من أول و4 من آخر = 16^8، ومقارنة العناوين بتتم على الحروف الفعلية.',
    en: 'Addresses are long and people compare the first and last few characters. The attacker generates an address matching the first four and last four characters, sends a tiny amount from it to your wallet, and it shows up in your history. Later, if you copy "the address I sent to before" from history, the money goes to them. The computation here is real: the chance of matching 4 leading and 4 trailing hex characters is 16^8, and the comparison runs on the actual characters.'
  },
  plain: {
    ar: [
      "العناوين في إيثريوم 42 حرف، ومحدش بيقراها كلها: الناس بتقارن أول 4 وآخر 4 حروف. المهاجم بيعرف ده، فبيولّد عنوان بيطابق البداية والنهاية بتوع عنوان بتحوّل منه كتير، وبيبعت منه مبلغ صغير جدًا لمحفظتك (أو لعنوانك). المعاملة دي بتظهر في سجل معاملاتك، وأنت بعد كام يوم بتنسخ «العنوان اللي بعتّ منه قبل كده» من السجل، والفلوس بتروح للمزيّف.",
      "تخيّلها زي لوحة سيارة شبه لوحتك في أول وآخر رقم، متركونة قدام بيتك: كل مرة تشوفها بتفتكر إنها عربيتك، لحد ما تسأل نفسك مين ركّبها هنا.",
      "في الشاشة عنوان حقيقي وعنوان مزيّف بيطابق أول 4 حروف وآخر 4، والوسط مختلف تمامًا. العدّادات بتأكد التطابق، والرقم التالت بيقول إن توليد عنوان كده محتاج حوالي 16^8 محاولة (4.3 مليار) — رقم كبير لبني آدم، تافه لأي بوت. مفتاح «إظهار الفرق» بيلوّن الحروف اللي اتغيّرت، فبتشوف إن الفرق كله في النص اللي محدش بيبص عليه.",
      "الفايدة خارج الدرس إن سجل المعاملات مش دفتر عناوين موثوق. الحل العملي: عنوان محفوظ في قائمة، أو مسح QR، أو على الأقل تحقق من وسط العنوان مش طرفيه — وأي محفظة كويسة بتعرضلك أول وآخر حروف بس، وده بالظبط اللي بيخلي الهجوم ده شغال."
    ],
    en: [
      "Ethereum addresses are forty-two characters and nobody reads them all: people compare the first four and the last four. An attacker knows this, generates an address matching the start and end of one you send to often, and sends a tiny amount from it to your wallet or to your address. That transaction appears in your history, and days later you copy \"the address I sent to before\" from history, and the money goes to the fake.",
      "Think of a number plate resembling yours in its first and last digits, parked outside your house. Each time you see it you assume it is your car, until you ask who parked it there.",
      "On screen there is a real address and a fake one matching its first four and last four characters, with an entirely different middle. The counters confirm the match, and the third figure notes that generating such an address takes about 16^8 tries, 4.3 billion, a large number for a person and nothing for a bot. The \"show the difference\" switch colours the changed characters, so you see the whole difference sits in the part nobody looks at.",
      "Beyond the lesson, transaction history is not a trustworthy address book. The practical defence is a saved list, a scanned QR code, or at least checking the middle rather than the ends, and note that a good wallet shows only the first and last few characters, which is exactly what makes this attack work."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن العنوانين بالعين، بعدين شوف الفرق الحقيقي بينهم في النص الكامل.',
    en: 'Compare the two addresses by eye, then see the real difference in the full string.'
  },
  task: { ar: 'لاقي الفرق بين العنوان الصحيح والمزيّف.', en: 'Find the difference between the real and the fake address.' },
  schematic: false,
  source: { label: 'Ethereum.org — address poisoning scams', url: 'https://ethereum.org/en/security/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var B = window.BCL;
    var real = '0x7E5F4552091A69125d5DfCb7b8C2659029395Bdf'.toLowerCase();
    // عنوان مزيّف: نفس أول 4 وآخر 6 حروف، ووسط مختلف (40 حرف hex بالظبط)
    var fake = '0x' + real.slice(2, 6) + 'a91c33b7d2e4f6071a8c55d3b9e2f4' + real.slice(-6);
    var showDiff = false;
    var mPrefix = api.metric({ label: { ar: 'تطابق أول 4', en: 'First 4 match' } });
    var mSuffix = api.metric({ label: { ar: 'تطابق آخر 4', en: 'Last 4 match' } });
    var mWork = api.metric({ label: { ar: 'محاولات التوليد', en: 'Generation tries' }, unit: '2^' });

    api.ui.toggle(api.panel, { label: { ar: 'إظهار الفرق', en: 'Show the difference' }, value: false, onLabel: { ar: 'ظاهر', en: 'shown' }, offLabel: { ar: 'مخفي', en: 'hidden' }, onchange: function (v) { showDiff = v; draw(); } });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('العنوان اللي في سجلك', 'The address in your history'), padX, 30);
      ctx.font = '500 13px ui-monospace,Menlo,monospace';
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.fillStyle = '#9be8b4';
      ctx.fillText(real.slice(0, 10) + '…' + real.slice(-6), padX, 54);
      ctx.fillStyle = '#ef6472';
      ctx.fillText(fake.slice(0, 10) + '…' + fake.slice(-6), padX, 82);
      // السلسلة الكاملة مع تمييز
      var y = 120;
      function drawAddr(addr, yy, color, label) {
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, yy, w - padX * 2, 30);
        ctx.strokeStyle = color; ctx.strokeRect(padX, yy, w - padX * 2, 30);
        var sameHead = addr.slice(2, 6) === real.slice(2, 6);
        var sameTail = addr.slice(-4) === real.slice(-4);
        ctx.font = '500 10px ui-monospace,Menlo,monospace';
        var x = padX + 10;
        for (var i = 2; i < addr.length; i++) {
          var ch = addr[i];
          var isDiff = showDiff && ch !== real[i];
          ctx.fillStyle = isDiff ? '#ff6b7a' : 'rgba(200,220,240,0.9)';
          ctx.fillText(ch, x, yy + 20);
          x += 7.6;
        }
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = color;
        ctx.fillText(label, w - padX - 90, yy + 20);
      }
      drawAddr(real, y, 'rgba(91,217,122,0.6)', api.t('الحقيقي', 'real'));
      drawAddr(fake, y + 40, 'rgba(239,100,114,0.6)', api.t('المزيّف', 'fake'));
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.9)';
      ctx.fillText(api.t('أول 4 وآخر 4 حروف متطابقة. الوسط مختلف تمامًا، ومحدش بيقرأه.', 'The first four and last four characters match. The middle is completely different, and nobody reads it.'), padX, h - 40);
      ctx.fillStyle = 'rgba(140,165,195,0.75)';
      ctx.fillText(api.t('احتمال مطابقة 8 حروف hex = 1 من 4.3 مليار محاولة. رخيص جدًا لأي بوت.', 'Matching 8 hex characters is 1 in 4.3 billion tries. Cheap for a bot.'), padX, h - 18);
    }

    var headOk = fake.slice(2, 6) === real.slice(2, 6), tailOk = fake.slice(-4) === real.slice(-4);
    mPrefix.set(headOk ? api.t('نعم', 'yes') : api.t('لأ', 'no'));
    mSuffix.set(tailOk ? api.t('نعم', 'yes') : api.t('لأ', 'no'));
    mWork.set('32 (16^8 ≈ 4.3e9)');

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> سجل المعاملات مش مصدر موثوق للعناوين. انسخ العنوان من مصدر متحقق، أو استخدم قائمة عناوين محفوظة، أو تحقق من الوسط.',
      '<b>Takeaway:</b> Transaction history is not a trustworthy address book. Copy addresses from a verified source, keep a saved list, or check the middle.'));
    draw();
    st.onDraw(function () { draw(); });
  }
});
