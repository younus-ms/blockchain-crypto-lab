LAB.define({
  id: 'eth-address', num: 34, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3l6 9-6 9-6-9 6-9z"/><path d="M6 12h12"/></svg>',
  title: { ar: 'عنوان إيثريوم: من المفتاح للـ0x', en: 'An Ethereum address: from key to 0x' },
  subtitle: { ar: 'العناوين', en: 'Addresses' },
  card: { ar: 'اشتق العنوان من مفتاح خاص: Keccak-256 على المفتاح العام، وآخر 20 بايت، مع تحقق EIP-55.', en: 'Derive an address from a private key: Keccak-256 of the public key, last 20 bytes, plus the EIP-55 checksum.' },
  fact: {
    ar: 'عنوان إيثريوم = آخر 20 بايت من Keccak-256 للمفتاح العام (بدون بادئة 04). مفيش checksum في البروتوكول، لكن EIP-55 بيستخدم حالة الأحرف: بنحسب Keccak للعنوان بحروف صغيرة، وكل حرف هيكس لو الرقم المقابل ≥ 8 بيطلع كابيتال. الحساب هنا حقيقي بالكامل: نفس المفتاح دايمًا بيعطي نفس العنوان.',
    en: 'An Ethereum address is the last 20 bytes of Keccak-256 over the public key (without the 04 prefix). The protocol has no checksum, but EIP-55 uses letter case: hash the lowercase address, and any hex letter whose nibble is 8 or higher becomes uppercase. The computation here is fully real: the same key always gives the same address.'
  },
  plain: {
    ar: [
      "عنوان إيثريوم مش رقم عشوائي: هو محسوب من مفتاحك العام. الخطوات: تاخد المفتاح العام (64 بايت بعد ما تشيل البادئة)، بتحسب عليه Keccak-256 (دالة بصمة مختلفة عن SHA-256)، وتاخد آخر 20 بايت بس. النتيجة 40 خانة هيكس بادئتها 0x. البروتوكول نفسه مفيش فيه تحقق، فجت فكرة EIP-55: نستخدم حالة الأحرف كأنها تحقق مجاني.",
      "تخيّلها زي ما تعمل صورة مصغّرة من صورة كبيرة: الصورة المصغّرة بتعبر عن الأصلية، بس مستحيل ترجّع الأصل من المصغّرة. العنوان كده: بيعبّر عن المفتاح، ومحدش يقدر يستخرج المفتاح منه.",
      "في الشاشة البرنامج بيمشي الخطوات بالترتيب ويعرضها سطر سطر: المفتاح الخاص، المفتاح العام بدون بادئة، ناتج Keccak-256، وأخيرًا العنوان. تحقق الحالة (EIP-55) بيشتغل بطريقة بسيطة: بنحسب Keccak للعنوان بحروف صغيرة، وكل حرف هيكس (a-f) بنبص على الخانة المقابلة في البصمة: لو رقمها 8 أو أكتر بنكتبه كابيتال، ولو أقل بنكتبه سمول. عشان كده عنوان إيثريوم بيبان «مبعوج» الحروف: ده مش تنسيق، ده تحقق. زر «اقلب حالة حرف» بيقلب حرف واحد من كابيتال لسمول، والعدّاد بيرفض فورًا — وده اللي بيحميك لو حد بعتلك عنوان فيه حرف متغيّر (نوع من الهجمات اسمه address poisoning).",
      "الفايدة خارج الدرس إنك لما تنسخ عنوان إيثريوم للتحويل، لازم تنسخه بالحالة زي ما هي. أي محفظة محترمة بترفض عنوان حالته غلط قبل ما تبعت، وده بيمنع تحويل لمكان غلط بسبب غلطة نسخ."
    ],
    en: [
      "An Ethereum address is not a random number: it is computed from your public key. The steps: take the public key (64 bytes once the prefix is removed), run Keccak-256 over it, a digest function different from SHA-256, and keep only the last 20 bytes. The result is 40 hex characters behind 0x. The protocol itself carries no checksum, which is where EIP-55 comes in: use letter case as a free checksum.",
      "Think of making a thumbnail from a large photograph. The thumbnail represents the original, yet the original cannot be reconstructed from it. An address works the same way: it stands for the key, and nobody can recover the key from it.",
      "On screen the program walks the steps in order and shows them line by line: private key, public key without its prefix, the Keccak-256 output, and finally the address. The case checksum works simply: hash the lowercase address with Keccak, and for every hex letter (a to f) look at the matching nibble of the digest; if it is 8 or higher write the letter uppercase, otherwise lowercase. That is why Ethereum addresses look oddly mixed: it is not styling, it is a checksum. The \"flip a letter case\" button switches one letter, and the counter rejects it immediately, which is what protects you when someone sends you an address with one altered character, a trick known as address poisoning.",
      "Beyond the lesson, when you copy an Ethereum address to send funds, copy it with its case intact. Any serious wallet rejects an address whose case does not check out before you send, and that stops a copy-paste slip from sending money to the wrong place."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر حرف واحد في العنوان الكبير/الصغير وشوف التحقق بيفشل — ده اللي بيحميك من عنوان غلط.',
    en: '<b>Try this:</b> change one letter\'s case and watch verification fail — that is what protects you from a mistyped address.'
  },
  schematic: false,
  source: { label: 'EIP-55 — Mixed-case checksum address encoding', url: 'https://eips.ethereum.org/EIPS/eip-55' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var B = window.BCL;
    var priv = B.bytesToHex(B.sha256('eth demo key'));
    var typed = '', checked = true;
    var mAddr = api.metric({ label: { ar: 'العنوان', en: 'Address' } });
    var mCheck = api.metric({ label: { ar: 'تحقق الحالة', en: 'Case checksum' } });

    api.ui.button(api.panel, { label: { ar: 'مفتاح جديد', en: 'New key' }, onclick: function () {
      priv = B.bytesToHex(B.sha256('eth key ' + Math.random())); render();
    } });
    api.ui.button(api.panel, { label: { ar: 'اقلب حالة حرف', en: 'Flip a letter case' }, onclick: function () {
      var a = B.ethAddress(priv);
      for (var i = 2; i < a.length; i++) {
        if (/[a-fA-F]/.test(a[i])) {
          a = a.slice(0, i) + (a[i] === a[i].toUpperCase() ? a[i].toLowerCase() : a[i].toUpperCase()) + a.slice(i + 1);
          break;
        }
      }
      typed = a; render();
    } });

    function isValidChecksum(addr) {
      var a = addr.replace(/^0x/, '');
      if (!/^[0-9a-fA-F]{40}$/.test(a)) return false;
      if (a === a.toLowerCase() || a === a.toUpperCase()) return true; // غير محسوب
      var hash = B.bytesToHex(B.keccak256(B.utf8(a.toLowerCase())));
      for (var i = 0; i < 40; i++) {
        var c = a[i];
        if (/[a-fA-F]/.test(c)) {
          var upper = parseInt(hash[i], 16) >= 8;
          if (upper !== (c === c.toUpperCase())) return false;
        }
      }
      return true;
    }

    function render() {
      var addr = typed || B.ethAddress(priv);
      var ok = isValidChecksum(addr);
      mAddr.set(addr.slice(0, 12) + '…');
      mCheck.set(ok ? api.t('صحيح', 'valid') : api.t('فاشل', 'invalid'));
      mCheck.tone(ok ? '#5bd97a' : '#ef6472');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 26;
      var rows = [
        [api.t('المفتاح الخاص', 'private key'), '0x' + priv.slice(0, 40), '#ef6472'],
        [api.t('المفتاح العام (بدون 04)', 'public key (no 04)'), '0x' + B.bytesToHex(B.secp.pubUncompressed(priv)).slice(2, 42), '#37d6c2'],
        [api.t('Keccak-256', 'Keccak-256'), '0x' + B.keccak256hex(B.hexToBytes(B.bytesToHex(B.secp.pubUncompressed(priv)).slice(2))).slice(0, 40), '#9a8cf8'],
        [api.t('العنوان (20 بايت)', 'address (20 bytes)'), addr, ok ? '#5bd97a' : '#ef6472']
      ];
      rows.forEach(function (r, i) {
        var y = 34 + i * 44;
        ctx.textAlign = 'left';
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(r[0], padX, y);
        ctx.font = '600 11px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = r[2];
        ctx.fillText(r[1], padX, y + 18);
      });
      ctx.textAlign = 'left';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('EIP-55: حالة الأحرف نفسها هي الـchecksum — عنوان بحالة غلط بيتمسك قبل الإرسال.',
        'EIP-55: the letter case is the checksum — a wrong-case address is caught before you send.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> العنوان مش عشوائي: هو بصمة مفتاحك العام. EIP-55 بيضيف تحقق مجاني في شكل الأحرف.',
      '<b>Takeaway:</b> An address is not arbitrary: it is a digest of your public key. EIP-55 adds a free checksum in the letter case.'));

    render();
    st.onDraw(function () { render(); });
  }
});
