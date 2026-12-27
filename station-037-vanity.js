LAB.define({
  id: 'vanity', num: 37, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5L12 3z"/></svg>',
  title: { ar: 'عنوان مميز: البحث عن الصدفة', en: 'Vanity addresses: hunting for a coincidence' },
  subtitle: { ar: 'المحافظ', en: 'Wallets' },
  card: { ar: 'اطلب بداية معينة للعنوان وشوف المحفظة بتولّد مفاتيح لحد ما تلاقيها — والزمن الحقيقي.', en: 'Ask for a prefix and watch the wallet generate keys until one matches, with the real time it takes.' },
  fact: {
    ar: 'العنوان ناتج دالة عشوائية، فالبحث عن بداية معينة هو بحث أعمى. كل رمز هيكس إضافي = 16 ضعف شغل. 4 رموز ≈ 65 ألف محاولة، 6 رموز ≈ 16 مليون. الحساب هنا حقيقي: توليد مفاتيح جديدة واشتقاق عناوين إيثريوم فعليًا حتى تطابق البداية المطلوبة، مع عدّاد وزمن.',
    en: 'An address is the output of a random-looking function, so hunting a prefix is a blind search. Each extra hex digit is 16 times the work: four digits ≈ 65k tries, six ≈ 16 million. The computation here is real: generate keys and derive Ethereum addresses until one matches the requested prefix, counting attempts and timing them.'
  },
  plain: {
    ar: [
      "العنوان في البيتكوين وإيثريوم ناتج دالة بصمة، فشكله عشوائي: مفيش طريقة تحسب عنوان فيه كلمة معينة أو بداية معينة، غير إنك تجرّب مفاتيح جديدة وتشوف العنوان طلع إيه. البحث ده اسمه «عنوان مميز» (vanity address)، وهو بحث أعمى زي التعدين بالظبط: مفيش ذكاء، فيه محاولات.",
      "تخيّلها زي ما تدور على لوحة عربية فيها 777: اللوحة مش أقوى ولا أحسن، هي مجرد صدفة نادرة، وعشان تطلع بيها بتدفع وقت أو فلوس لحد يدور بدالك.",
      "في الشاشة: تكتب بداية بالهيكس، والبرنامج بيولّد مفاتيح عشوائية حقيقية، وبيشتق منها عنوان إيثريوم، ويقارن البداية، ويعيد. عدّاد المحاولات بيعدّ فعلًا، وعدّاد الزمن بيقيس بالمللي ثانية، وشريط التقدّم بيحسب احتمال إنك تكون لقيت لحد الآن بالمعادلة 1 ناقص e أس (سالب المحاولات ÷ المتوقع)، والمتوقع = 16 أس عدد الرموز اللي طلبتها. رمزين = 256 محاولة متوقعة، فبتلاقي فورًا. أربعة رموز = 65,536 محاولة، فبياخد وقت أطول. ستة رموز = 16 مليون، وده بيبان على الشاشة.",
      "الفايدة خارج الدرس إن ده بيوريك معنى «العشوائية بمساحة كبيرة»: كل رمز إضافي بيضرب التكلفة في 16، فالعناوين المميزة الطويلة مش مستحيلة، بس بتكلف وقت أو فلوس. وبيريك كمان إن العنوان الجميل مش أأمن من العادي — الأمان جاي من طول المفتاح نفسه، مش من شكل العنوان."
    ],
    en: [
      "An address on Bitcoin or Ethereum is the output of a digest function, so its shape looks random. There is no way to compute an address containing a particular word or starting with particular characters except by generating fresh keys and looking at what comes out. That hunt is called a vanity address, and it is a blind search exactly like mining: no cleverness, only attempts.",
      "Think of hunting for a licence plate containing 777. The plate is neither stronger nor better, it is a rare coincidence, and getting one costs you time or money paid to someone who searches on your behalf.",
      "On screen you type a hex prefix, and the program generates real random keys, derives an Ethereum address, compares the prefix and repeats. The attempts counter really counts, the timer measures in milliseconds, and the progress bar computes the chance you would have found one by now as one minus e to the power of minus attempts over expected, where expected is 16 to the number of characters you asked for. Two characters means about 256 expected attempts, so it lands immediately. Four characters means 65,536 and takes noticeably longer. Six characters means sixteen million, which you can watch happen.",
      "Beyond the classroom this shows what \"randomness with a large space\" means. Each extra character multiplies the cost by sixteen, so long vanity addresses are not impossible, merely expensive in time or money. It also shows that a pretty address is not safer than a plain one: safety comes from the length of the key, not from the look of the address."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> ابدأ بحرفين وشوفها بتلاقي بسرعة، بعدين 4 حروف وشوف الوقت بيطول.',
    en: '<b>Try this:</b> start with two characters and it finds fast; go to four and watch the time grow.'
  },
  schematic: false,
  source: { label: 'Ethereum address space (160-bit) — expected work for a prefix', url: 'https://ethereum.org/en/developers/docs/accounts/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var B = window.BCL;
    var prefix = 'abc';
    var found = null, attempts = 0, running = false, ms = 0;
    var mTries = api.metric({ label: { ar: 'محاولات', en: 'Attempts' } });
    var mTime = api.metric({ label: { ar: 'الزمن', en: 'Time' }, unit: 'ms' });
    var mAddr = api.metric({ label: { ar: 'العنوان', en: 'Address' } });

    var input = api.ui.text(api.panel, { label: { ar: 'بداية مطلوبة (هيكس)', en: 'Wanted prefix (hex)' }, value: prefix, maxLength: 6,
      oninput: function (v) { prefix = v.replace(/[^0-9a-fA-F]/g, '').toLowerCase(); } });
    api.ui.button(api.panel, { label: { ar: 'ابدأ البحث', en: 'Start search' }, onclick: function () { search(); } });

    function search() {
      found = null; attempts = 0; running = true;
      var t0 = performance.now();
      var budget = 20000;
      function chunk() {
        for (var i = 0; i < budget; i++) {
          var seed = 'vanity ' + Math.random() + Math.random();
          var priv = B.bytesToHex(B.sha256(seed));
          var addr = B.ethAddress(priv).slice(2).toLowerCase();
          attempts++;
          if (addr.startsWith(prefix)) { found = { addr: '0x' + addr, priv: priv }; break; }
        }
        ms = performance.now() - t0;
        mTries.set(api.fmt(attempts));
        mTime.set(ms.toFixed(0));
        if (found) {
          running = false;
          mAddr.set(found.addr.slice(0, 14) + '…');
          draw();
        } else {
          draw();
          setTimeout(chunk, 0);
        }
      }
      chunk();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('المطلوب: 0x' + prefix + '…  — المتوقع ≈ ' + api.fmt(Math.pow(16, prefix.length)) + ' محاولة',
        'Wanted: 0x' + prefix + '… — expected ≈ ' + api.fmt(Math.pow(16, prefix.length)) + ' tries'), padX, 26);
      // شريط تقدم الاحتمال
      var expected = Math.pow(16, prefix.length);
      var p = 1 - Math.exp(-attempts / expected);
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      ctx.fillRect(padX, 44, w - padX * 2, 12);
      ctx.fillStyle = found ? '#5bd97a' : '#f0b429';
      ctx.fillRect(padX, 44, (w - padX * 2) * Math.min(1, p), 12);
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('احتمال النجاح حتى الآن: ' + (p * 100).toFixed(1) + '%', 'Chance so far: ' + (p * 100).toFixed(1) + '%'), padX, 74);
      if (found) {
        ctx.font = '700 12px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = '#5bd97a';
        ctx.fillText(found.addr, padX, 108);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(150,175,205,0.9)';
        ctx.fillText(api.t('العنوان ده جاي من مفتاح خاص عشوائي — وده اللي بيخلي البحث مكلف.', 'This address came from a random private key, which is what makes the search expensive.'), padX, 132);
      } else {
        ctx.font = '700 13px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = '#f7b23f';
        ctx.fillText('0x' + '…'.repeat(1) + '  ' + (running ? api.t('جاري البحث', 'searching') : ''), padX, 110);
      }
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> العنوان المميز مش «أقوى»، هو مجرد صدفة اشتُريت بوقت. كل رمز إضافي بيضرب التكلفة في 16.',
      '<b>Takeaway:</b> A vanity address is not stronger, it is a coincidence bought with time. Every extra character multiplies the cost by 16.'));

    draw();
    st.onDraw(function () { draw(); });
  }
});
