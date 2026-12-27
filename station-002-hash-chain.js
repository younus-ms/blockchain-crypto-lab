LAB.define({
  id: 'hash-chain', num: 2, category: 'foundations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2.5" y="8.5" width="7" height="7" rx="1.5"/><rect x="14.5" y="8.5" width="7" height="7" rx="1.5"/><path d="M9.5 12h5"/></svg>',
  title: { ar: 'سلسلة الهاش: خلّي بلوك واحد يكسرها', en: 'A hash chain: break one block' },
  subtitle: { ar: 'السلسلة', en: 'The chain' },
  card: { ar: 'أربع بلوكات كل واحد فيه بصمة اللي قبله. غيّر بيانات بلوك وشوف كل اللي بعده بيفسد.', en: 'Four blocks, each carrying the previous digest. Change one block and watch everything after it go bad.' },
  fact: {
    ar: 'كل بلوك بيحتفظ ببصمة البلوك اللي قبله (prev hash). البصمة تُحسب على المحتوى كله بما فيه بصمة الأب. النتيجة: تعديل بلوك قديم يغيّر بصمته، فتبقى بصمة البلوك اللي بعده غلط، وهكذا لآخر السلسلة. عشان كده تعديل التاريخ يحتاج إعادة حساب كل البلوكات اللي بعده — وده بالظبط اللي التعدين بيمنعه.',
    en: 'Each block stores the digest of the block before it. That digest covers the whole content, including the parent digest. So editing an old block changes its digest, which no longer matches what the next block recorded, and so on to the tip. Rewriting history therefore means recomputing every later block, which is what mining makes expensive.'
  },
  plain: {
    ar: [
      "البلوك في السلسلة مش صفحة مستقلة، ده صفحة مكتوب فيها بصمة الصفحة اللي قبلها. والبصمة هي نفس الفكرة من المحطة اللي فاتت: رقم بطول ثابت بيتحسب من المحتوى كله. لما كل بلوك يشيل بصمة اللي قبله، بيحصل ربط بينهم: أي تعديل في بلوك قديم بيغيّر بصمته، والبصمة دي مسجّلة جوه البلوك اللي بعده، فالبلوك اللي بعده على طول بيبان مزيّف.",
      "تخيّلها زي حبل غسيل معقود: كل قطعة قماش معقودة في اللي قبلها، ولو شلت قطعة من النص، كل العقد اللي بعدها بتفضل مربوطة في الهوا وما بقتش واصلة لحاجة. الحبل نفسه ما اتقطعش، بس الترتيب بقى بايظ من مكان واحد لآخره.",
      "الشاشة فيها 4 بلوكات. البلوك الأول بصمته بتتحسب من أصفار طويلة + بياناته، وكل بلوك بعده بصمته = SHA-256 على (بصمة اللي قبله + علامة | + بياناته). كل بلوك سجّل بصمة أبوه وقت ما اتولد، والقانون اللي بيفحص بيعيد الحساب من الأول ويقارن: أول بلوك تلاقي فيه البصمة المسجّلة مش زي اللي طلعت من الحساب، هو اللي اتكسر. العدّاد «بلوكات صالحة» بيبدأ من 4 وينقص واحد لكل بلوك اتكسر، و«أول بلوك مكسور» بيقول رقمه، و«بصمة آخر بلوك» هي البصمة اللي بتتغيّر أول ما تعدّل حاجة ولو حرف.",
      "الفكرة دي هي اللي بتخلي تعديل تاريخ قديم في البلوكتشين مش مجرد تعديل صفحة: لازم تعيد حساب كل بلوك بعده، وده شغل ضخم. ونفس المنطق بيستخدمه أي نظام تحديثات بيتأكد إن الملف اللي نزل زي اللي اتنشر بالظبط."
    ],
    en: [
      "A block is not a page on its own: it is a page that carries the fingerprint of the page before it. A fingerprint, or digest, is the same idea as the previous station: a fixed-length number computed from the whole content. Because every block carries the previous digest, the blocks are tied to each other, so editing an old block changes its digest, that digest is already recorded inside the next block, and the next block is immediately exposed as false.",
      "Picture a clothesline tied in knots: each piece of laundry is knotted to the one before it, and if you pull one piece out of the middle, every knot after it hangs in the air, connected to nothing. The line is not cut, but the order is broken from one point to the end.",
      "The screen holds four blocks. The first one's digest is computed from a run of zeros plus its data, and each later block's digest is SHA-256 over the previous digest, a separator bar, and its own data. Every block recorded its parent's digest when it was created, and the check recomputes the chain from the start and compares: the first block whose recorded digest no longer matches the recomputed one is where the chain breaks. The \"valid blocks\" counter starts at four and drops by one per broken block, \"first broken block\" names its number, and \"tip digest\" is the value that moves the moment you edit anything, even a single letter.",
      "That is what makes rewriting old history in a blockchain more than editing a page: every later block has to be recomputed, which is a mountain of work. The same logic sits behind software updates, where a downloaded file is checked against the digest that was published for it."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اضغط على أي بلوك وعدّل قيمته. شوف أول بلوك اتكسر وأي بلوكات بقت غير صالحة.',
    en: '<b>Try this:</b> click any block, change its value, and see which block breaks first and how many after it become invalid.'
  },
  task: { ar: 'عدّل بلوك في النص، وخلي المحاكاة تلقط الكسر.', en: 'Edit a block in the middle and let the check catch it.' },
  schematic: false,
  source: { label: 'Bitcoin whitepaper §3–4 (timestamp server, proof-of-work chain)', url: 'https://bitcoin.org/bitcoin.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    st.onDraw(function () { render(); });
    var B = window.BCL;
    var blocks = [
      { data: 'genesis: 50 coins to Ali' },
      { data: '50 coins Ali -> Mona' },
      { data: '50 coins Mona -> Sami' },
      { data: '50 coins Sami -> Nour' }
    ];
    var selected = 1;
    var goal = api.goal(api.t('لسه مفيش كسر — عدّل بيانات بلوك.', 'Nothing broken yet — edit a block.'));

    var mValid = api.metric({ label: { ar: 'بلوكات صالحة', en: 'Valid blocks' }, unit: '/ 4' });
    var mFirst = api.metric({ label: { ar: 'أول بلوك مكسور', en: 'First broken block' } });
    var mRoot = api.metric({ label: { ar: 'بصمة آخر بلوك', en: 'Tip digest' } });

    // إعادة حساب السلسلة كلها: بصمة كل بلوك = sha256(prev + data)
    function chain() {
      var prev = '0'.repeat(64), out = [];
      blocks.forEach(function (b) {
        var h = B.sha256hex(prev + '|' + b.data);
        out.push({ data: b.data, prev: prev, hash: h, ok: h === B.sha256hex(prev + '|' + b.data) });
        prev = h;
      });
      return out;
    }
    // قواعد الصحة: بصمة كل بلوك لازم تطابق prev المسجّل في اللي بعده
    function validate() {
      var prev = '0'.repeat(64), firstBad = -1;
      for (var i = 0; i < blocks.length; i++) {
        var h = B.sha256hex(prev + '|' + blocks[i].data);
        if (i > 0 && blocks[i].prevRecorded && blocks[i].prevRecorded !== prev && firstBad < 0) firstBad = i;
        blocks[i].hash = h;
        blocks[i].prevRecorded = blocks[i].prevRecorded || prev;
        prev = h;
      }
      return firstBad;
    }

    // نحفظ بصمة الأب المسجّلة وقت الإنشاء (زي ما البلوك بيسجّلها)
    var prev = '0'.repeat(64);
    blocks.forEach(function (b) { b.prevRecorded = prev; prev = B.sha256hex(prev + '|' + b.data); });

    var input = api.ui.text(api.panel, {
      label: { ar: 'بيانات البلوك رقم ' + (selected + 1), en: 'Data of block ' + (selected + 1) },
      value: blocks[selected].data, maxLength: 40,
      oninput: function (v) { blocks[selected].data = v; render(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'اختار البلوك', en: 'Pick a block' }, min: 1, max: 4, step: 1, value: selected + 1,
      format: function (v) { return '#' + v; },
      oninput: function (v) { selected = v - 1; input.set(blocks[selected].data); render(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'رجّع السلسلة زي ما كانت', en: 'Restore the chain' },
      onclick: function () {
        var orig = ['genesis: 50 coins to Ali', '50 coins Ali -> Mona', '50 coins Mona -> Sami', '50 coins Sami -> Nour'];
        blocks.forEach(function (b, i) { b.data = orig[i]; });
        input.set(blocks[selected].data); render();
      }
    });

    function render() {
      var prevH = '0'.repeat(64), firstBad = -1;
      var hashes = [];
      for (var i = 0; i < blocks.length; i++) {
        var h = B.sha256hex(prevH + '|' + blocks[i].data);
        var match = blocks[i].prevRecorded === prevH;
        if (!match && firstBad < 0 && i > 0) firstBad = i;
        hashes.push({ h: h, match: match });
        prevH = h;
      }
      var bad = 0;
      for (var k = 1; k < blocks.length; k++) if (!hashes[k].match) bad++;

      mValid.set(String(4 - bad));
      mFirst.set(firstBad > 0 ? '#' + (firstBad + 1) : api.t('لا شيء', 'none'));
      mFirst.tone(firstBad > 0 ? '#ef6472' : '#5bd97a');
      mRoot.set(hashes[3].h.slice(0, 10) + '…');
      if (firstBad > 0) goal.set(true, api.t('السلسلة اتكسرت من البلوك #' + (firstBad + 1) + ' — أي عقدة بترفض السلسلة دي.',
        'Broken at block #' + (firstBad + 1) + ' — any node rejects this chain.'));
      else goal.set(false, api.t('السلسلة سليمة — عدّل بيانات بلوك.', 'Chain is intact — edit a block.'));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var n = blocks.length;
      var gap = Math.min(26, w * 0.03);
      var bw = (w - gap * (n - 1) - 32) / n;
      var bh = Math.min(150, h * 0.62);
      var y = (h - bh) / 2 - 6;
      for (var j = 0; j < n; j++) {
        var x = 16 + j * (bw + gap);
        var broken = j > 0 && !hashes[j].match;
        ctx.fillStyle = broken ? 'rgba(239,100,114,0.13)' : 'rgba(12,20,33,0.95)';
        ctx.strokeStyle = broken ? '#ef6472' : (j === selected ? '#f0b429' : '#24374f');
        ctx.lineWidth = j === selected ? 2 : 1.3;
        if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, bw, bh, 10); ctx.fill(); ctx.stroke(); }
        else { ctx.fillRect(x, y, bw, bh); ctx.strokeRect(x, y, bw, bh); }
        ctx.textAlign = 'center';
        ctx.font = '700 12px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = broken ? '#ffb3bc' : '#eaf1fa';
        ctx.fillText('#' + (j + 1), x + bw / 2, y + 20);
        ctx.font = '500 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(150,175,205,0.9)';
        ctx.fillText('prev ' + hashes[j].h.slice(0, 8), x + bw / 2, y + 38);
        ctx.fillText('hash ' + hashes[j].h.slice(0, 8), x + bw / 2, y + 54);
        // البيانات داخل البلوك (سطرين كحد أقصى)
        ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(200,215,235,0.95)';
        var words = blocks[j].data.split(' ');
        var line = '', ly = y + 78;
        for (var q = 0; q < words.length; q++) {
          var test = line ? line + ' ' + words[q] : words[q];
          if (ctx.measureText(test).width > bw - 14) { ctx.fillText(line, x + bw / 2, ly); ly += 14; line = words[q]; }
          else line = test;
        }
        if (line) ctx.fillText(line, x + bw / 2, ly);
        if (broken) {
          ctx.fillStyle = '#ef6472';
          ctx.font = '700 11px "Noto Kufi Arabic",system-ui,sans-serif';
          ctx.fillText(api.t('بصمة الأب مش مطابقة', 'parent digest mismatch'), x + bw / 2, y + bh - 10);
        }
        if (j < n - 1) {
          ctx.strokeStyle = (j + 1 < n && hashes[j + 1].match) ? 'rgba(55,214,194,0.6)' : 'rgba(239,100,114,0.7)';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(x + bw, y + bh / 2); ctx.lineTo(x + bw + gap, y + bh / 2); ctx.stroke();
        }
      }
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> البلوك مش مستقل: هو مربوط ببصمة اللي قبله. أي تعديل في الماضي بيغيّر كل البصمات بعده، وده اللي بيخلي إعادة كتابة التاريخ مكلفة.',
      '<b>Takeaway:</b> A block is not independent: it is bound to the digest before it. Any edit to the past changes every digest after it, which is what makes rewriting history expensive.'));

    render();
  }
});
