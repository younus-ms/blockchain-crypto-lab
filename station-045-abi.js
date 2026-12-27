LAB.define({
  id: 'abi', num: 45, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8h6M4 12h10M4 16h4"/><path d="M15 6l5 6-5 6"/></svg>',
  title: { ar: 'ABI: إزاي البيانات بتتحوّل لبايتات', en: 'ABI: how a call becomes bytes' },
  subtitle: { ar: 'العقود', en: 'Contracts' },
  card: { ar: 'شوف استدعاء transfer(address,uint256) متحوّل لمحدّد 4 بايت + معاملات مبطنّة لـ32 بايت.', en: 'See a call to transfer(address,uint256) become a 4-byte selector plus 32-byte padded arguments.' },
  fact: {
    ar: 'استدعاء دالة في إيثريوم = 4 بايت محدّد (أول 4 بايت من Keccak-256 لتوقيع الدالة) + كل معامل مبطن لـ32 بايت. العنوان 20 بايت بيتحط في آخر 20 بايت من كلمة 32. الرقم uint256 بيتكتب 32 بايت. الحساب هنا حقيقي: بنحسب المحدّد بـKeccak ونبني البايتات بنفس القواعد.',
    en: 'Calling a function on Ethereum means a 4-byte selector (the first four bytes of Keccak-256 of the function signature) plus each argument padded to 32 bytes. A 20-byte address sits in the last 20 bytes of a 32-byte word; a uint256 is written across 32 bytes. The computation here is real: the selector is Keccak-computed and the bytes follow the same rules.'
  },
  plain: {
    ar: [
      "العقد الذكي مش بيفهم أسماء الدوال اللي بتكتبها في الكود بتاعك: هو بيقرا بايتات. عشان كده فيه ABI، وهو اتفاق على شكل الاستدعاء: أول 4 بايت اسمها «المحدّد» (selector) وهي أول 4 بايت من بصمة Keccak-256 لنص التوقيع زي transfer(address,uint256)، وبعدها كل معامل بيتكتب في 32 بايت بالظبط، والعنوان (20 بايت) بيتحط في آخر 20 بايت من الكلمة والـ12 اللي قبلها أصفار.",
      "تخيّلها زي كود منتج في سوبر ماركت: أول كام رقم بيحددوا المنتج نفسه، وبعدهم أرقام الكمية والسعر بخانات ثابتة الطول. الكاشير مش بيعرف اسم المنتج، بيعرف يقرا الكود.",
      "في الشاشة البرنامج بيحسب المحدّد فعلًا من نص التوقيع بـKeccak، وبيبني البايتات: 4 بايت محدّد + 32 بايت للعنوان (مبطن بأصفار) + 32 بايت للمبلغ. العدّاد بيقول حجم البيانات 68 بايت، والرسم بيوري كل جزء بلونه. جرّب تغيّر المبلغ: الكلمة الأخيرة بتتغيّر، والمحدّد بيفضل زي ما هو، لأن المحدّد بيتحسب من نوع المعاملات مش من قيمها.",
      "الفايدة خارج الدرس إن ده بيفسّر أخطاء كتير بتحصل في الواقع: لو بعت استدعاء لنوع معاملات غلط، العقد بيرفض أو بينفّذ حاجة مختلفة تمامًا، لأن الـ4 بايت مش مطابقة. وكمان بيفسّر ليه كل بايت في الاستدعاء بيتحاسب في الغاز: 68 بايت = 68 بايت من مساحة البلوك."
    ],
    en: [
      "A smart contract does not understand the function names in your source code: it reads bytes. That is what ABI is for, an agreement on the shape of a call. The first four bytes are the selector, the first four bytes of Keccak-256 over the signature text such as transfer(address,uint256). Then each argument is written into exactly 32 bytes, with a 20-byte address placed in the last 20 bytes of the word and the twelve before it zero.",
      "Think of a product code at a supermarket. The first few digits identify the product itself, then come quantity and price in fixed-width fields. The cashier does not know the product's name, only how to read the code.",
      "On screen the program really computes the selector from the signature text with Keccak and builds the bytes: four selector bytes, 32 bytes for the padded address, 32 for the amount. The counter reports 68 bytes of data and the drawing shows each part in its own colour. Change the amount and the last word moves while the selector stays put, because the selector comes from the argument types and not from their values.",
      "Beyond the lesson this explains a class of real failures. Send a call with the wrong argument types and the contract either rejects it or does something entirely different, because the four bytes no longer match. It also explains why every byte of a call is charged in gas: 68 bytes means 68 bytes of block space."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر المبلغ وشوف آخر 32 بايت بتتغيّر، والمحدّد يفضل زي ما هو.',
    en: '<b>Try this:</b> change the amount and watch the last 32 bytes move while the selector stays.'
  },
  schematic: false,
  source: { label: 'Solidity ABI specification — function selector and argument encoding', url: 'https://docs.soliditylang.org/en/latest/abi-spec.html' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var amount = 1000;
    var to = '0x' + 'b'.repeat(40);
    var mSel = api.metric({ label: { ar: 'المحدّد', en: 'Selector' } });
    var mSize = api.metric({ label: { ar: 'حجم البيانات', en: 'Calldata size' }, unit: 'bytes' });

    api.ui.slider(api.panel, { label: { ar: 'المبلغ', en: 'Amount' }, min: 1, max: 1000000, step: 1, value: amount,
      format: function (v) { return api.fmt(v); }, oninput: function (v) { amount = v; render(); } });

    function render() {
      var sig = 'transfer(address,uint256)';
      var sel = B.keccak256hex(B.utf8(sig)).slice(0, 8);
      var addrWord = '0'.repeat(24) + to.slice(2).toLowerCase();
      var amountWord = BigInt(amount).toString(16).padStart(64, '0');
      var data = sel + addrWord + amountWord;
      mSel.set('0x' + sel);
      mSize.set(String(data.length / 2));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 24;
      ctx.textAlign = 'left';
      ctx.font = '500 10px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText('keccak256("' + sig + '")[0..4]', padX, 24);
      ctx.font = '700 12px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = '#f0b429';
      ctx.fillText('0x' + sel, padX, 44);
      var parts = [
        { t: addrWord, c: '#37d6c2', n: api.t('العنوان (مبطن)', 'address (padded)') },
        { t: amountWord, c: '#9a8cf8', n: api.t('المبلغ (uint256)', 'amount (uint256)') }
      ];
      parts.forEach(function (p, i) {
        var y = 80 + i * 60;
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(p.n, padX, y - 6);
        ctx.font = '600 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = p.c;
        ctx.fillText(p.t.slice(0, 32), padX, y + 12);
        ctx.fillText(p.t.slice(32), padX, y + 26);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('الاستدعاء كله = 4 + 32 + 32 = 68 بايت، وكل بايت بيتحاسب في الغاز.', 'The whole call = 4 + 32 + 32 = 68 bytes, and every byte is charged in gas.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> العقد مش بيفهم أسماء دوال: بيفهم 4 بايت وبيانات مبطنّة. ABI هو العقد الشكلي اللي بيحوّل النية لبايتات.',
      '<b>Takeaway:</b> A contract does not understand function names: it understands four bytes and padded data. ABI is the format contract that turns intent into bytes.'));

    render();
    st.onDraw(function () { render(); });
  }
});
