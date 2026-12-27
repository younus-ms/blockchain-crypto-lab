LAB.define({
  id: 'hardware', num: 16, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/></svg>',
  title: { ar: 'ASIC وGPU وCPU: فرق مش في السرعة بس', en: 'ASIC, GPU, CPU: the gap is not just speed' },
  subtitle: { ar: 'العتاد', en: 'Hardware' },
  card: { ar: 'قارن ثلاثة أنواع عتاد على نفس الصعوبة: الوقت المتوقع للبلوك والطاقة لكل تيراهاش.', en: 'Compare three hardware classes at the same difficulty: expected time per block and energy per terahash.' },
  fact: {
    ar: 'الوقت المتوقع لبلوك = (الصعوبة × 2³²) ÷ الهاش/ثانية. الصعوبة الحالية للبيتكوين بمئات التريليونات، فالحساب بيطلع أرقامًا هائلة للـCPU والـGPU. الفرق الحقيقي في الكفاءة: ASIC حديث بيعمل تيراهاش بـ15–25 جول، والـGPU بيعمل ميجاهاشات بجولات، أي أضعف بآلاف المرات لكل وحدة طاقة. الأرقام هنا من مواصفات معلنة، والمدخلات ظاهرة.',
    en: 'Expected time per block = (difficulty × 2³²) ÷ hashes per second. Bitcoin difficulty is in the hundreds of trillions, so the CPU and GPU numbers come out astronomical. The real gap is efficiency: a modern ASIC does a terahash for 15–25 joules while a GPU does megahashes per joule, thousands of times worse per unit of energy. The figures here come from published specs, with inputs shown.'
  },
  plain: {
    ar: [
      "الثلاث أجهزة هنا بتعمل نفس الخوارزمية بالظبط، والفرق بينهم مش في الذكاء، في التنفيذ. الـCPU معالج عام بيقدر يعمل أي حاجة، والـGPU معالج رسومات فيه آلاف الوحدات الصغيرة اللي بتعمل نفس العملية بالتوازي، والـASIC شريحة متعملة مخصوص لخوارزمية واحدة بس وبتعملها أسرع وأرخص في الطاقة. عشان تحسب الوقت المتوقع للبلوك: الصعوبة × 2^32 بتطلع عدد الهاشات المتوقع، وتقسمه على هاش/ثانية.",
      "تخيّلها زي نقل بضاعة: مقطورة نقل وعربية نصف نقل وموتوسيكل. التلاتة بيوصلوا، بس المقطورة بتنقل الطن بأقل وقود لكل كيلومتر. الفرق مش في السرعة القصوى، في التكلفة لكل وحدة عمل.",
      "الأرقام على الشاشة: منزلق الصعوبة بيتحرك على قوى العشرة من 10^1 لـ10^16، والبرنامج بيحسب لكل جهاز الزمن = الصعوبة × 4,294,967,296 (وده 2^32) ÷ الهاش/ثانية. عند صعوبة 10^14، الـASIC اللي بيعمل 200 تيراهاش/ثانية محتاج ملايين الثواني لبلوك واحد، والـGPU والـCPU أرقامهم بتطلع بالسنين — وده طبيعي، لأن الفرد الواحد قصاد الشبكة كلها. العمود الأخير بيحسب جول/تيراهاش = القدرة بالواط ÷ (الهاش/ثانية ÷ تريليون)، فبيطلع للـASIC رقم في العشرينات، وللـGPU والـCPU أرقام بآلاف وملايين، وده الفرق الحقيقي.",
      "الفايدة خارج الدرس إن نفس المنطق بيحكم أي حاجة بتشتغل بالكمبيوتر: فيه شغل عام بيتعمل على أي جهاز، وشغل متخصص بيتعمل على شريحة مخصوصة بجزء من التكلفة. اللي بيفهم الفرق ده بيختار العتاد صح، واللي ما بيفهموش بيدفع أضعاف."
    ],
    en: [
      "All three devices here run exactly the same algorithm; the difference is not intelligence but implementation. A CPU is a general processor that can do anything, a GPU is a graphics processor with thousands of small units doing the same operation in parallel, and an ASIC is a chip built for one algorithm only, which it runs faster and far cheaper in energy. Expected time per block is difficulty × 2^32 to get the expected number of hashes, divided by hashes per second.",
      "Think of hauling freight: an articulated lorry, a pickup, and a motorbike. All three deliver, but the lorry moves a tonne on the least fuel per kilometre. The gap is not top speed, it is cost per unit of work.",
      "The figures on screen: the difficulty slider moves in powers of ten from 10^1 to 10^16, and the program computes each device's time as difficulty × 4,294,967,296 (that is 2^32) ÷ hashes per second. At difficulty 10^14 an ASIC running 200 terahashes per second needs millions of seconds for one block, while the GPU and CPU numbers stretch into years, which is expected when one machine is measured against an entire network. The last column computes joules per terahash as watts ÷ (hashes per second ÷ one trillion), giving the ASIC a figure in the twenties and the GPU and CPU figures in the thousands and millions. That gap is the real story.",
      "Beyond the lesson the same logic governs anything that runs on computers: some work is general and runs anywhere, some is specialised and runs on purpose-built silicon at a fraction of the cost. Understanding the difference is the difference between buying the right hardware and paying many times over."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الصعوبة لـ 1 وشوف الأجهزة التلاتة بتلاقي بلوك بسرعة — عشان كده التستنت والتجارب بتستخدم صعوبة منخفضة.',
    en: '<b>Try this:</b> drop difficulty to 1 and all three find blocks fast — which is why testnets and experiments run at low difficulty.'
  },
  schematic: false,
  source: { label: 'Bitcoin difficulty/target conversion (2³² hashes per difficulty unit)', url: 'https://developer.bitcoin.org/devguide/mining.html' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var diff = 1e14;
    var hw = [
      { n: 'ASIC S21', hs: 200e12, w: 3510, c: '#37d6c2' },
      { n: 'GPU 4090', hs: 1.5e9, w: 450, c: '#f7b23f' },
      { n: 'CPU i9', hs: 25e6, w: 125, c: '#9a8cf8' }
    ];
    var mBest = api.metric({ label: { ar: 'أسرع جهاز', en: 'Fastest' } });
    var mRatio = api.metric({ label: { ar: 'فرق الطاقة/هاش', en: 'Energy gap' }, unit: '×' });

    api.ui.slider(api.panel, {
      label: { ar: 'صعوبة الشبكة', en: 'Network difficulty' }, min: 1, max: 16, step: 1, value: 14,
      format: function (v) { return '10^' + v; }, oninput: function (v) { diff = Math.pow(10, v); render(); }
    });

    function human(sec) {
      if (sec < 1) return (sec * 1000).toFixed(0) + ' ms';
      if (sec < 90) return sec.toFixed(1) + ' s';
      if (sec < 5400) return (sec / 60).toFixed(1) + ' min';
      if (sec < 172800) return (sec / 3600).toFixed(1) + ' h';
      if (sec < 3.15e7) return (sec / 86400).toFixed(1) + ' days';
      return (sec / 3.15e7).toExponential(2) + ' years';
    }
    function render() {
      var rows = hw.map(function (x) {
        var sec = diff * Math.pow(2, 32) / x.hs;
        var jPerTh = x.w / (x.hs / 1e12);
        return { n: x.n, sec: sec, jPerTh: jPerTh, c: x.c, hs: x.hs, w: x.w };
      });
      mBest.set('ASIC');
      mRatio.set(api.fmt(Math.round(rows[1].jPerTh / rows[0].jPerTh)));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, top = 30, rowH = Math.min(58, (h - 70) / 3);
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('الجهاز', 'device'), padX, 18);
      ctx.fillText(api.t('الوقت المتوقع للبلوك', 'expected time per block'), padX + 130, 18);
      ctx.fillText(api.t('جول/تيراهاش', 'J per TH'), w - 120, 18);
      rows.forEach(function (r, i) {
        var y = top + i * rowH;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, rowH - 8);
        ctx.strokeStyle = r.c; ctx.strokeRect(padX, y, w - padX * 2, rowH - 8);
        ctx.font = '700 11.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = r.c;
        ctx.fillText(r.n, padX + 10, y + 20);
        ctx.font = '500 9.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(150,175,205,0.85)';
        ctx.fillText((r.hs / 1e12 >= 1 ? (r.hs / 1e12).toFixed(0) + ' TH/s' : (r.hs / 1e9).toFixed(1) + ' GH/s'), padX + 10, y + 36);
        ctx.font = '700 12px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = '#eaf1fa';
        ctx.fillText(human(r.sec), padX + 130, y + 26);
        ctx.font = '600 11px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = r.jPerTh < 100 ? '#5bd97a' : r.jPerTh < 1e6 ? '#f7b23f' : '#ef6472';
        ctx.textAlign = 'right';
        ctx.fillText(r.jPerTh < 1 ? r.jPerTh.toFixed(2) : api.fmt(Math.round(r.jPerTh)), w - padX - 10, y + 26);
        ctx.textAlign = 'left';
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('الوقت = (الصعوبة × 2³²) ÷ الهاش/ثانية — متوسط، مش وعد.', 'Time = (difficulty × 2³²) ÷ hashes/s — an average, not a promise.'), padX, h - 10);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> نفس الخوارزمية، فرق آلاف المرات في الكفاءة. ده اللي بيحوّل التعدين من نشاط عشوائي لصناعة عتاد.',
      '<b>Takeaway:</b> Same algorithm, thousands of times difference in efficiency. That is what turned mining from a hobby into an industry of hardware.'));

    render();
    st.onDraw(function () { render(); });
  }
});
