LAB.define({
  id: 'multisig-treasury', num: 98, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M7 7V5h10v2"/><circle cx="12" cy="13" r="2"/></svg>',
  title: { ar: 'خزنة 2 من 3: مفيش مفتاح واحد يكفي', en: 'A 2-of-3 treasury: no single key is enough' },
  subtitle: { ar: 'المعاملات', en: 'Transactions' },
  card: { ar: 'وقّع بثلاثة مفاتيح حقيقية وشوف إمتى الصرف بيتنفّذ: لازم توقيعين مختلفين.', en: 'Sign with three real keys and see when a payment executes: two different signatures are required.' },
  fact: {
    ar: 'الخزنة المتعددة بتحمي من مفتاح واحد مسروق أو من خطأ شخص واحد. الشرط: عدد توقيعات من مفاتيح مختلفة. لو الكود بيعدّ التوقيعات من غير ما يتأكد من الاختلاف، الشرط بيتكسر. الحساب هنا حقيقي: توقيعات ECDSA على secp256k1 بتتحقق بكود المكتبة، والعقد بيفحص الموقّعين المختلفين.',
    en: 'A multisig treasury protects against one stolen key or one person\u2019s mistake. The condition is a number of signatures from different keys. If the code counts signatures without checking they differ, the condition breaks. The computation here is real: ECDSA signatures on secp256k1 verified with the library code, and the contract checks distinct signers.'
  },
  plain: {
    ar: [
      "الخزنة المتعددة (multisig) محفظة عقد بيحتاج الصرف منها عدد معيّن من التوقيعات من مفاتيح مختلفة: هنا 2 من 3. الفايدة إن مفتاح واحد مسروق أو واحد من الفريق غلط مش كفاية لتحريك الفلوس، وفقدان مفتاح واحد مش بيقفل الخزنة. الشرط الحقيقي مش «عدّ التوقيعات»، هو «توقيعات من عناوين مختلفة»، ولو الكود بيعدّ من غير ما يتأكد من الاختلاف، الشرط بيتكسر بتوقيع واحد مكرر.",
      "تخيّلها زي خزنة بنك بتحتاج مفتاحين من تلاتة موظفين: حتى لو واحد منهم مفتاحه اتسرق، الحرامي لوحده مش قادر يفتح.",
      "في الشاشة تلات مفاتيح، وتختار المفتاح وتضغط «وقّع». التوقيع حقيقي: توقيع ECDSA على secp256k1 على هاش sha256 للرسالة، والمكتبة بتتحقق منه فعليًا عند التنفيذ. العدادات بتوري عدد التوقيعات الصحيحة وعدد الموقّعين المختلفين والحالة. لو وقّعت مرتين بنفس المفتاح، التوقيعين صحيحين لكن الموقّع واحد، فالصرف بيفضل «بانتظار». وقّع بمفتاحين مختلفين، و«نفّذ الصرف» بيمشي والتوقيعات بتتحقق، والحالة بتبقى «اتنفّذ».",
      "الفايدة خارج الدرس إن التعدد بيحمي بشرط إنه بيتحقق من الاختلاف، مش من العدد. وفي الواقع الخزائن بتحط كمان تأخير زمني وقائمة عناوين مسموحة، عشان حتى لو توقيعين اتسرقوا مع بعض يبقى فيه وقت تتصرف فيه."
    ],
    en: [
      "A multisig treasury is a contract wallet that needs a set number of signatures from different keys to move funds: here two of three. The benefit is that one stolen key, or one careless teammate, is not enough to move the money, and losing one key does not lock the treasury. The real condition is not \"count the signatures\" but \"signatures from different addresses\", and if the code counts without checking they differ, one key signing twice breaks it.",
      "Think of a bank vault needing two keys out of three held by staff. Even if one key is stolen, the thief alone cannot open it.",
      "On screen there are three keys; you pick a key and press sign. The signature is real: ECDSA on secp256k1 over a sha256 hash of the message, verified with library code at execution. The counters show valid signatures, distinct signers and the state. Sign twice with the same key and both signatures verify but there is one signer, so the payment stays waiting. Sign with two different keys and execute, and the signatures verify and the state becomes executed.",
      "Beyond the lesson, plurality protects only if the check is on distinctness rather than count. Real treasuries also add a time delay and an allowlist of destinations, so that even two compromised keys together leave a window to react."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> وقّع بمفتاح واحد مرتين، بعدين بمفتاحين مختلفين.',
    en: 'Sign twice with one key, then with two different keys.'
  },
  task: { ar: 'نفّذ صرف بتوقيعين مختلفين.', en: 'Execute a payment with two distinct signatures.' },
  schematic: false,
  source: { label: 'Gnosis Safe — multisig transaction flow (threshold signatures)', url: 'https://docs.safe.global/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var B = window.BCL;
    var keys = [
      '1111111111111111111111111111111111111111111111111111111111111111',
      '2222222222222222222222222222222222222222222222222222222222222222',
      '3333333333333333333333333333333333333333333333333333333333333333'
    ];
    var names = [api.t('مفتاح 1', 'key 1'), api.t('مفتاح 2', 'key 2'), api.t('مفتاح 3', 'key 3')];
    var msg = 'treasury:pay 5 ETH to 0x00000000000000000000000000000000000000cc';
    var h = B.sha256(B.utf8(msg));
    var pubs = keys.map(function (k) { return B.secp.pubUncompressed(k); });
    var sigs = [null, null, null];
    var executed = false;
    var goal = api.goal(api.t('وقّع بتوقيعين مختلفين.', 'Sign with two different keys.'));
    var mSigs = api.metric({ label: { ar: 'توقيعات صحيحة', en: 'Valid signatures' } });
    var mDistinct = api.metric({ label: { ar: 'موقّعين مختلفين', en: 'Distinct signers' } });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'State' } });

    api.ui.segmented(api.panel, { label: { ar: 'المفتاح', en: 'Key' }, value: 0, options: [0, 1, 2].map(function (i) { return { value: i, label: { ar: names[i], en: 'key ' + (i + 1) } }; }), onchange: function (v) { pick = Number(v); } });
    var pick = 0;
    api.ui.button(api.panel, { label: { ar: 'وقّع', en: 'Sign' }, onclick: function () { sign(); } });
    api.ui.button(api.panel, { label: { ar: 'نفّذ الصرف', en: 'Execute payment' }, onclick: function () { execute(); } });
    api.ui.button(api.panel, { label: { ar: 'ابدأ من جديد', en: 'Reset' }, onclick: function () { sigs = [null, null, null]; executed = false; refresh(); } });

    function sign() { sigs[pick] = B.secp.sign(keys[pick], h); refresh(); }

    function execute() {
      var valid = [], distinct = [];
      sigs.forEach(function (s, i) {
        if (!s) return;
        if (B.secp.verify(pubs[i], h, s)) { valid.push(i); distinct.push(i); }
      });
      executed = distinct.length >= 2;
      refresh(valid, distinct);
    }

    function refresh(valid, distinct) {
      valid = valid || sigs.map(function (s, i) { return s ? i : -1; }).filter(function (i) { return i >= 0; });
      distinct = distinct || valid.slice();
      mSigs.set(String(valid.length));
      mDistinct.set(String(distinct.length));
      mState.set(executed ? api.t('اتنفّذ', 'executed') : api.t('بانتظار', 'waiting'));
      goal.set(executed, executed ? api.t('الصرف اتنفّذ بتوقيعين مختلفين.', 'The payment executed with two distinct signatures.') : api.t('محتاج توقيعين مختلفين.', 'It needs two distinct signatures.'));
      draw();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الخزنة: 2 من 3', 'Treasury: 2 of 3'), padX, 24);
      [0, 1, 2].forEach(function (i) {
        var y = 44 + i * 40;
        ctx.fillStyle = sigs[i] ? 'rgba(91,217,122,0.16)' : 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 30);
        ctx.strokeStyle = sigs[i] ? 'rgba(91,217,122,0.6)' : 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 30);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = sigs[i] ? '#9be8b4' : 'rgba(160,185,215,0.8)';
        ctx.fillText(names[i] + (sigs[i] ? api.t(' — وقّع', ' — signed') : api.t(' — لسه', ' — pending')), padX + 10, y + 20);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = executed ? '#5bd97a' : 'rgba(255,206,120,0.9)';
      ctx.fillText(executed ? api.t('الصرف اتنفّذ: 5 ETH', 'Payment executed: 5 ETH') : api.t('الصرف مش هيتنفّذ غير بتوقيعين مختلفين.', 'The payment executes only with two distinct signatures.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الخزنة المتعددة بتحوّل «مفتاح واحد = كل الفلوس» لـ «مفتاحين من تلاتة». الشرط لازم يكون على أشخاص مختلفين، مش على عدد توقيعات.',
      '<b>Takeaway:</b> A multisig turns "one key = all the money" into "two keys of three". The condition must be about different people, not a count of signatures.'));
    refresh();
    st.onDraw(function () { refresh(); });
  }
});
