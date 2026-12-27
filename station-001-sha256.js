LAB.define({
  id: 'sha256', num: 1, category: 'foundations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 3 7 21M17 3l-2 18M3.5 8.5h17M2.5 15.5h17"/></svg>',
  title: { ar: 'SHA-256: البصمة الحقيقية', en: 'SHA-256: the real fingerprint' },
  subtitle: { ar: 'الهاش', en: 'Hashing' },
  card: { ar: 'اكتب أي نص، خد بصمته الحقيقية بـ SHA-256، وشوف حرف واحد بيقلب نصف البتات.', en: 'Type any text, get its real SHA-256 digest, and watch one character flip half the bits.' },
  fact: {
    ar: 'SHA-256 بياخد أي مدخل ويطلع 256 بت (64 خانة هيكس) بنفس الطول دائمًا. الخاصية اللي بتبني عليها البلوك تشين: تغيير حرف واحد بيغيّر حوالي نصف البتات، ومفيش طريقة ترجع من البصمة للنص. الحساب هنا حقيقي: نفس الخوارزمية اللي في FIPS 180-4، شغالة في المتصفح بدون أي مكتبة.',
    en: 'SHA-256 turns any input into 256 bits (64 hex characters) of fixed length. The property blockchains rely on: one changed character moves about half the bits, and there is no way back from digest to text. The hash here is real: the FIPS 180-4 algorithm, running in the browser with no library.'
  },
  plain: {
    ar: [
      "SHA-256 ده اسم طريقة حساب ثابتة، مش برنامج معيّن. بتاخد أي حاجة تكتبها، طويلة أو قصيرة، وتطلّع في الآخر رقم بطول واحد ما بيتغيّرش: 256 بت. والبت هو أصغر وحدة في الكمبيوتر، قيمته يا صفر يا واحد، فـ256 بت بتتكتب 64 خانة من نظام اسمه «هيكس»، وهو نظام بيعدّ بـ16 رمز بدل 10، وكل خانة فيه بتختصر 4 بت.",
      "تخيّلها زي كارت الفهرسة في مكتبة كبيرة: مهما كان الكتاب اللي في إيدك 100 صفحة ولا 1000، الكارت اللي بيطلع من الجهاز مقاسه واحد وما بيتغيّرش. الفرق إن الكارت هنا مش بيكتب عنوان الكتاب، بيكتب رقم طويل شكله عشوائي، ولو غيّرت حرف واحد في العنوان الرقم بيتغيّر من أوله لآخره.",
      "في الشاشة فيه شبكتين، كل واحدة 256 مربع صغير: دي بصمة النص الأول، ودي بصمة النص بعد ما اتغيّر حرف. كل خانة هيكس بتتفتّح 4 مربعات، عشان كده 64 خانة = 256 مربع. العدّاد اللي فوق بيقارن مربع بمربع ويقول كام واحد اختلف، والمتوقع عشوائيًا 128 من 256 — نصهم بالظبط — وده سبب إن العدّاد بيبقى أخضر لما الرقم يقع بين 90 و166. العدّاد اللي جنبه بيقيس بالمللي ثانية قد إيه الكمبيوتر قعد يحسب البصمتين، والخوارزمية نفسها اللي في المعيار الرسمي FIPS 180-4 هي الشغالة هنا جوه المتصفح.",
      "الحكاية مش أكاديمية: أي موقع بينزّل ملف بيتأكد منه بالطريقة دي، وأي نظام بيخزّن كلمات السر بيخزّن بصمتها مش هي، وأي بلوك في أي بلوكتشين بيتعرّف ببصمته. ولما تفهم إن مفيش رجوع من البصمة للنص، تفهم ليه تسريب البصمة مش زي تسريب النص نفسه."
    ],
    en: [
      "SHA-256 is the name of a fixed recipe for computing something, not a particular program. It takes whatever you type, long or short, and returns a number of one size that never changes: 256 bits. A bit is the smallest thing a computer stores, either a zero or a one, so 256 bits are written as 64 characters in \"hex\", a counting system with sixteen symbols instead of ten where each character stands for four bits.",
      "Think of it as the catalogue card in a large library: however long the book in your hand, a hundred pages or a thousand, the card that comes out of the machine is the same size and shape. The difference is that this card does not carry the title. It carries a long number that looks random, and changing one letter of the title changes that number from beginning to end.",
      "The screen shows two grids of 256 small squares: the fingerprint of the first text and the fingerprint of the text after one character moved. Each hex character unpacks into four squares, which is why 64 characters make 256 squares. The counter compares square by square and reports how many differ. Chance alone would give 128 out of 256, exactly half, and that is why the counter turns green when the number lands between 90 and 166. The counter beside it times, in milliseconds, how long the two hashes took, and the algorithm running in this page is the one specified in the official FIPS 180-4 standard.",
      "None of this stays in the classroom. A download page checks a file this way, a login system stores fingerprints of passwords rather than the passwords, and every block in a blockchain is identified by its digest. Once you see that a digest cannot be turned back into its text, you also see why leaking a digest is not the same as leaking the text itself."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اكتب اسمك، بص على أول 16 بت، بعدين اضغط «غيّر حرف» وشوف كام بت اتغيّر. المتوقع عشوائيًا 128 من 256.',
    en: '<b>Try this:</b> type your name, look at the first 16 bits, then press "change one character" and count the bits that moved. Random expectation is 128 of 256.'
  },
  schematic: false,
  source: { label: 'NIST FIPS 180-4 — Secure Hash Standard', url: 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    st.onDraw(function () { recalc(); });
    var B = window.BCL;
    var a = 'block 1: pay Ali 10', b = 'block 1: pay Ali 11';
    var hA = B.sha256hex(a), hB = B.sha256hex(b);

    var mBits = api.metric({ label: { ar: 'بتات اتغيّرت', en: 'Bits changed' }, unit: '/ 256' });
    var mTime = api.metric({ label: { ar: 'زمن الحساب', en: 'Hash time' }, unit: 'ms' });
    var mHex = api.metric({ label: { ar: 'طول البصمة', en: 'Digest length' }, unit: 'bits' });

    api.ui.text(api.panel, {
      label: { ar: 'النص', en: 'Input' }, value: a, maxLength: 60,
      oninput: function (v) { a = v; b = v; recalc(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'غيّر حرف واحد', en: 'Change one character' },
      onclick: function () {
        var base = a || 'a';
        var last = base.charAt(base.length - 1);
        b = base.slice(0, -1) + String.fromCharCode(last.charCodeAt(0) === 122 ? 97 : last.charCodeAt(0) + 1);
        recalc();
      }
    });
    api.ui.button(api.panel, {
      label: { ar: 'مدخل عشوائي', en: 'Random input' },
      onclick: function () {
        a = 'block ' + (1 + Math.floor(Math.random() * 9999)) + ': pay ' + ['Ali', 'Mona', 'Sami', 'Nour'][Math.floor(Math.random() * 4)] + ' ' + (1 + Math.floor(Math.random() * 99));
        b = a; recalc();
      }
    });

    function bits(hex) {
      var out = [];
      for (var i = 0; i < hex.length; i++) {
        var v = parseInt(hex[i], 16);
        out.push((v >> 3) & 1, (v >> 2) & 1, (v >> 1) & 1, v & 1);
      }
      return out;
    }
    var hAarr = bits(hA), hBarr = bits(hB);

    function recalc() {
      var t0 = performance.now();
      hA = B.sha256hex(a); hB = B.sha256hex(b);
      var t1 = performance.now();
      hAarr = bits(hA); hBarr = bits(hB);
      var diff = 0;
      for (var i = 0; i < 256; i++) if (hAarr[i] !== hBarr[i]) diff++;
      mBits.set(String(diff)); mBits.tone(diff > 90 && diff < 166 ? '#5bd97a' : '#f7b23f');
      mTime.set((t1 - t0).toFixed(2));
      mHex.set('256');
      draw(diff);
    }

    function draw(diff) {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = Math.min(30, w * 0.04);

      // شبكة 32 عمود × 8 صفوف = 256 بت، مربّع لكل بت
      function grid(y, arr, color, label, hex) {
        ctx.textAlign = 'left';
        ctx.font = '600 10.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(150,175,205,0.95)';
        ctx.fillText(label + '  ' + hex.slice(0, 24) + '…' + hex.slice(-6), padX, y);
        var cols = 32, rows = 8;
        var cw = Math.min(22, (w - padX * 2) / cols);
        var ch = Math.max(6, cw * 0.62);
        var top = y + 8;
        for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
          var i = r * cols + c;
          ctx.fillStyle = arr[i] ? color : 'rgba(255,255,255,0.055)';
          ctx.fillRect(padX + c * cw, top + r * ch, cw - 1.2, ch - 1.2);
        }
        return top + rows * ch;
      }
      var y1 = grid(22, hAarr, '#37d6c2', api.t('النص الأول', 'first input'), hA);
      var y2 = grid(y1 + 34, hBarr, '#f7b23f', api.t('بعد تغيير حرف', 'one character changed'), hB);

      // تحديد البتات المختلفة بإطار أحمر في الشبكتين
      var cw2 = Math.min(22, (w - padX * 2) / 32), ch2 = Math.max(6, cw2 * 0.62);
      var t1 = 30, t2 = y1 + 34 + 8;
      ctx.strokeStyle = 'rgba(239,100,114,0.95)';
      ctx.lineWidth = 1.4;
      for (var j = 0; j < 256; j++) if (hAarr[j] !== hBarr[j]) {
        var r2 = Math.floor(j / 32), c2 = j % 32;
        ctx.strokeRect(padX + c2 * cw2 - 0.6, t1 + r2 * ch2 - 0.6, cw2 - 0.2, ch2 - 0.2);
        ctx.strokeRect(padX + c2 * cw2 - 0.6, t2 + r2 * ch2 - 0.6, cw2 - 0.2, ch2 - 0.2);
      }
      ctx.textAlign = 'left';
      ctx.font = '700 13px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#ef6472';
      ctx.fillText(diff + ' / 256 ' + api.t('بت اتغيّرت (المتوقع عشوائيًا 128)', 'bits flipped (random expectation 128)'), padX, y2 + 26);
      ctx.font = '500 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.9)';
      ctx.fillText(api.t('نفس المدخل دايمًا نفس البصمة. أي تغيير، ولو مسافة، بصمة مختلفة تمامًا.',
        'The same input always gives the same digest. Any change, even a space, gives a completely different one.'), padX, y2 + 46);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> البصمة مش تشفير قابل للفك، هي اختصار ثابت الطول. السلسلة كلها مبنية على إن أي تغيير في أي بلوك يغيّر بصمته، وبالتالي بصمة كل اللي بعده.',
      '<b>Takeaway:</b> The digest is not reversible encryption, it is a fixed-length summary. The whole chain rests on this: change any block and its digest changes, and so does every digest after it.'));

    recalc();
    api.onCleanup(function () {});
  }
});
