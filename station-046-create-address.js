LAB.define({
  id: 'create-address', num: 46, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="4" width="10" height="10" rx="2"/><rect x="10" y="10" width="10" height="10" rx="2"/></svg>',
  title: { ar: 'عنوان العقد: محسوب قبل النشر', en: 'A contract address: known before deployment' },
  subtitle: { ar: 'العقود', en: 'Contracts' },
  card: { ar: 'غيّر الـnonce وشوف عنوان العقد الجديد بيتحسب من المرسل والـnonce.', en: 'Change the nonce and watch the new contract address come from sender and nonce.' },
  fact: {
    ar: 'عنوان عقد جديد = آخر 20 بايت من Keccak-256(RLP([عنوان المرسل, nonce])). مفيش عشوائية: لو تعرف المرسل والـnonce تعرف العنوان قبل النشر. ده مفيد (تقدر تحوّل لعقد قبل ما تنشره) وخطير (العنوان مش سر). الحساب هنا حقيقي: RLP حقيقي وKeccak حقيقي.',
    en: 'A new contract address is the last 20 bytes of Keccak-256(RLP([sender, nonce])). There is no randomness: knowing sender and nonce gives the address before deployment. That is useful (you can fund a contract before deploying) and dangerous (the address is not secret). The computation here is real RLP and real Keccak.'
  },
  plain: {
    ar: [
      "عنوان العقد الجديد مش عشوائي ومش اختياري: بيتحسب من عنوان اللي نشره ومن رقم الـnonce بتاعه. الخطوات: تاخد عنوان الناشر والـnonce، تحوّلهم لصيغة RLP (طريقة ترميز مضغوطة للأرقام والقوائم)، تحسب Keccak-256 على الناتج، وتاخد آخر 20 بايت. النتيجة إنك تعرف عنوان العقد قبل ما تنشره، طالما تعرف الـnonce اللي هيتنشر بيه.",
      "تخيّلها زي رقم كرسي في قاعة محسوبة من الصف والعمود: تعرف الكرسي قبل ما تدخل القاعة، لأن القاعدة ثابتة ومفيش عشوائية. وده مفيد لو عايز تحجز الكرسي، ووحش لو حد تاني عارف الرقم وعايز يقعد مكانك.",
      "في الشاشة منزلق للـnonce من 0 لـ40، وخانة لعنوان الناشر (بشرط يكون عنوان صحيح 42 حرف). البرنامج بيبني RLP حقيقي ويحسب Keccak حقيقي، والعدّاد بيوري العنوان. جرّب تغيّر الـnonce: العنوان بيتغيّر تمامًا، مش شبه القديم في حاجة. ولو رجعت لنفس الـnonce، بيرجع نفس العنوان بالظبط، وده اللي بيخليه أداة عملية: تقدر تحوّل فلوس لعقد قبل ما تنشره.",
      "الفايدة خارج الدرس إن الحتمية دي سلاح ذو حدين. ناس بتحسب عناوين عقود قبل نشرها وتحجزها، وناس تانية بتستغلها: بتشوف معاملة نشر في الميمبول، بتحسب العنوان، وبتبعت له معاملة قبل ما العقد يتنشر. عشان كده النشر الآمن بيتحقق من الحالة بعد النشر."
    ],
    en: [
      "A new contract's address is neither random nor chosen: it is computed from the address that deploys it and that address's nonce. The steps: take the deployer's address and the nonce, encode them in RLP, a compact encoding for numbers and lists, hash the result with Keccak-256, and keep the last 20 bytes. The consequence is that you know a contract's address before it exists, provided you know the nonce it will be deployed with.",
      "Think of a seat number computed from a row and a column. You know the seat before entering the hall because the rule is fixed and nothing is random. That is handy if you want to reserve the seat, and dangerous if someone else knows the number and wants your seat.",
      "On screen a slider sets the nonce from 0 to 40 and a field takes the deployer address, provided it is a valid 42-character address. The program builds real RLP and computes real Keccak, and the counter shows the address. Change the nonce and the address changes completely, sharing nothing with the previous one. Return to the same nonce and exactly the same address comes back, which makes it a practical tool: you can fund a contract before deploying it.",
      "Beyond the lesson that determinism cuts both ways. People compute and reserve contract addresses ahead of time, and others exploit it: watch a deployment in the mempool, compute the address, and send to it before the contract exists. That is why safe deployment checks the state after deployment."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الـnonce: العنوان بيتغيّر تمامًا. نفس المرسل + نفس الـnonce = نفس العنوان دايمًا.',
    en: '<b>Try this:</b> change the nonce: the address changes completely. Same sender and nonce always give the same address.'
  },
  schematic: false,
  source: { label: 'Ethereum Yellow Paper — CREATE and contract address derivation', url: 'https://ethereum.github.io/yellowpaper/paper.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.38 });
    var B = window.BCL;
    var sender = '0x6ac7ea33f8831ea9dcc53393aaa88b25a785dbf0';
    var nonce = 0;
    var mAddr = api.metric({ label: { ar: 'عنوان العقد', en: 'Contract address' } });
    var mNonce = api.metric({ label: { ar: 'nonce', en: 'nonce' } });

    api.ui.slider(api.panel, { label: { ar: 'nonce المرسل', en: 'Sender nonce' }, min: 0, max: 40, step: 1, value: 0,
      format: function (v) { return String(v); }, oninput: function (v) { nonce = v; render(); } });
    api.ui.text(api.panel, { label: { ar: 'عنوان المرسل', en: 'Sender address' }, value: sender, maxLength: 42,
      oninput: function (v) { if (/^0x[0-9a-fA-F]{40}$/.test(v)) { sender = v; render(); } } });

    function render() {
      var addr = B.EVM.createAddress(sender, nonce);
      mAddr.set(addr.slice(0, 10) + '…');
      mNonce.set(String(nonce));
      var rlp = B.rlp([B.hexToBytes(sender.slice(2)), nonce === 0 ? new Uint8Array(0) : B.hexToBytes(nonce.toString(16))]);

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 26;
      ctx.textAlign = 'left';
      var rows = [
        [api.t('المرسل', 'sender'), sender, '#37d6c2'],
        [api.t('nonce', 'nonce'), String(nonce), '#9a8cf8'],
        [api.t('RLP([sender, nonce])', 'RLP([sender, nonce])'), '0x' + B.bytesToHex(rlp).slice(0, 40) + '…', '#4aa8e0'],
        [api.t('Keccak-256 (آخر 20 بايت)', 'Keccak-256 (last 20 bytes)'), addr, '#f0b429']
      ];
      rows.forEach(function (r, i) {
        var y = 34 + i * 40;
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(r[0], padX, y);
        ctx.font = '600 10.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = r[2];
        ctx.fillText(r[1], padX, y + 17);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('عشان كده تقدر تعرف عنوان عقد قبل نشره — وتقدر تحوّل له فلوس مقدّمًا.', 'That is why an address is known before deployment, and why you can fund it in advance.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> عنوان العقد دالة في (المرسل، nonce) — حتمي بالكامل. لا عشوائية ولا سرية، وده اللي بيسمح بهجمات «العنوان المتوقع».',
      '<b>Takeaway:</b> A contract address is a function of (sender, nonce), fully deterministic. No randomness, no secrecy, which is what enables "predicted address" attacks.'));

    render();
    st.onDraw(function () { render(); });
  }
});
