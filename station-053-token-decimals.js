LAB.define({
  id: 'token-decimals', num: 53, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 7h14M5 12h9M5 17h5"/></svg>',
  title: { ar: 'الكسور: 18 صفر بتفرق', en: 'Decimals: 18 zeros make the difference' },
  subtitle: { ar: 'الرموز', en: 'Tokens' },
  card: { ar: 'العقد بيحفظ أعداد صحيحة بس. شوف إزاي 1 توكن بيبقى عدد ضخم، وإيه اللي يحصل لو الواجهة قرأت الكسور غلط.', en: 'The contract stores integers only. See how 1 token becomes a huge integer, and what happens when a frontend reads the decimals wrong.' },
  fact: {
    ar: 'مفيش كسور داخل العقد: الرصيد عدد صحيح بوحدات صغيرة (wei للـ ETH، وأصغر وحدة للتوكن). لو الكسور 18، فـ 1 توكن = 10^18 وحدة. أغلب مشاكل الرموز بتيجي من قراءة الكسور غلط: واجهة بتفترض 18 وبتقرأ توكن بـ 6، فبتعرض رقم أكبر تريليون مرة. الحساب هنا حقيقي: تحويلات BigInt دقيقة على أرقام 256 بت.',
    en: 'There are no fractions inside the contract: a balance is an integer in the smallest unit (wei for ETH, the smallest unit for a token). With 18 decimals, 1 token is 10^18 units. Most token bugs come from reading decimals wrong: a UI that assumes 18 and reads a 6-decimal token displays a number a trillion times too big. The computation here is real: exact BigInt conversions on 256-bit numbers.'
  },
  plain: {
    ar: [
      "العقد الذكي مبيعرفش كسور: كل الأرقام عنده صحيحة. عشان كده التوكن بيعرّف «كسور» (decimals) وهي عدد الأصفار اللي بتتحط ورا الرقم. لو الكسور 18، فـ1 توكن بيتخزّن كـ1,000,000,000,000,000,000 وحدة. الرقم ده هو الحقيقة في العقد، والواجهة بس هي اللي بتحط الفاصلة في مكانها عشان تقرا «1».",
      "تخيّلها زي ما تحسب بالمليم بدل الجنيه: الرقم اللي في الدفتر 1000 معناه جنيه واحد، لأن كل جنيه 1000 مليم. لو حد قرا الرقم 1000 على إنه جنيه، هيبقى غلط بـ1000 مرة. نفس الغلطة بتحصل في الرموز.",
      "في الشاشة بتختار الكسور (18 زي ETH، 8 زي WBTC، 6 زي USDC، أو صفر)، وتحدد الكمية، والبرنامج بيحسب الرقم الخام بضرب الكمية في 10 أس الكسور. بعدها في مفتاح «الواجهة بتفترض 18 غلط»: لو فعّلته، الواجهة بتقسم على 10^18 بينما العقد مخزّن 10^6، فبتعرض رقم أكبر بتريليون مرة، والعدّاد بيوري معامل الخطأ. جرّب 1 USDC: العقد بيخزّن 1,000,000، والواجهة الغلط بتعرض 0.000001 — أو العكس لو الاتجاه اتعكس.",
      "الفايدة خارج الدرس إن أغلب «الرصيد غلط» اللي بيشوفه الناس في المحافظ سببه الكسور. والقاعدة العملية لأي كود بيتعامل مع توكن: اقرا decimals() من العقد نفسه، وما تفترضش 18."
    ],
    en: [
      "A smart contract does not know fractions: all its numbers are integers. So a token declares \"decimals\", the number of zeros appended to the stored figure. With 18 decimals, one token is stored as 1,000,000,000,000,000,000 units. That integer is the truth inside the contract, and the interface merely places the decimal point so you read \"1\".",
      "Think of counting in piastres instead of pounds. The number 1000 in the ledger means one pound, because a pound is a thousand piastres. Read that 1000 as pounds and you are wrong by a factor of a thousand. The same mistake happens with tokens.",
      "On screen you pick the decimals (18 as with ETH, 8 as with WBTC, 6 as with USDC, or zero), set an amount, and the program computes the raw integer by multiplying by 10 to the decimals. Then there is the \"UI wrongly assumes 18\" switch: turn it on and the interface divides by 10^18 while the contract stores 10^6, so it displays a number a trillion times too large and the counter shows the error factor. Try one USDC: the contract stores 1,000,000 and the wrong interface shows 0.000001, or the reverse if the direction is flipped.",
      "Beyond the lesson, most \"wrong balance\" reports people see in wallets come from decimals. The practical rule for any code handling a token is to read decimals() from the contract itself and never assume 18."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الكسور من 18 لـ 6 وشوف العدد الخام بيتقسم تريليون مرة.',
    en: '<b>Try this:</b> change decimals from 18 to 6 and watch the raw integer shrink a trillion times.'
  },
  task: { ar: 'شوف إزاي 1 توكن يتخزّن كعدد صحيح، وإيه اللي بيحصل عند اختلاف الكسور.', en: 'See how 1 token is stored as an integer, and what happens when decimals disagree.' },
  schematic: false,
  source: { label: 'EIP-20: decimals() and unit conventions', url: 'https://eips.ethereum.org/EIPS/eip-20#decimals' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var dec = 18, human = 1, mismatch = false;
    var mRaw = api.metric({ label: { ar: 'العدد الخام في العقد', en: 'Raw integer in contract' } });
    var mShown = api.metric({ label: { ar: 'اللي الواجهة بتعرضه', en: 'What the UI shows' }, unit: 'TKN' });
    var mErr = api.metric({ label: { ar: 'الخطأ', en: 'Error factor' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'كسور التوكن (decimals)', en: 'Token decimals' }, value: '18',
      options: [
        { value: '18', label: { ar: '18 (ETH)', en: '18 (ETH)' } },
        { value: '8', label: { ar: '8 (WBTC)', en: '8 (WBTC)' } },
        { value: '6', label: { ar: '6 (USDC)', en: '6 (USDC)' } },
        { value: '0', label: { ar: '0', en: '0' } }
      ],
      onchange: function (v) { dec = Number(v); render(); }
    });
    api.ui.slider(api.panel, { label: { ar: 'الكمية بالتوكن', en: 'Amount in tokens' }, min: 1, max: 1000, step: 1, value: 1, oninput: function (v) { human = v; render(); } });
    api.ui.toggle(api.panel, { label: { ar: 'الواجهة بتفترض 18 غلط', en: 'UI wrongly assumes 18 decimals' }, value: false, onLabel: { ar: 'غلط', en: 'wrong' }, offLabel: { ar: 'صح', en: 'correct' }, onchange: function (v) { mismatch = v; render(); } });

    function fmtBig(b) { return b.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

    function render() {
      var raw = BigInt(human) * (10n ** BigInt(dec));
      var uiDec = mismatch ? 18 : dec;
      // الواجهة بتقسم على 10^uiDec
      var shown = Number(raw) / Math.pow(10, uiDec);
      var err = shown / human;
      mRaw.set(fmtBig(raw));
      mShown.set(shown >= 1e9 ? shown.toExponential(3) : String(Number(shown.toFixed(6))));
      mErr.set(err === 1 ? '×1' : '×' + (err >= 1e9 ? err.toExponential(2) : err.toPrecision(3)));
      draw(raw, shown, err);
    }

    function draw(raw, shown, err) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('المسار: كمية بشرية ← عدد صحيح ← عرض', 'Path: human amount → integer → display'), padX, 24);
      var rows = [
        [api.t('الكمية اللي كتبتها', 'You typed'), human + ' TKN', '#cfe0f5'],
        [api.t('التحويل: × 10^' + dec, 'Scale: × 10^' + dec), fmtBig(raw), '#9be8b4'],
        [api.t('العقد بيحفظ', 'Contract stores'), fmtBig(raw), '#9be8b4'],
        [api.t('الواجهة بتقسم على 10^' + (mismatch ? 18 : dec), 'UI divides by 10^' + (mismatch ? 18 : dec)), shown >= 1e9 ? shown.toExponential(4) : String(Number(shown.toFixed(6))) + ' TKN', mismatch ? '#ef6472' : '#cfe0f5']
      ];
      rows.forEach(function (r, i) {
        var y = 44 + i * 40;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 32);
        ctx.strokeStyle = 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 32);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(175,198,225,0.95)';
        ctx.fillText(r[0], padX + 10, y + 21);
        ctx.font = '600 11px ui-monospace,Menlo,monospace';
        ctx.fillStyle = r[2];
        ctx.fillText('\u202A' + r[1], padX + 250, y + 21);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = mismatch ? '#ef6472' : 'rgba(140,165,195,0.85)';
      ctx.fillText(mismatch
        ? api.t('الخطأ × ' + (err >= 1e9 ? err.toExponential(2) : err.toPrecision(3)) + ': الواجهة بتعرض رقم أكبر بكتير من الحقيقة.', 'Error ×' + (err >= 1e9 ? err.toExponential(2) : err.toPrecision(3)) + ': the UI shows a number far larger than reality.')
        : api.t('الكسور مجرد اتفاق على مكان الفاصلة، مش على قيمة العدد.', 'Decimals are just a convention about where the point sits, not about the number\u2019s value.'),
        padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الرقم الخام هو الحقيقة، والكسور اتفاق عرض. أي كود بيتعامل مع توكن لازم يقرأ decimals() من العقد نفسه، مش يفترض 18.',
      '<b>Takeaway:</b> The raw integer is the truth; decimals are a display convention. Any code handling a token must read decimals() from the contract, never assume 18.'));
    render();
    st.onDraw(function () { render(); });
  }
});
