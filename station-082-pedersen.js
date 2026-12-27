LAB.define({
  id: 'pedersen', num: 82, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 4v16M6 8l6-4 6 4M6 16l6 4 6-4"/></svg>',
  title: { ar: 'التزام بيدرسن: قيمة مخفية بتتجمع', en: 'Pedersen commitment: a hidden value that adds up' },
  subtitle: { ar: 'الخصوصية', en: 'Privacy' },
  card: { ar: 'التزم بقيمتين من غير ما تكشفهم، وبعدين أثبت إن مجموعهم بيساوي المعلن. الرياضيات حقيقية.', en: 'Commit to two values without revealing them, then prove their sum equals the public total. The math is real.' },
  fact: {
    ar: 'التزام بيدرسن: C = g^m · h^r mod p، حيث r عشوائي. C بيكشف m لو عرفت r، لكن من غيره بيبقى مخفي (افتراض اللوغاريتم المنفصل). الميزة: C1 · C2 = g^(m1+m2) · h^(r1+r2)، فالالتزامات بتتجمع. ده أساس المبالغ المخفية في محافظ الخصوصية. الحساب هنا حقيقي: أسّات mod عدد أولي 256 بت، والتحقق بالضرب.',
    en: 'A Pedersen commitment is C = g^m · h^r mod p with a random r. C reveals m if you know r, but is hidden without it (discrete-log assumption). The useful part: C1 · C2 = g^(m1+m2) · h^(r1+r2), so commitments add. This is the basis of confidential amounts in privacy wallets. The computation here is real: modular exponentiation in a 256-bit prime field, and verification by multiplication.'
  },
  plain: {
    ar: [
      "الالتزام (commitment) هو طريقة تقول «أنا متعهد بقيمة» من غير ما تكشفها، وبعدين تثبت إنها هي نفسها. التزام بيدرسن بيعمل ده بمعادلة واحدة: C = g^m · h^r، حيث m القيمة، r رقم عشوائي سري، وg وh أرقام ثابتة. لو حد عنده r يقدر يكشف m، ومن غيره m مخفي (لأن فك الالتزام معناه حل مسألة لوغاريتم منفصل).",
      "تخيّلها زي كوبري بيوزن شاحنات: كل شاحنة مقفولة ومش عارفين محتواها، لكن كل واحدة بتطلع قراءة على الميزان، ومجموع القراءات لازم يطابق الوزن الكلي المعلن. لو حد غيّر محتوى شاحنة، المجموع ما بيتطابقش.",
      "في الشاشة بتحدد مبلغين، والبرنامج بيحسب لكل واحد التزام حقيقي بأرقام 256 بت (g=5، h=7، وأسّات mod عدد أولي). بعدين بيضرب الالتزامين: c1 × c2 = g^(m1+m2) · h^(r1+r2)، ويقارن بالالتزام المتوقع للمجموع المعلن. لو المجموع صح، مطابق. لو فعّلت «المُعلن بيكذب في المجموع» (بيزوّد 1)، الضرب ما بيتطابقش، والعدّاد بيقول «مخالف» — من غير ما حد يشوف m1 ولا m2.",
      "الفايدة خارج الدرس إن ده أساس «مبالغ سرية» في محافظ الخصوصية: تثبت إن التحويلات متوازنة (المدخلات = المخرجات + الرسوم) من غير ما تكشف أي مبلغ. وده كمان أساس إثباتات المدى اللي بتمنع المبالغ السالبة."
    ],
    en: [
      "A commitment is a way of saying \"I am bound to a value\" without revealing it, and later proving it was that value. A Pedersen commitment does it with one equation: C = g^m · h^r, where m is the value, r a secret random number, and g and h fixed numbers. Whoever holds r can open C and reveal m; without r, m is hidden, because opening it would mean solving a discrete logarithm.",
      "Think of a weighbridge for lorries. Each lorry is sealed and nobody knows what is inside, yet each one produces a reading, and the sum of readings must equal the declared total weight. Change the contents of one lorry and the total no longer agrees.",
      "On screen you set two amounts and the program computes a real commitment for each in 256-bit numbers, with g = 5 and h = 7 and modular exponentiation. It then multiplies them: c1 × c2 = g^(m1+m2) · h^(r1+r2), and compares that with the commitment expected for the declared total. If the total is right, they match. Turn on \"the public total is a lie\", which adds one, and the product no longer matches and the counter reads mismatch, all without anyone seeing m1 or m2.",
      "Beyond the lesson this underpins confidential amounts in privacy wallets: proving that a transfer balances, inputs equal outputs plus fee, without revealing any figure. It is also the base layer for range proofs, which stop negative amounts from being smuggled in."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر مبلغين وشوف الالتزام بيوافق المجموع، بعدين حاول تكذب بمجموع مختلف.',
    en: 'Change two amounts and see the commitment match the total, then try lying about the total.'
  },
  task: { ar: 'أثبت إن مجموع مبلغين صح من غير ما تكشفهم.', en: 'Prove the sum of two amounts without revealing them.' },
  schematic: false,
  source: { label: 'Pedersen — Non-Interactive and Information-Theoretic Secure Verifiable Secret Sharing (1991)', url: 'https://link.springer.com/chapter/10.1007/3-540-46766-1_9' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var B = window.BCL;
    var p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
    var g = 5n, h = 7n;
    var m1 = 300, m2 = 700, lie = false;
    var mVerdict = api.metric({ label: { ar: 'التحقق', en: 'Check' } });
    var mSum = api.metric({ label: { ar: 'المجموع المعلن', en: 'Public total' } });
    var goal = api.goal(api.t('تحقق من المجموع.', 'Verify the sum.'));

    api.ui.slider(api.panel, { label: { ar: 'المبلغ الأول', en: 'First amount' }, min: 1, max: 1000, step: 1, value: 300, oninput: function (v) { m1 = v; run(); } });
    api.ui.slider(api.panel, { label: { ar: 'المبلغ التاني', en: 'Second amount' }, min: 1, max: 1000, step: 1, value: 700, oninput: function (v) { m2 = v; run(); } });
    api.ui.toggle(api.panel, { label: { ar: 'المُعلن بيكذب في المجموع', en: 'Public total is a lie' }, value: false, onLabel: { ar: 'كذب', en: 'lying' }, offLabel: { ar: 'صح', en: 'honest' }, onchange: function (v) { lie = v; run(); } });

    function mod(a, m) { var r = a % m; return r < 0n ? r + m : r; }
    function pow(b, e, m) { var r = 1n; b = mod(b, m); while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; }
    function commit(m, r) { return pow(g, BigInt(m), p) * pow(h, BigInt(r), p) % p; }

    function run() {
      var r1 = 0x1234abcdn, r2 = 0x99887766n;
      var c1 = commit(m1, r1), c2 = commit(m2, r2);
      var cSum = c1 * c2 % p;
      var declared = lie ? m1 + m2 + 1 : m1 + m2;
      var rSum = r1 + r2;
      var expected = commit(declared, rSum);
      var ok = cSum === expected;
      mVerdict.set(ok ? api.t('مطابق', 'matches') : api.t('مخالف', 'mismatch'));
      mSum.set(String(declared));
      goal.set(ok, ok ? api.t('المجموع مطابق والالتزامات متسقة من غير كشف المبالغ.', 'The total matches and the commitments agree without revealing the amounts.') : api.t('المجموع المعلن مش مطابق: الالتزامات بتكشف الكذب.', 'The declared total does not match: the commitments expose the lie.'));
      draw(c1, c2, cSum, ok, declared);
    }

    function draw(c1, c2, cSum, ok, declared) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الالتزامات', 'Commitments'), padX, 24);
      var rows = [
        ['C1 = g^m1 · h^r1', c1.toString().slice(0, 26) + '…'],
        ['C2 = g^m2 · h^r2', c2.toString().slice(0, 26) + '…'],
        ['C1 · C2', cSum.toString().slice(0, 26) + '…'],
        [api.t('المتوقع لمجموع ' + declared, 'Expected for total ' + declared), ok ? api.t('مطابق', 'same') : api.t('مختلف', 'different')]
      ];
      rows.forEach(function (r, i) {
        var y = 40 + i * 34;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 28);
        ctx.strokeStyle = i === 3 ? (ok ? 'rgba(91,217,122,0.6)' : 'rgba(239,100,114,0.6)') : 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 28);
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.font = '500 10px ui-monospace,Menlo,monospace';
        ctx.fillStyle = 'rgba(200,220,240,0.95)';
        ctx.fillText(r[0], padX + 10, y + 18);
        ctx.fillStyle = i === 3 ? (ok ? '#5bd97a' : '#ef6472') : 'rgba(255,206,120,0.95)';
        ctx.fillText(r[1], padX + 320, y + 18);
        ctx.restore();
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('المبالغ مش ظاهرة في أي سطر: الالتزام بيخفي القيمة ويثبت العلاقة.', 'The amounts appear nowhere: the commitment hides the value and proves the relation.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الالتزام بيسمح بالتحقق من الحساب من غير كشف الأرقام. الخصوصية هنا مش إخفاء المعاملة، هي إخفاء القيم مع إثبات صحتها.',
      '<b>Takeaway:</b> A commitment lets you check arithmetic without revealing numbers. Privacy here is hiding values while proving they are right.'));
    run();
    st.onDraw(function () { run(); });
  }
});
