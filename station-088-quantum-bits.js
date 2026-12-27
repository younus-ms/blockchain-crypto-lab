LAB.define({
  id: 'quantum-bits', num: 88, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 18V6M20 18V6"/><path d="M4 12h16"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="12" r="2"/></svg>',
  title: { ar: 'الكم: نص البتات', en: 'Quantum: half the bits' },
  subtitle: { ar: 'الكم', en: 'Quantum' },
  card: { ar: 'شوف إزاي خوارزمية Grover بتقلل قوة التجزئة للنص، وشور بيكسر التوقيعات خالص.', en: 'See how Grover halves hash strength, while Shor breaks signatures outright.' },
  fact: {
    ar: 'Grover بيسرّع البحث الشامل بجذر تربيعي: 2^128 احتمال بيبقوا 2^64 خطوة. ده معناه إن كل بت أمان بتتبقى نص بت. شور أسرع بكتير على مسائل معيّنة (التحليل واللوغاريتم المنفصل) فبيكسر ECDSA وRSA كليًا. الحساب هنا حقيقي: 2^b و2^(b/2) محسوبين، وعدد البتات المطلوب لمقاومة كمية = الضعف.',
    en: 'Grover speeds up brute force by a square root: 2^128 possibilities become 2^64 steps. That means each security bit halves. Shor is far faster on specific problems (factoring and discrete logs), so it breaks ECDSA and RSA entirely. The computation here is real: 2^b and 2^(b/2) are computed, and the bits needed to stay quantum-resistant is double.'
  },
  plain: {
    ar: [
      "فيه خوارزميتين كميتين مهمتين، ولكل واحدة تأثير مختلف تمامًا. Grover بياخد أي مسألة بحث وتجريب شامل، وبيقلل عدد الخطوات لجذرها التربيعي: 2^128 احتمال بيبقوا 2^64 خطوة. المعنى العملي إن كل بت أمان بتتبقى نص بت، فمحتاج ضعف الطول عشان تحافظ على نفس المستوى. شور مختلف: بيستغل بنية رياضية في مسائل معيّنة (التحليل واللوغاريتم المنفصل)، فبيكسر ECDSA وRSA كليًا، مهما كان طول المفتاح.",
      "تخيّلها زي ما تزوّد طول المفتاح عشان تعوّض حد بيجرّب أسرع: كل بت زيادة بيضاعف العمل عليه، لكن قوته الكمية نصّها، فمحتاج ضعف البتات. أما لو الخصم لقى طريقة تكسر القفل نفسه، فالطول مش هيساعد.",
      "في الشاشة منزلق لبتات الأمان، والبرنامج بيحسب العمل الكلاسيكي 2^b والعمل الكمي 2^(b/2)، ويعرض «البتات المطلوبة» = 2b، وبيوضّح إن التوقيع ECDSA مكسور بشور في كل الحالات (لأن الخطر مش في الطول، في نوع المسألة). الرسم بيقارن SHA-256 اليوم، وبتاتك، والحالة بعد Grover: الخط الأزرق كلاسيكي والأحمر كمي، والفرق دايمًا النص.",
      "الفايدة خارج الدرس إن ده بيوجّه القرار العملي: التجزئة محتاجة 256 بت على الأقل عشان تفضل 128 بعد Grover، والتوقيعات محتاجة تبديل كامل لأنظمة ما بعد الكمية (زي المعايير اللي NIST نشرتها). وده مش موضوع مستقبلي بعيد: المهاجم اللي بيسجّل معاملات اليوم ويحللها بعد سنين بيستفيد من التأجيل."
    ],
    en: [
      "Two quantum algorithms matter, and their effects are entirely different. Grover takes any brute-force search and cuts the number of steps to its square root: 2^128 possibilities become 2^64 steps. The practical meaning is that every security bit halves, so you need twice the length to hold the same level. Shor is different: it exploits mathematical structure in particular problems, factoring and discrete logarithms, and breaks ECDSA and RSA outright, however long the key.",
      "Think of lengthening a key to compensate for someone who tries faster. Each extra bit doubles their work, but their quantum speedup halves your strength, so you need double the bits. If instead they found a way to break the lock itself, length would not help.",
      "On screen a slider sets security bits, the program computes classical work as 2^b and quantum work as 2^(b/2), shows the bits needed as twice yours, and states that an ECDSA signature is broken by Shor in every case, because the risk is not in the length but in the kind of problem. The drawing compares SHA-256 today, your bits, and the state after Grover: blue for classical, red for quantum, always half.",
      "Beyond the lesson this guides the practical decision. Hashing needs at least 256 bits to stay at 128 after Grover, while signatures need a full migration to post-quantum schemes such as the standards NIST has published. And it is not a distant concern: an attacker who records today's transactions and analyses them years later benefits from the delay."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك بتات الأمان وشوف القوة الكمية بتبقى نصها، وامتى محتاج 256 بت.',
    en: 'Move the security bits and watch the quantum strength halve, and when 256 bits is needed.'
  },
  task: { ar: 'لاقي عدد البتات اللي بيقاوم Grover بنفس الأمان.', en: 'Find the bit count that resists Grover at the same strength.' },
  schematic: false,
  source: { label: 'NIST — post-quantum cryptography standards (FIPS 203/204/205)', url: 'https://www.nist.gov/cybersecurity/post-quantum-cryptography' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var bits = 128;
    var mClassic = api.metric({ label: { ar: 'عمل كلاسيكي', en: 'Classical work' } });
    var mQuantum = api.metric({ label: { ar: 'عمل كمي (Grover)', en: 'Quantum work' } });
    var mNeed = api.metric({ label: { ar: 'البتات المطلوبة', en: 'Bits needed' } });
    var mSig = api.metric({ label: { ar: 'التوقيع (ECDSA)', en: 'Signature (ECDSA)' } });

    api.ui.slider(api.panel, { label: { ar: 'بتات الأمان', en: 'Security bits' }, min: 64, max: 512, step: 8, value: 128, oninput: function (v) { bits = v; calc(); } });

    function calc() {
      var classic = Math.pow(2, bits);
      var quantum = Math.pow(2, bits / 2);
      mClassic.set('2^' + bits);
      mQuantum.set('2^' + (bits / 2));
      mNeed.set(String(bits * 2) + ' bit');
      mSig.set(bits >= 256 ? api.t('مكسور بشور', 'broken by Shor') : api.t('مكسور بشور', 'broken by Shor'));
      draw(classic, quantum);
    }

    function draw(classic, quantum) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('مقارنة القوة (مقياس لوغاريتمي بالبتات)', 'Strength comparison (log scale in bits)'), padX, 24);
      var rows = [
        [api.t('تجزئة 256 بت اليوم', 'SHA-256 today'), 256, 128, '#78beff'],
        [api.t('بتاتك الحالية', 'your bits'), bits, bits / 2, '#ffce78'],
        [api.t('تجزئة بعد Grover', 'hash after Grover'), 512, 256, '#5bd97a']
      ];
      var maxB = 512, baseY = 70, barH = 34, barW = w - padX * 2 - 140;
      rows.forEach(function (r, i) {
        var y = baseY + i * 56;
        ctx.fillStyle = 'rgba(120,150,185,0.25)';
        ctx.fillRect(padX + 120, y, barW, barH);
        ctx.fillStyle = r[3];
        ctx.fillRect(padX + 120, y, barW * (r[1] / maxB), barH * 0.45);
        ctx.fillStyle = 'rgba(239,100,114,0.85)';
        ctx.fillRect(padX + 120, y + barH * 0.5, barW * (r[2] / maxB), barH * 0.45);
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(190,210,235,0.92)';
        ctx.fillText(r[0], padX, y + 22);
        ctx.font = '600 9.5px ui-monospace,monospace';
        ctx.fillStyle = '#cfe0f5';
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.fillText(r[1] + ' → ' + r[2] + ' bits', padX + 130, y + barH + 12);
        ctx.restore();
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('الأزرق: كلاسيكي · الأحمر: بعد Grover (نص البتات)', 'Blue: classical · red: after Grover (half the bits)'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التجزئة بتضعف للنص، التوقيعات بتتكسر. عشان كده الانتقال الكمي بيغيّر التوقيعات أول حاجة، ومحتاج 256 بت تجزئة على الأقل.',
      '<b>Takeaway:</b> Hashes weaken by half, signatures break. That is why the quantum transition changes signatures first, and needs at least 256-bit hashing.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
