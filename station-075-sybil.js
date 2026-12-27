LAB.define({
  id: 'sybil', num: 75, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="6" cy="8" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="12" cy="17" r="2.5"/><path d="M8 9l3 6M16 9l-3 6"/></svg>',
  title: { ar: 'مقاومة سايبيل: ثمن الهوية', en: 'Sybil resistance: the price of an identity' },
  subtitle: { ar: 'الإجماع', en: 'Consensus' },
  card: { ar: 'الأسماء مجانية على الإنترنت. كل بروتوكول بيدفع ثمنها بطريقة مختلفة: كهرباء، أو رأس مال محبوس، أو سمعة.', en: 'Names are free on the internet. Every protocol prices them differently: electricity, locked capital, or reputation.' },
  fact: {
    ar: 'هجوم سايبيل: شخص واحد يعمل ألف هوية. الحل مش منع الهويات، الحل إن كل هوية تكلّف حاجة نادرة. إثبات الشغل بيكلّف أجهزة وكهرباء، إثبات الحصة بيكلّف رأس مال محبوس ممكن يتغرّم، وإثبات الهوية بيكلّف سمعة أو تحقّق خارجي. الأرقام هنا مش أسعار سوق: أنت اللي بتدخلها في المنزلقات، والحساب بيحسب التكلفة من مدخلاتك.',
    en: 'A Sybil attack is one person running a thousand identities. The answer is not banning identities, it is making each one cost something scarce. Proof of work costs hardware and electricity, proof of stake costs locked capital that can be slashed, proof of identity costs reputation or outside verification. The numbers here are not market prices: you enter them on the sliders and the cost is computed from your inputs.'
  },
  plain: {
    ar: [
      "هجوم سايبيل معناه شخص واحد يعمل ألف هوية ويصوّت بيها أو ينشر بيها بيانات مزيفة. المشكلة إن الهوية على الإنترنت مجانية: أي حد يقدر يعمل مليون عنوان. الحل مش منع الهويات، الحل إن كل هوية تكلّف حاجة نادرة، وكل بروتوكول بيدفع الثمن بطريقة مختلفة.",
      "تخيّلها زي اجتماع: لو الأسماء مجانية، واحد بيجيب ألف كرسي فاضي ويحسبهم أعضاء ويصوّت بيهم. الحل إن كل كرسي يبقى ليه ثمن أو إثبات إن وراه شخص حقيقي.",
      "في الشاشة تلات نماذج: إثبات الشغل، إثبات الحصة، وإثبات الهوية. الأرقام كلها من منزلقاتك، مش أسعار سوق. إثبات الشغل: 1000 جهاز (لأن السيطرة على النصف محتاجة قوة هاش كبيرة) × سعر الجهاز + كهرباء سنة كاملة (3 كيلوواط × 24 ساعة × 365 يوم × 5 سنت). إثبات الحصة: 51% من المعروض × سعر العملة، وده رقم بيتحرك مع سعر العملة. إثبات الهوية: مش فلوس، هو تحقّق وسمعة، فمكتوب «مش بالسعر» بدل رقم — وده اعتراف صريح إن النموذج ده مش بيتقاس بالفلوس.",
      "الفايدة خارج الدرس إن أي نقاش عن «البروتوكول الفلاني مقاوم لسايبيل» لازم يتضمن السؤال: إيه اللي بيكلّف؟ لو الإجابة «مفيش»، يبقى مفيش مقاومة. وكل نموذج بيكلّف حاجة مختلفة: طاقة، أو رأس مال، أو هوية قانونية."
    ],
    en: [
      "A Sybil attack means one person running a thousand identities and voting or publishing with them. The problem is that identity on the internet is free: anyone can create a million addresses. The answer is not banning identities, it is making each one cost something scarce, and every protocol pays that cost differently.",
      "Think of a meeting. If names are free, one person brings a thousand empty chairs, counts them as members and votes with them. The fix is that every chair carries a price or proof that a real person stands behind it.",
      "On screen there are three models: proof of work, proof of stake, and proof of identity. Every number comes from your sliders rather than market prices. Proof of work: a thousand rigs, because controlling half the network needs that much hash, times the hardware price, plus a full year of power at three kilowatts, twenty-four hours a day, five cents a kilowatt-hour. Proof of stake: fifty-one percent of supply times the coin price, a figure that moves with the market. Proof of identity: not money at all, it is verification and reputation, so the bar reads not priced, an honest admission that this model is not measured in cash.",
      "Beyond the lesson, any claim that a protocol is Sybil-resistant must be followed by the question: what does an identity cost? If the answer is nothing, there is no resistance. And each model charges something different: energy, capital, or legal identity."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر سعر العملة وشوف تكلفة 51% في كل نموذج بتتغيّر إزاي.',
    en: 'Change the coin price and watch the cost of 51% move in each model.'
  },
  task: { ar: 'قارن تكلفة السيطرة في النماذج التلاتة بأرقامك.', en: 'Compare the cost of control in the three models with your own numbers.' },
  schematic: false,
  source: { label: 'Ethereum.org — proof of stake vs proof of work (Sybil resistance)', url: 'https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var price = 2000, supply = 120000000, hashCost = 4000, watts = 3000, kwh = 0.05;
    var mPow = api.metric({ label: { ar: 'إثبات الشغل', en: 'Proof of work' }, unit: '$' });
    var mPos = api.metric({ label: { ar: 'إثبات الحصة', en: 'Proof of stake' }, unit: '$' });
    var mId = api.metric({ label: { ar: 'إثبات الهوية', en: 'Proof of identity' } });

    api.ui.slider(api.panel, { label: { ar: 'سعر العملة', en: 'Coin price' }, min: 10, max: 5000, step: 10, value: 2000, format: function (v) { return '$' + v.toLocaleString('en-US'); }, oninput: function (v) { price = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'المعروض', en: 'Supply' }, min: 1000000, max: 200000000, step: 1000000, value: 120000000, format: function (v) { return (v / 1e6).toFixed(0) + 'M'; }, oninput: function (v) { supply = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'سعر الجهاز', en: 'Hardware cost' }, min: 500, max: 20000, step: 500, value: 4000, format: function (v) { return '$' + v.toLocaleString('en-US'); }, oninput: function (v) { hashCost = v; calc(); } });

    function calc() {
      // إثبات الشغل: لو محتاج 51% من الهاش، وكل وحدة هاش بتتكلف جهاز + كهرباء سنة
      var minersNeeded = 1000; // عدد الأجهزة الافتراضي لـ51% — مدخل واضح
      var powCost = minersNeeded * hashCost + minersNeeded * (watts / 1000) * 24 * 365 * kwh;
      // إثبات الحصة: 51% من المعروض بسعر السوق
      var posCost = supply * 0.51 * price;
      mPow.set('$' + Math.round(powCost).toLocaleString('en-US'));
      mPos.set('$' + Math.round(posCost).toLocaleString('en-US'));
      mId.set(api.t('مش فلوس: تحقّق وسمعة', 'not money: verification'));
      draw(powCost, posCost);
    }

    function draw(powCost, posCost) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, baseY = h - 60, maxH = h - 150;
      var maxV = Math.max(powCost, posCost);
      var rows = [
        [api.t('إثبات الشغل', 'proof of work'), powCost, 'rgba(120,190,255,0.85)'],
        [api.t('إثبات الحصة', 'proof of stake'), posCost, 'rgba(255,206,120,0.85)'],
        [api.t('إثبات الهوية', 'proof of identity'), 0, 'rgba(190,150,255,0.6)']
      ];
      ctx.textAlign = 'left';
      rows.forEach(function (r, i) {
        var x = padX + 30 + i * 200;
        var bh = r[1] > 0 ? Math.max(4, r[1] / maxV * maxH) : 40;
        ctx.fillStyle = r[2];
        ctx.fillRect(x, baseY - bh, 110, bh);
        ctx.font = '600 10px ui-monospace,monospace';
        ctx.fillStyle = '#cfe0f5';
        ctx.fillText(r[1] > 0 ? '$' + Math.round(r[1]).toLocaleString('en-US') : api.t('مش بالسعر', 'not priced'), x, baseY - bh - 8);
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(r[0], x, baseY + 16);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('إثبات الشغل: 1000 جهاز + كهرباء سنة. إثبات الحصة: 51% من المعروض.', 'Proof of work: 1,000 rigs plus a year of power. Proof of stake: 51% of supply.'), padX, h - 16);
      ctx.fillStyle = 'rgba(140,165,195,0.7)';
      ctx.fillText(api.t('الأرقام من منزلقاتك، مش أسعار سوق.', 'Numbers come from your sliders, not market prices.'), padX, 24);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> مقاومة سايبيل مش خصلة سحرية: هي تكلفة. البروتوكول اللي هويته مجانية بيتحكم فيه اللي عنده أسماء أكتر.',
      '<b>Takeaway:</b> Sybil resistance is not a magic property: it is a cost. A protocol where identity is free is controlled by whoever has more names.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
