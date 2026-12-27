LAB.define({
  id: 'memory', num: 44, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="6.5" width="17" height="11" rx="2"/><path d="M7 10h3M7 14h6M14 10h3"/></svg>',
  title: { ar: 'الذاكرة: تكلفة تربيعية', en: 'Memory: a quadratic cost' },
  subtitle: { ar: 'الغاز', en: 'Gas' },
  card: { ar: 'حرّك حجم الذاكرة وشوف التكلفة: خطية في البداية، وبعدين تربيعية.', en: 'Move the memory size and watch the cost: linear at first, then quadratic.' },
  fact: {
    ar: 'الذاكرة في EVM بتتحاسب بالكلمة (32 بايت): 3 غاز لكل كلمة + كلمة²/512. يعني أول 1 كيلوبايت رخيص، لكن 1 ميجابايت بيكلف حوالي 4 مليون غاز. السبب: منع العقود من استخدام ذاكرة ضخمة. الحساب هنا حقيقي بنفس المعادلة.',
    en: 'EVM memory is charged per 32-byte word: 3 gas per word plus word²/512. The first kilobyte is cheap, but a megabyte costs around 4 million gas. The reason is to stop contracts from allocating huge memory. The computation here uses the same formula.'
  },
  plain: {
    ar: [
      "الذاكرة في EVM هي مساحة مؤقتة بتتبني مع كل تنفيذ وبتموت بعده، عكس التخزين الدائم. المشكلة إن العقد ممكن يطلب مساحة كبيرة، فالشبكة بتحاسب عليها بسعر مش خطي: 3 غاز لكل كلمة (32 بايت) زائد مربع عدد الكلمات مقسوم على 512. أول كيلوبايت رخيص (98 غاز)، لكن التوسّع الكبير بيبقى مكلف جدًا.",
      "تخيّلها زي ما تكبّر خيمة: القماش اللي بتحتاجه مش بيزيد بنفس نسبة طول الضلع، هو بيزيد مع المساحة، والمساحة بتزيد مع مربع الطول. عشان كده كل ما الخيمة تكبر، القماش بيتضاعف بسرعة أكبر من زيادة الضلع.",
      "في الشاشة منزلق من 1 لـ512 كيلوبايت، والبرنامج بيحوّل الحجم لكلمات (كل كلمة 32 بايت)، ويحسب التكلفة بالمعادلة: 3 × الكلمات + الكلمات² ÷ 512. عند 1 كيلوبايت = 32 كلمة: 96 + 2 = 98 غاز. عند 4 كيلوبايت = 128 كلمة: 384 + 32 = 416. عند 512 كيلوبايت = 16,384 كلمة: 49,152 + 524,288 = 573,440 غاز — رقم بيقرب من تكلفة عشرين خانة تخزين جديدة. الرسم بيوري المنحنى كله، والنقطة الزرقاء هي حجمك الحالي، والعدّاد الأخير بيحوّل الغاز لدولارات بمعدل 30 gwei وسعر 3000 دولار.",
      "الفايدة خارج الدرس إن ده مثال نادر على «سعر تربيعي» في نظام حقيقي: الهدف منه إن مفيش عقد واحد يقدر يستهلك ذاكرة الشبكة كلها. نفس الفكرة بتظهر في حدود البلوك ومعدل الرسوم، وكلها بتحل مشكلة واحدة: موارد محدودة لازم تتوزّع."
    ],
    en: [
      "EVM memory is temporary space built during a single execution and gone afterwards, unlike permanent storage. The problem is that a contract might ask for a great deal of it, so the network charges a price that is not linear: 3 gas per 32-byte word plus the square of the word count divided by 512. The first kilobyte is cheap at 98 gas, but large expansion gets very expensive.",
      "Think of enlarging a tent. The fabric you need does not grow with the length of a side, it grows with the area, and the area grows with the square of the length. Each time the tent gets bigger, the fabric multiplies faster than the side does.",
      "On screen a slider runs from 1 to 512 kilobytes, and the program converts the size into words of 32 bytes and applies the formula: 3 × words + words² ÷ 512. At one kilobyte, 32 words, that is 96 + 2 = 98 gas. At four kilobytes, 128 words, it is 384 + 32 = 416. At 512 kilobytes, 16,384 words, it is 49,152 + 524,288 = 573,440 gas, approaching the cost of twenty fresh storage slots. The drawing plots the whole curve, the blue dot marks your current size, and the last counter prices gas in dollars at 30 gwei with ether at 3,000.",
      "Beyond the lesson this is a rare example of a quadratic price in a real system, and its purpose is to ensure no single contract can consume all the network's memory. The same idea appears in block limits and fee rates, all solving one problem: scarce resources have to be shared."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن 1 كيلوبايت و10 كيلوبايت: الحجم ×10 والتكلفة ×100 تقريبًا.',
    en: '<b>Try this:</b> compare 1 KB and 10 KB: size ×10, cost about ×100.'
  },
  schematic: false,
  source: { label: 'Ethereum Yellow Paper — memory expansion cost (Gmemory, quadratic coefficient)', url: 'https://ethereum.github.io/yellowpaper/paper.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var kb = 4;
    var mGas = api.metric({ label: { ar: 'تكلفة الذاكرة', en: 'Memory gas' } });
    var mWord = api.metric({ label: { ar: 'لكل كلمة', en: 'Per word' }, unit: 'gas' });
    var mUSD = api.metric({ label: { ar: 'التكلفة', en: 'Cost' }, unit: 'USD' });

    api.ui.slider(api.panel, { label: { ar: 'حجم الذاكرة (كيلوبايت)', en: 'Memory size (KB)' }, min: 1, max: 512, step: 1, value: kb,
      format: function (v) { return '\u2066' + v + ' KB\u2069'; }, oninput: function (v) { kb = v; render(); } });

    function cost(words) { return 3 * words + Math.floor(words * words / 512); }

    function render() {
      var words = Math.ceil(kb * 1024 / 32);
      var g = cost(words);
      mGas.set(api.fmt(g));
      mWord.set((g / words).toFixed(1));
      mUSD.set('$' + (g * 30 * 1e-9 * 3000).toFixed(4));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 44, top = 30, bot = h - 36;
      // منحنى التكلفة
      var maxWords = Math.ceil(512 * 1024 / 32);
      var maxG = cost(maxWords);
      ctx.strokeStyle = 'rgba(36,55,79,0.9)';
      ctx.beginPath(); ctx.moveTo(padX, top); ctx.lineTo(padX, bot); ctx.lineTo(w - 20, bot); ctx.stroke();
      ctx.strokeStyle = '#f0b429';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (var i = 0; i <= 120; i++) {
        var wd = maxWords * i / 120;
        var x = padX + (w - padX - 20) * i / 120;
        var y = bot - (bot - top) * cost(wd) / maxG;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      var cw = Math.ceil(kb * 1024 / 32);
      var cx = padX + (w - padX - 20) * (cw / maxWords);
      var cy = bot - (bot - top) * cost(cw) / maxG;
      ctx.fillStyle = '#37d6c2';
      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('تكلفة الذاكرة: 3 × كلمات + كلمات² / 512', 'Memory cost: 3 × words + words² / 512'), padX, 18);
      ctx.font = '500 10px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = 'rgba(150,175,205,0.85)';
      ctx.fillText('0', padX - 4, bot + 14);
      ctx.fillText('512 KB', w - 70, bot + 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل مورد في EVM له سعر، والسعر مش خطي دايمًا. التربيع هو اللي بيمنع عقد واحد من استهلاك ذاكرة الشبكة كلها.',
      '<b>Takeaway:</b> Every EVM resource has a price, and the price is not always linear. The quadratic term is what stops one contract from eating all the network\'s memory.'));

    render();
    st.onDraw(function () { render(); });
  }
});
