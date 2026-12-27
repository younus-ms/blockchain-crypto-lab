LAB.define({
  id: 'deploy', num: 99, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3v10M8 9l4 4 4-4"/><path d="M4 17h16v4H4z"/></svg>',
  title: { ar: 'النشر: من البايت كود للعنوان', en: 'Deployment: from bytecode to an address' },
  subtitle: { ar: 'EVMs', en: 'EVM' },
  card: { ar: 'احسب كلفة نشر عقد، والعنوان اللي هيطلع من المرسل والـ nonce، قبل ما تنشر.', en: 'Compute a contract\u2019s deployment cost and the address it will get from sender and nonce, before deploying.' },
  fact: {
    ar: 'نشر عقد بيتكلف 32,000 غاز أساسي + 200 غاز لكل بايت من البايت كود (غاز كود العقد). والعنوان مش عشوائي: هو keccak256 من عنوان المرسل والـ nonce (RLP). الحساب هنا حقيقي: التكلفة محسوبة بقواعد الغاز، والعنوان محسوب بدالة createAddress من مكتبة EVM اللي في الصفحة.',
    en: 'Deploying a contract costs 32,000 gas plus 200 gas per byte of deployed bytecode. The address is not random: it is keccak256 of the sender address and the nonce (RLP encoded). The computation here is real: the cost follows the gas rules, and the address comes from the createAddress function in the page\u2019s EVM library.'
  },
  plain: {
    ar: [
      "نشر عقد هو معاملة من نوع خاص: ملهاش «إلى»، فيها بايت كود، وناتجها عقد على عنوان جديد. تكلفته محسوبة بقواعد الغاز: 32,000 غاز أساسي لمعاملة الإنشاء، زائد 200 غاز لكل بايت من البايت كود المنشور. والعنوان مش عشوائي: بيتحسب من عنوان المرسل والـ nonce بتاعه، فتقدر تعرفه قبل ما تنشر.",
      "تخيّلها زي ما تحجز رقم شقة في عمارة قبل ما تبنيها: الرقم مش بيختاره المالك، هو ناتج من رقم العمارة وعدد الشقق اللي اتبنت قبلك، فتقدر تحسبه قبل ما تحط الطوب.",
      "في الشاشة سلايدر لحجم البايت كود وسلايدر للـ nonce. الحساب بيمشي على القواعد: الكلفة = 32,000 + 200 × الحجم، والرسوم = الكلفة × 20 gwei. العنوان بيتحسب بدالة createAddress من مكتبة EVM اللي في الصفحة (keccak256 لترميز RLP للمرسل والـ nonce)، والرسم بيعرض خط النشر خطوة بخطوة والعنوان الكامل. على الحجم الافتراضي 2,400 بايت: الكلفة 512,000 غاز، والرسوم حوالي 0.01024 إيثيريوم بسعر 20 gwei. حرّك الـ nonce خطوة واحدة وشوف العنوان بيتغيّر بالكامل.",
      "الفايدة خارج الدرس إن أي عقد على الشبكة عنوانه متوقع ومعروف قبل وجوده، وده مفيد جدًا: تقدر تحسب عنوان عقد هتنشره وتحوّل له فلوس أو تعمل موافقة عليه من غير ما تنتظر النشر، ونفس الخاصية بتخلي المحتالين يبعتوا لك عنوان «عقد هيتبني» — فتحقق من الكود المنشور مش من العنوان."
    ],
    en: [
      "Deploying a contract is a special kind of transaction: it has no recipient, it carries bytecode, and its result is a contract at a new address. Its cost follows the gas rules: 32,000 gas for the creation transaction itself, plus 200 gas for every byte of deployed bytecode. And the address is not random: it is computed from the sender's address and nonce, so you can know it before deploying.",
      "Think of reserving an apartment number in a building before it is built: the owner does not choose the number, it follows from the building's address and how many units came before yours, so you can work it out before laying a brick.",
      "On screen there is a slider for bytecode size and one for the nonce. The arithmetic follows the rules: cost is 32,000 plus 200 times the size, and the fee is cost times 20 gwei. The address is computed with the createAddress function from the page's EVM library, a keccak256 over the RLP encoding of sender and nonce, and the drawing shows the deployment pipeline step by step with the full address. At the default 2,400 bytes: 512,000 gas, and a fee of about 0.01024 ether at 20 gwei. Move the nonce by one and the address changes completely.",
      "Beyond the lesson, every contract on the network has an address that is predictable before it exists, which is genuinely useful: you can compute the address of a contract you are about to deploy and fund it or approve it without waiting. The same property lets scammers send you an address for a contract \"about to be deployed\", so verify the deployed code rather than the address."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر حجم البايت كود وشوف الكلفة، وغيّر الـ nonce وشوف العنوان بيتغيّر.',
    en: 'Change bytecode size and watch the cost, change the nonce and watch the address change.'
  },
  task: { ar: 'احسب العنوان والكلفة قبل النشر.', en: 'Compute the address and cost before deploying.' },
  schematic: false,
  source: { label: 'Ethereum Yellow Paper — contract creation and gas costs', url: 'https://ethereum.github.io/yellowpaper/paper.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var size = 2400, nonce = 0;
    var sender = '0x' + '0'.repeat(38) + 'aa';
    var mCost = api.metric({ label: { ar: 'كلفة النشر', en: 'Deploy cost' }, unit: 'gas' });
    var mAddr = api.metric({ label: { ar: 'العنوان', en: 'Address' } });
    var mFee = api.metric({ label: { ar: 'الرسوم (20 gwei)', en: 'Fee (20 gwei)' }, unit: 'ETH' });

    api.ui.slider(api.panel, { label: { ar: 'حجم البايت كود (بايت)', en: 'Bytecode size (bytes)' }, min: 100, max: 24576, step: 100, value: 2400, format: function (v) { return v.toLocaleString('en-US'); }, oninput: function (v) { size = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'الـ nonce', en: 'Nonce' }, min: 0, max: 50, step: 1, value: 0, oninput: function (v) { nonce = v; calc(); } });

    function calc() {
      var cost = 32000 + 200 * size;
      var addr = B.EVM.createAddress(B.EVM.addrToBig(sender), nonce);
      var hexAddr = '0x' + addr.toString(16).padStart(40, '0');
      var fee = cost * 20e-9;
      mCost.set(cost.toLocaleString('en-US'));
      mAddr.set(hexAddr.slice(0, 10) + '…' + hexAddr.slice(-6));
      mFee.set(fee.toFixed(5));
      draw(cost, hexAddr);
    }

    function draw(cost, hexAddr) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('خط النشر', 'Deploy pipeline'), padX, 24);
      var steps = [
        [api.t('1) تجميع: ' + size.toLocaleString('en-US') + ' بايت', '1) compile: ' + size.toLocaleString('en-US') + ' bytes'), true],
        [api.t('2) حساب العنوان من المرسل + nonce ' + nonce, '2) address from sender + nonce ' + nonce), true],
        [api.t('3) معاملة إنشاء: 32,000 + 200 × ' + size.toLocaleString('en-US'), '3) create tx: 32,000 + 200 × ' + size.toLocaleString('en-US')), true],
        [api.t('4) التنفيذ: الكونستركتور', '4) execution: the constructor'), true],
        [api.t('5) الكود على الشبكة', '5) code on chain'), true]
      ];
      steps.forEach(function (s, i) {
        var y = 44 + i * 32;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 26);
        ctx.strokeStyle = 'rgba(91,217,122,0.45)';
        ctx.strokeRect(padX, y, w - padX * 2, 26);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(200,220,240,0.95)';
        ctx.fillText(s[0], padX + 10, y + 17);
      });
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.font = '600 11px ui-monospace,monospace';
      ctx.fillStyle = '#ffce78';
      ctx.fillText('address = ' + hexAddr, padX, 44 + 5 * 32 + 26);
      ctx.restore();
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('العنوان متوقع قبل النشر: بيطلع من نفس المدخلات، فتقدر تحسبه وتتحقق منه بعدين.', 'The address is predictable before deployment: same inputs, so you can compute it and verify later.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> النشر معاملة زي أي معاملة: ليها كلفة محسوبة وعنوان متوقع. تعرف الاتنين قبل ما تدفع.',
      '<b>Takeaway:</b> Deployment is a transaction like any other: a computed cost and a predictable address. Know both before you pay.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
