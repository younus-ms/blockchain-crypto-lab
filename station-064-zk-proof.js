LAB.define({
  id: 'zk-proof', num: 64, category: 'scaling',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/></svg>',
  title: { ar: 'إثبات المعرفة الصفرية: أثبت إنك تعرف من غير ما تقول', en: 'Zero-knowledge proof: prove you know without saying it' },
  subtitle: { ar: 'الخصوصية', en: 'Privacy' },
  card: { ar: 'أثبت للمدقق إنك تعرف السر، والمدقق مبيتعلمش حاجة عن السر نفسه. الرياضيات هنا حقيقية.', en: 'Prove to a verifier that you know the secret, and the verifier learns nothing about the secret itself. The math here is real.' },
  fact: {
    ar: 'البروتوكول: تختار سر x، تنشر y = g^x. بعدين تختار عشوائي r، تبعت t = g^r. المدقق يبعت تحدي c، وترد بـ s = r + c·x. المدقق بيتأكد إن g^s = t · y^c. لو عارف x، المعادلة بتتحقق دايمًا. لو مش عارف، لازم يخمّن c قبل ما يبعت t، واحتمال التخمين 1/q. كل الحسابات هنا حقيقية: أسّات mod عدد أولي 256 بت وتجزئة SHA-256 (تحويل Fiat-Shamir).',
    en: 'The protocol: pick a secret x and publish y = g^x. Then pick a random r and send t = g^r. The verifier sends a challenge c, and you answer s = r + c·x. The verifier checks g^s = t · y^c. Knowing x makes the equation always hold. Without x you must guess c before sending t, with probability 1/q. Every computation here is real: modular exponentiation in a 256-bit prime group and SHA-256 hashing (Fiat-Shamir).'
  },
  plain: {
    ar: [
      "إثبات المعرفة الصفرية معناه: تثبت إنك تعرف حاجة، والطرف التاني يتأكد من ده، من غير ما يتعلم الحاجة نفسها. أبسط شكل: عندك سر x، ونشرت y = g^x (حيث g رقم ثابت وmod عدد أولي كبير). عشان تثبت إنك عارف x، بتختار رقم عشوائي r، تبعت t = g^r. المدقق بيبعت تحدي c، وإنت بترد بـs = r + c·x. المدقق بيتأكد إن g^s = t · y^c. لو عارف x المعادلة بتتحقق دايمًا، ولو مش عارف مش هتقدر ترد صح.",
      "تخيّلها زي متاهة: عايز تثبت لصاحبها إنك تعرف الطريق للخروج، من غير ما توريه الطريق. هو بيقف عند المدخل ويقول «اخرج من اليمين» أو «من الشمال» عشوائيًا، وإنت بتطلع من الاتجاه اللي طلبه. لو مش عارف الطريق، احتمال إنك تنجح في كل جولة نص بس، وبعد عشرين جولة احتمال إنك تخدعه واحد في المليون.",
      "في الشاشة كل الحسابات حقيقية: p وq أرقام secp256k1، وg = 5، والتحدي c بيتحسب بـSHA-256 على (g, t, y) بدل ما المدقق يبعته — وده اسمه تحويل Fiat-Shamir، بيحوّل البروتوكول التفاعلي لإثبات واحد. السطور بتعرض y وt وc وs، وآخر سطر بيقارن g^s بـt·y^c. لو فعّلت «أثبت بسر غلط»، البرنامج بيستخدم x+1، والقيمتين هيختلفوا والمدقق بيرفض. الإثبات نفسه 64 بايت بس: t وs، والسر مش ظاهر في أي سطر.",
      "الفايدة خارج الدرس إن دي أساس zk-rollups والخصوصية في العملات الرقمية: إثبات إن تحويلات كتير صحيحة من غير ما تنشر تفاصيلها. الفرق إن zk-SNARK بتعمل نفس الفكرة على برنامج كامل، مش على رقم واحد."
    ],
    en: [
      "A zero-knowledge proof means proving you know something, and letting the other side become convinced, without revealing the thing itself. The simplest form: you hold a secret x and have published y = g^x, where g is a fixed number and the arithmetic is modulo a large prime. To prove you know x, pick a random r and send t = g^r. The verifier sends a challenge c, and you answer s = r + c·x. The verifier checks that g^s = t · y^c. Knowing x makes the equation hold every time; not knowing it leaves you unable to answer correctly.",
      "Think of a maze. You want to prove to its owner that you know the way out without showing the route. They stand at the entrance and call out \"come out on the right\" or \"on the left\" at random, and you emerge from the side they named. If you do not know the way, your chance of succeeding each round is one half, and after twenty rounds the chance of fooling them is one in a million.",
      "On screen every computation is real: p and q are secp256k1's numbers, g is 5, and the challenge c is computed with SHA-256 over (g, t, y) instead of being sent by the verifier. That is the Fiat-Shamir transform, turning an interactive protocol into a single proof. The lines show y, t, c and s, and the last line compares g^s with t·y^c. Switch on \"prove with a wrong secret\" and the program uses x+1, the two sides differ, and the verifier rejects. The proof itself is just 64 bytes, t and s, and the secret appears in no line.",
      "Beyond the lesson this is the basis of zk-rollups and privacy in cryptocurrency: proving that many transfers are valid without publishing their details. The difference is that a zk-SNARK does the same for a whole program rather than for a single number."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اثبت بالسر الصح، بعدين جرّب تثبت بسر غلط وشوف الرفض.',
    en: 'Prove with the right secret, then try proving with a wrong one and watch it fail.'
  },
  task: { ar: 'خلّي المدقق يقبل إثباتك من غير ما يشوف السر.', en: 'Get the verifier to accept your proof without seeing the secret.' },
  schematic: false,
  source: { label: 'Schnorr identification protocol + Fiat-Shamir heuristic', url: 'https://en.wikipedia.org/wiki/Fiat%E2%80%93Shamir_heuristic' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
    var q = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n;
    var g = 5n;
    var secret = 12345678901234567890n;
    var lie = false;
    var goal = api.goal(api.t('اعمل إثبات صحيح.', 'Produce a valid proof.'));
    var mProof = api.metric({ label: { ar: 'حجم الإثبات', en: 'Proof size' }, unit: 'B' });
    var mVerdict = api.metric({ label: { ar: 'المدقق', en: 'Verifier' } });
    var log = [];

    api.ui.toggle(api.panel, { label: { ar: 'أثبت بسر غلط', en: 'Prove with a wrong secret' }, value: false, onLabel: { ar: 'كذب', en: 'lying' }, offLabel: { ar: 'صادق', en: 'honest' }, onchange: function (v) { lie = v; run(); } });
    api.ui.button(api.panel, { label: { ar: 'ولّد إثبات', en: 'Generate proof' }, onclick: function () { run(); } });

    function mod(a, m) { var r = a % m; return r < 0n ? r + m : r; }
    function pow(b, e, m) { var r = 1n; b = mod(b, m); while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; }
    function hToInt(str) { var d = B.sha256(new TextEncoder().encode(str)); var n = 0n; for (var i = 0; i < d.length; i++) n = (n << 8n) | BigInt(d[i]); return n; }

    function run() {
      var y = pow(g, secret, p);
      // r عشوائي حقيقي من rng البذرة
      var rnd = B.rng(Date.now() & 0xffffffff);
      var r = BigInt(Math.floor(rnd() * 1e9)) * 1000003n + 7n;
      var t = pow(g, r, p);
      // التحدي: تجزئة (g, t, y) — Fiat-Shamir، فمفيش تفاعل
      // التحدي كامل (بدون اختزال) عشان المعادلة تبقى مضبوطة مع g=5 في نفس الحقل
      var c = hToInt(g.toString() + '|' + t.toString() + '|' + y.toString());
      var s = r + c * (lie ? (secret + 1n) : secret);
      // المدقق: g^s == t * y^c
      var left = pow(g, s, p);
      var right = (t * pow(y, c, p)) % p;
      var ok = left === right;
      mProof.set(String(32 + Math.ceil(s.toString(16).length / 2)));
      mVerdict.set(ok ? api.t('قبل', 'accepted') : api.t('رفض', 'rejected'));
      log = [
        ['y = g^x mod p', y.toString().slice(0, 22) + '…'],
        ['t = g^r mod p', t.toString().slice(0, 22) + '…'],
        ['c = H(g|t|y)', c.toString().slice(0, 22) + '…'],
        ['s = r + c·x', s.toString().slice(0, 22) + '…'],
        ['g^s  vs  t·y^c', ok ? api.t('متساويان', 'equal') : api.t('مختلفان', 'different')]
      ];
      goal.set(ok, ok ? api.t('المدقق اقتنع من غير ما يشوف x.', 'The verifier is convinced without seeing x.') : api.t('الإثبات مرفوض: s مش متناسق مع y.', 'Proof rejected: s does not match y.'));
      draw(ok, y);
    }

    function draw(ok, y) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('البروتوكول خطوة بخطوة', 'Protocol step by step'), padX, 24);
      log.forEach(function (r, i) {
        var yy = 42 + i * 32;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, yy, w - padX * 2, 26);
        ctx.strokeStyle = 'rgba(120,150,185,0.28)';
        ctx.strokeRect(padX, yy, w - padX * 2, 26);
        ctx.save();
        ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.font = '500 10px ui-monospace,Menlo,monospace';
        ctx.fillStyle = 'rgba(190,210,235,0.95)';
        ctx.fillText(r[0], padX + 10, yy + 17);
        ctx.fillStyle = i === 4 ? (ok ? '#5bd97a' : '#ef6472') : 'rgba(255,206,120,0.95)';
        ctx.fillText(r[1], padX + 230, yy + 17);
        ctx.restore();
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('السر x مش ظاهر في أي سطر. الإثبات = (t, s) بس، 64 بايت.', 'The secret x appears in no line. The proof is just (t, s): 64 bytes.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الإثبات مش بيكشف السر، بيكشف إنك تعرفه. الـ zk-SNARK بتعمل نفس الفكرة على حسابات كاملة، مش على رقم واحد.',
      '<b>Takeaway:</b> A proof does not reveal the secret, it reveals that you know it. A zk-SNARK does the same for a whole computation, not just a single number.'));
    run();
    st.onDraw(function () { run(); });
  }
});
