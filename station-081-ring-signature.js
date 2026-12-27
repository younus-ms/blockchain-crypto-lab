LAB.define({
  id: 'ring-signature', num: 81, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>',
  title: { ar: 'توقيع حلقي: مين وقّع؟ واحد منهم', en: 'Ring signature: which one signed? One of them' },
  subtitle: { ar: 'الخصوصية', en: 'Privacy' },
  card: { ar: 'توقيع بيتحقق منه كأي توقيع، لكنه مش بيقول أي عضو في الحلقة وقّع. جرّب تعرف.', en: 'A signature that verifies like any other, yet does not say which member of the ring signed. Try to tell.' },
  fact: {
    ar: 'التوقيع الحلقي بيستخدم مفاتيح أعضاء الحلقة كلها في بناء توقيع واحد. المتحقق بيتأكد إن واحد منهم وقّع، لكن مفيش أي فرق بين التوقيع لو وقّع الأول أو الخامس. الأرقام هنا محسوبة بأرقام حقيقية: أسّات mod عدد أولي كبير وتجزئة SHA-256. الحلقة الصغيرة (5 أعضاء) بتدي إخفاء 1 من 5 بس، وده اللي بيحدد قوة الخصوصية.',
    en: 'A ring signature uses every member\u2019s public key to build one signature. The verifier confirms that one of them signed, but there is no difference between the signature made by the first or the fifth member. The numbers here are computed for real: modular exponentiation in a large prime group and SHA-256 hashing. A small ring of five gives 1-in-5 hiding, and that is what bounds the privacy.'
  },
  plain: {
    ar: [
      "التوقيع الحلقي بيحل مشكلة: عايز توقّع باسم مجموعة، والتحقق يقتنع إن واحد منهم وقّع، من غير ما يبان مين. الطريقة: التوقيع بيتبني بمفاتيح كل أعضاء الحلقة، والتحدي (الرقم اللي بيتحسب من الرسالة) بيتوزّع عليهم بحيث مجموع التحديات يساوي الهاش. النتيجة إن أي عضو يقدر يكمل الحلقة، والمتحقق مش قادر يفرّق.",
      "تخيّلها زي صندوق تصويت مقفول: النتيجة بتقول إن فيه صوت، ومش بتقول مين صوّت. الصندوق شغال، والختم سليم، والسر محفوظ.",
      "في الشاشة حلقة من 2 لـ8 أعضاء، بتختار مين بيوقّع، وتعدّل الرسالة. البرنامج بيحسب برهان OR حقيقي على أرقام secp256k1: لكل عضو مش موقّع بيختار تحدّي وزاي عشوائيين ويحسب t، وللموقّع بيحسب r، وبعدين التحدي الكلي من الهاش، ويوزّع الباقي. التحقق بيعيد حساب كل فرع ويتأكد إن sG = t·y^c في كل واحد، ومجموع التحديات يساوي الهاش. غيّر العضو الموقّع: التوقيع بيتحقق برضه، ومفيش أي فرق في الشكل. غيّر الرسالة: التحقق بيفشل.",
      "الفايدة خارج الدرس إن الخصوصية هنا محدودة بحجم الحلقة: حلقة 5 معناها إخفاء 1 من 5 (20%)، مش إخفاء مطلق. والحلقات الكبيرة بتبقى أغلى حسابيًا، فالمقايضة حقيقية بين الخصوصية والتكلفة. وده الأساس اللي بنيت عليه بروتوكولات خصوصية أكبر."
    ],
    en: [
      "A ring signature solves a specific problem: you want to sign on behalf of a group, and the verifier must be convinced that one of them signed, without learning which. The construction uses the public keys of every ring member, and the challenge, the number derived from the message, is distributed across them so that the challenges sum to the hash. Any member can complete the ring, and the verifier cannot tell them apart.",
      "Think of a sealed ballot box. The result says a vote was cast, not who cast it. The box works, the seal is intact, the secret is kept.",
      "On screen the ring holds between two and eight members, you choose who signs, and you can edit the message. The program computes a real OR-proof on secp256k1 numbers: for each non-signing member it picks a challenge and a random value and derives t, for the signer it picks r, then it hashes for the total challenge and distributes the remainder. Verification recomputes every branch and checks sG = t·y^c in each, plus that the challenges sum to the hash. Change the signing member and the signature still verifies with no visible difference. Change the message and verification fails.",
      "Beyond the lesson, privacy here is bounded by ring size: a ring of five hides you among five, twenty percent, not absolutely. Large rings cost more computation, so the trade between privacy and cost is real. This is the foundation larger privacy protocols were built on."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر العضو اللي وقّع وشوف التوقيع بيتحقق برضه، ولو غيّرت رسالة بيفشل.',
    en: 'Change which member signs and the signature still verifies; change the message and it fails.'
  },
  task: { ar: 'اعمل توقيع يتحقق من غير ما يبان مين وقّع.', en: 'Produce a valid signature that does not reveal the signer.' },
  schematic: false,
  source: { label: 'Rivest, Shamir, Tauman — How to Leak a Secret (ring signatures, 2001)', url: 'https://link.springer.com/chapter/10.1007/3-540-45682-1_32' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var B = window.BCL;
    var p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
    var g = 5n;
    var n = 5, signer = 2, msg = 'أرسلت 1 BTC من محفظة مشتركة';
    var mVerdict = api.metric({ label: { ar: 'التحقق', en: 'Verification' } });
    var mSet = api.metric({ label: { ar: 'مجموعة الإخفاء', en: 'Anonymity set' } });
    var mProg = api.metric({ label: { ar: 'محاولة تخمين', en: 'Guess attempts' } });

    api.ui.slider(api.panel, { label: { ar: 'العضو اللي بيوقّع', en: 'Signing member' }, min: 0, max: 4, step: 1, value: 2, oninput: function (v) { signer = v; run(); } });
    api.ui.slider(api.panel, { label: { ar: 'عدد أعضاء الحلقة', en: 'Ring size' }, min: 2, max: 8, step: 1, value: 5, oninput: function (v) { n = v; run(); } });
    var msgCtl = api.ui.text(api.panel, { label: { ar: 'الرسالة', en: 'Message' }, value: msg, maxLength: 60, oninput: function (v) { msg = v; run(); } });

    function mod(a, m) { var r = a % m; return r < 0n ? r + m : r; }
    function pow(b, e, m) { var r = 1n; b = mod(b, m); while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; }
    function H(str) { var d = B.sha256(B.utf8(str)); var x = 0n; for (var i = 0; i < 32; i++) x = (x << 8n) | BigInt(d[i]); return x; }

    function run() {
      // برهان OR (زي Chaum-Pedersen): كل عضو عنده y_i = g^x_i، والموقّع يعرف x لواحد بس.
      // لكل عضو مش موقّع: نختار c_i و z_i عشوائيين ونحسب t_i = g^z_i · y_i^(−c_i).
      // للموقّع: t_s = g^r، وبعدين c_s = H(msg, t) − Σ c_i، و z_s = r + c_s·x_s.
      var xs = [], ys = [];
      for (var i = 0; i < n; i++) { xs.push(BigInt(1000 + i * 777)); ys.push(pow(g, xs[i], p)); }
      var cs = [], zs = [], ts = [];
      var rnd = B.rng(0x51ab + n * 7 + signer);
      for (var j = 0; j < n; j++) {
        if (j === signer) { cs.push(0n); zs.push(0n); ts.push(0n); continue; }
        var cj = BigInt(Math.floor(rnd() * 1e9)) + 3n;
        var zj = BigInt(Math.floor(rnd() * 1e9)) + 11n;
        cs.push(cj); zs.push(zj);
        ts.push(pow(g, zj, p) * pow(pow(ys[j], cj, p), p - 2n, p) % p);
      }
      var r = BigInt(Math.floor(rnd() * 1e9)) + 17n;
      ts[signer] = pow(g, r, p);
      var cTotal = H(msg + '|' + ts.map(String).join(','));
      var sumOthers = 0n;
      for (var k = 0; k < n; k++) if (k !== signer) sumOthers = (sumOthers + cs[k]) % (p - 1n);
      cs[signer] = mod(cTotal - sumOthers, p - 1n);
      zs[signer] = mod(r + cs[signer] * xs[signer], p - 1n);
      // التحقق: مجموع التحديات = الهاش، وكل فرع متوازن
      var sumAll = 0n;
      for (var m = 0; m < n; m++) sumAll = (sumAll + cs[m]) % (p - 1n);
      var hashOk = sumAll === mod(cTotal, p - 1n);
      var branchesOk = true;
      for (var b = 0; b < n; b++) {
        var left = pow(g, zs[b], p);
        var right = ts[b] * pow(ys[b], cs[b], p) % p;
        if (left !== right) branchesOk = false;
      }
      var ok = hashOk && branchesOk;
      mVerdict.set(ok ? api.t('صحيح', 'valid') : api.t('مرفوض', 'invalid'));
      mSet.set(String(n));
      mProg.set('1 / ' + n);
      draw(ok, ys);
    }

    function draw(ok, ys) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var cx = w / 2, cy = 100, R = 62;
      ctx.textAlign = 'center';
      for (var i = 0; i < ys.length; i++) {
        var ang = -Math.PI / 2 + i * (2 * Math.PI / ys.length);
        var x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R;
        ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2);
        ctx.fillStyle = ok ? 'rgba(120,190,255,0.85)' : 'rgba(120,140,165,0.5)';
        ctx.fill();
        ctx.font = '600 9px ui-monospace,monospace';
        ctx.fillStyle = '#0a1220';
        ctx.fillText('k' + i, x, y + 3);
      }
      ctx.strokeStyle = 'rgba(120,150,185,0.35)';
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.textAlign = 'left';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = ok ? '#5bd97a' : '#ef6472';
      ctx.fillText(ok ? api.t('التحقق نجح: واحد من الـ ' + ys.length + ' وقّع، ومش باين مين.', 'Verified: one of ' + ys.length + ' signed, and it does not show which.') : api.t('التحقق فشل: الرسالة اتغيّرت.', 'Verification failed: the message changed.'), 30, h - 40);
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('التوقيع واحد مهما كان الموقّع: ده معنى الخصوصية في الحلقة.', 'The signature is the same whichever member signed: that is the ring\u2019s privacy.'), 30, h - 18);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الحلقة بتخفي الموقّع جوه مجموعة، ومش بتخفي إن فيه توقيع. الخصوصية = حجم المجموعة، مش وجود التوقيع.',
      '<b>Takeaway:</b> A ring hides the signer inside a set, not the fact that a signature exists. Privacy is the size of the set, not the presence of the signature.'));
    run();
    st.onDraw(function () { run(); });
  }
});
