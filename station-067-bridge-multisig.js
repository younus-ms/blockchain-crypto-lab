LAB.define({
  id: 'bridge-multisig', num: 67, category: 'scaling',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M4 20c0-3 2-5 4-5s4 2 4 5M12 20c0-3 2-5 4-5s4 2 4 5"/></svg>',
  title: { ar: 'توقيعات متعددة: نفس الموقّع تلات مرات', en: 'Multisig: one signer counted three times' },
  subtitle: { ar: 'الجسور', en: 'Bridges' },
  card: { ar: 'كوبري بيطلب 3 توقيعات من 5. لو الكود بيعدّ التوقيعات من غير ما يتأكد إنهم أشخاص مختلفين، توقيع واحد بيكفي.', en: 'A bridge asks for 3 of 5 signatures. If the code counts signatures without checking they come from different signers, one signature is enough.' },
  fact: {
    ar: 'التحقق من التوقيعات المتعددة لازم يتأكد من حاجتين: التوقيع صحيح، والموقّع جديد مش متكرر. لو الفحص التاني ناقص، المهاجم بيبعت نفس التوقيع 3 مرات والنصاب بيتحقق. الحساب هنا حقيقي: 5 مفاتيح secp256k1، توقيع واحد حقيقي، والتحقق بيمر على قائمة التوقيعات زي ما الكود بيعمل.',
    en: 'Multisig verification must check two things: the signature is valid, and the signer is new rather than a repeat. Without the second check, an attacker submits the same signature three times and the quorum is met. The computation here is real: five secp256k1 keys, one genuine signature, and verification walking the signature list exactly as the contract would.'
  },
  plain: {
    ar: [
      "كوبري بيطلب 3 توقيعات من 5 موقّعين. التحقق الصح لازم يتأكد من حاجتين: إن كل توقيع صحيح، وإن كل واحد منهم من موقّع مختلف. لو الكود بيعدّ التوقيعات من غير ما يتأكد من التانية، المهاجم بيبعت نفس التوقيع 3 مرات والنصاب بيتحقق، فيخرج مبلغ كامل بتوقيع شخص واحد. الفرق بين «العدّ» و«التحقق» هنا هو الفرق بين كوبري شغال وكوبري فاضي.",
      "تخيّلها زي ما توقّع نفسك تلات مرات على محضر اجتماع وتحسبها موافقة تلات أعضاء. المحضر شكله قانوني، لكن القرار مش قرار تلاتة.",
      "في الشاشة 5 مفاتيح حقيقية على secp256k1، وتوقيع واحد حقيقي على رسالة سحب. المفتاح «فحص الموقّع المختلف» بيحدد إذا الكود بيرفض التوقيع المتكرر. لو مطفي: كل ضغطة على «ابعت التوقيع تاني» بتزيد العدّاد، وبعد 3 ضغطات النصاب اتحقق من موقّع واحد بس، والعدّاد بيكتب «نصاب مزيّف». لو مفعّل: التوقيع المتكرر بيترفض، والعدّاد بيفضل عند 1، ولازم حد يجيب توقيع من مفتاح تاني (وده اللي بيحصل في الواقع).",
      "الفايدة خارج الدرس إنها أخطاء بتتكرر في الجسور والمحافظ المتعددة: عدّ الأصوات من غير التحقق من الهوية. والقاعدة العملية إن أي عتبة (m من n) لازم تتحقق من (1) صحة التوقيع، (2) إن الموقّع في القائمة، (3) إنه مش متكرر."
    ],
    en: [
      "A bridge asks for three signatures out of five signers. Correct verification must check two things: that each signature is valid, and that each comes from a different signer. If the code counts signatures without the second check, an attacker submits the same signature three times, the quorum is satisfied, and a full withdrawal leaves on one person's signature. The gap between counting and verifying is the gap between a working bridge and an empty one.",
      "Think of signing the minutes of a meeting three times yourself and counting it as the approval of three members. The document looks legal, but the decision was not three people's.",
      "On screen five real secp256k1 keys and one genuine signature over a withdrawal message. The \"distinct-signer check\" switch decides whether the code rejects a repeated signature. With it off, each press of \"submit the signature again\" raises the count, and after three presses the quorum is met from a single signer while the counter reads fake quorum. With it on, the repeat is rejected, the count stays at one, and a second signer's signature is required, which is what happens in the real world.",
      "Beyond the lesson these mistakes recur in bridges and multisig wallets: counting approvals without verifying identity. The practical rule for any m-of-n threshold is to check that the signature is valid, that the signer is in the set, and that the signer has not already been counted."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> ابعت نفس التوقيع 3 مرات من غير فحص التكرار، بعدين فعّل الفحص.',
    en: 'Submit the same signature three times without a duplicate check, then enable it.'
  },
  task: { ar: 'عدّي النصاب بتوقيع واحد.', en: 'Meet the quorum with a single signature.' },
  schematic: false,
  source: { label: 'Ethereum.org — multisig and bridge validator sets', url: 'https://ethereum.org/en/developers/docs/bridges/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var B = window.BCL;
    var distinct = false;
    var threshold = 3;
    var goal = api.goal(api.t('عدّي النصاب.', 'Meet the quorum.'));
    var mCount = api.metric({ label: { ar: 'توقيعات مقبولة', en: 'Accepted' }, unit: '/3' });
    var mVerdict = api.metric({ label: { ar: 'التحقق', en: 'Verification' } });
    var mSigners = api.metric({ label: { ar: 'موقّعين مختلفين', en: 'Distinct signers' } });

    var keys = [
      '1111111111111111111111111111111111111111111111111111111111111111',
      '2222222222222222222222222222222222222222222222222222222222222222',
      '3333333333333333333333333333333333333333333333333333333333333333',
      '4444444444444444444444444444444444444444444444444444444444444444',
      '5555555555555555555555555555555555555555555555555555555555555555'
    ];
    var msg = 'withdraw:5BTC:0x00000000000000000000000000000000000000bb:nonce:3';
    var h = B.sha256(B.utf8(msg));
    var pubs = keys.map(function (k) { return B.secp.pubUncompressed(k); });
    var attackerSig = B.secp.sign(keys[0], h);
    var submitted = [];
    var accepted = 0, distinctCount = 0;

    api.ui.toggle(api.panel, { label: { ar: 'فحص الموقّع المختلف', en: 'Distinct-signer check' }, value: false, onLabel: { ar: 'مفعّل', en: 'on' }, offLabel: { ar: 'مطفي', en: 'off' }, onchange: function (v) { distinct = v; reset(); } });
    api.ui.button(api.panel, { label: { ar: 'ابعت التوقيع تاني', en: 'Submit the signature again' }, onclick: function () { submit(); } });
    api.ui.button(api.panel, { label: { ar: 'ابدأ من جديد', en: 'Reset' }, onclick: function () { reset(); } });

    function reset() { submitted = []; accepted = 0; distinctCount = 0; mCount.set('0'); mVerdict.set(api.t('لسه', 'idle')); mSigners.set('0'); goal.set(false, api.t('عدّي النصاب.', 'Meet the quorum.')); draw(); }

    function submit() {
      var idx = -1;
      for (var i = 0; i < pubs.length; i++) if (B.secp.verify(pubs[i], h, attackerSig)) { idx = i; break; }
      var ok = idx >= 0;
      var dup = distinct && submitted.indexOf(idx) >= 0;
      if (ok && !dup) { submitted.push(idx); accepted++; }
      mCount.set(String(accepted));
      mSigners.set(String(new Set(submitted).size));
      mVerdict.set(accepted >= threshold ? (new Set(submitted).size >= threshold ? api.t('نصاب حقيقي', 'real quorum') : api.t('نصاب مزيّف', 'fake quorum')) : api.t('ناقص', 'incomplete'));
      goal.set(accepted >= threshold, accepted >= threshold ? api.t('اتقبل ' + accepted + ' توقيع من ' + new Set(submitted).size + ' موقّع.', 'Accepted ' + accepted + ' signatures from ' + new Set(submitted).size + ' signer(s).') : api.t('عدّي النصاب.', 'Meet the quorum.'));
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
      ctx.fillText(api.t('قائمة التوقيعات المستقبلة', 'Received signature list'), padX, 24);
      for (var i = 0; i < threshold; i++) {
        var y = 44 + i * 40;
        var have = i < accepted;
        ctx.fillStyle = have ? 'rgba(91,217,122,0.18)' : 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 30);
        ctx.strokeStyle = have ? 'rgba(91,217,122,0.6)' : 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 30);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = have ? '#9be8b4' : 'rgba(160,185,215,0.8)';
        var signerIdx = submitted[i];
        ctx.fillText(have ? api.t('توقيع ' + (i + 1) + ' — موقّع #' + signerIdx, 'signature ' + (i + 1) + ' — signer #' + signerIdx) : api.t('خانة فاضية', 'empty slot'), padX + 10, y + 20);
      }
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = distinct ? '#5bd97a' : '#ef6472';
      ctx.fillText(distinct ? api.t('الفحص مفعّل: الموقّع المتكرر بيترفض.', 'Check on: a repeated signer is rejected.') : api.t('الفحص مطفي: نفس التوقيع بيتقبل كل مرة.', 'Check off: the same signature is accepted every time.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> «3 من 5» معناها 3 أشخاص مختلفين، مش 3 توقيعات. الفرق بين العدّ والتحقق هو الفرق بين كوبري سليم وكوبري فاضي.',
      '<b>Takeaway:</b> "3 of 5" means three different people, not three signatures. The gap between counting and verifying is the gap between a sound bridge and an empty one.'));
    reset();
    st.onDraw(function () { draw(); });
  }
});
