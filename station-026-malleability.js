LAB.define({
  id: 'malleability', num: 26, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M12 13v8"/></svg>',
  title: { ar: 'قابلية التغيير: نفس التوقيع، شكلين', en: 'Malleability: one signature, two forms' },
  subtitle: { ar: 'التوقيعات', en: 'Signatures' },
  card: { ar: 'شوف كيف (r, s) و(r, n−s) بيعطوا توقيعين صالحين لنفس الرسالة، وليه low-S بيمنع ده.', en: 'See how (r, s) and (r, n−s) both verify for the same message, and why low-S closes it.' },
  fact: {
    ar: 'في ECDSA لو (r, s) توقيع صالح، فـ(r, n−s) كمان صالح لنفس الرسالة والمفتاح. ده معناه إن طرف تالت يقدر يغيّر بايتات التوقيع من غير ما يغيّر معناه — وبالتالي يغيّر txid المعاملة (زمن ما كان الـtxid بيُحسب على التوقيع). البيتكوين حلّتها بقاعدة low-S: التوقيع مقبول بس لو s ≤ n/2، فبقى فيه شكل واحد صالح. الحساب هنا حقيقي على منحنى secp256k1.',
    en: 'In ECDSA, if (r, s) is a valid signature then (r, n−s) is also valid for the same message and key. That let a third party alter signature bytes without changing their meaning, and therefore change a transaction\'s txid when the txid was computed over signatures. Bitcoin closed it with the low-S rule: accept only s ≤ n/2, so exactly one form is valid. The computation here is real secp256k1.'
  },
  plain: {
    ar: [
      "في ECDSA فيه تفصيلة رياضية غريبة: لو (r, s) توقيع صالح، فـ(r, n−s) كمان توقيع صالح لنفس الرسالة ونفس المفتاح، حيث n هو ترتيب المنحنى (عدد كبير ثابت). يعني التوقيع له «شكلين» بنفس المعنى. المشكلة القديمة إن طرف تالت يقدر ياخد معاملتك من الميمبول ويقلب s لـn−s، فتطلع معاملة صالحة بنفس المعنى لكن بايتات مختلفة — ولما كان الـtxid بيتحسب على البايتات دي، كانت المعاملة بتاخد هوية جديدة، وأي نظام بيتبّع الـtxid بيتلخبط.",
      "تخيّلها زي شيك مكتوب بتوقيع: حد يزوّد خط صغير في التوقيع من غير ما يغيّر معناه، فالصورة الضوئية للشيك تطلع مختلفة، والبنك يفتكرها شيك تاني.",
      "الحل بسيط: قاعدة low-S. التوقيع مقبول بس لو s أصغر من أو تساوي نص n. من الشكلين الصالحين، واحد بس بيعدّي القاعدة، فالتوقيع بقى له شكل واحد، ومحدش يقدر يغيّر بايتاته. في الشاشة: التوقيع الأصلي صالح دايمًا. لما تضغط «اقلب s»، البرنامج بيحسب n−s ويتحقق منه: بدون القاعدة، الشكل المقلوب كمان صالح (وده اللي كان بيسمح بالتحايل). مع القاعدة مفعّلة، الشكل المقلوب بيترفض. العدّادان بيوريك حالة كل شكل، والرسم بيوري قيمتي s وn−s جنب بعض.",
      "الفايدة خارج الدرس إن الثغرات مش لازم تكون في الفكرة الكبيرة: تفصيلة زي «فيه شكلين لنفس التوقيع» كانت كفاية تكسر أنظمة كاملة. والدرس العملي إن أي بروتوكول بيتعرّف على حاجة برقم محسوب من بايتات، لازم يضمن إن البايتات دي لها شكل واحد صالح."
    ],
    en: [
      "ECDSA contains an odd mathematical detail: if (r, s) is a valid signature, then (r, n−s) is also a valid signature for the same message and key, where n is the curve's order, a large fixed number. So a signature has two shapes with one meaning. The old problem was that a third party could take your transaction from the mempool and flip s to n−s, producing a valid transaction with the same meaning but different bytes. While the txid was computed over those bytes, the transaction acquired a new identity and anything tracking its txid lost the thread.",
      "Think of a signed cheque. Someone adds a small stroke to the signature without changing what it means, the photocopy of the cheque looks different, and the bank treats it as a different cheque.",
      "The fix is simple: the low-S rule. A signature is accepted only when s is at most half of n. Of the two valid shapes, only one passes, so the signature has a single form and nobody can alter its bytes. On screen the original signature is always valid. Press \"flip s\" and the program computes n−s and verifies it: without the rule the flipped shape is valid too, which is what allowed the trick; with the rule on, the flipped shape is rejected. The two counters show each shape's status and the drawing places s and n−s side by side.",
      "Beyond the lesson, vulnerabilities do not have to live in the big idea. A detail like \"the same signature has two shapes\" was enough to break whole systems, and the practical lesson is that any protocol identifying something by a number computed from bytes must guarantee those bytes have exactly one valid form."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اضغط «اقلب s» وشوف التحقق: بدون القاعدة التوقيع يعدّي، ومع low-S بيترفض.',
    en: '<b>Try this:</b> press "flip s": without the rule it verifies, with low-S it is rejected.'
  },
  schematic: false,
  source: { label: 'BIP-62 — Dealing with malleability (low-S rule)', url: 'https://github.com/bitcoin/bips/blob/master/bip-0062.mediawiki' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var B = window.BCL;
    var priv = B.bytesToHex(B.sha256('malleability demo'));
    var msg = 'send 5 coins to Bob';
    var flipped = false, enforceLowS = true;
    var mV1 = api.metric({ label: { ar: 'التوقيع الأصلي', en: 'Original' } });
    var mV2 = api.metric({ label: { ar: 'المقلوب', en: 'Flipped' } });
    var mRule = api.metric({ label: { ar: 'قاعدة low-S', en: 'low-S rule' } });

    api.ui.toggle(api.panel, { label: { ar: 'افرض low-S', en: 'Enforce low-S' }, value: true,
      onLabel: { ar: 'مفعّلة', en: 'on' }, offLabel: { ar: 'مطفية', en: 'off' },
      onchange: function (v) { enforceLowS = v; render(); } });
    api.ui.button(api.panel, { label: { ar: 'اقلب s', en: 'Flip s' }, onclick: function () { flipped = !flipped; render(); } });

    function render() {
      var hash = B.sha256(B.utf8(msg));
      var sig = B.secp.sign(priv, hash);
      var s = BigInt('0x' + sig.sHex);
      var N = B.secp.N;
      var sFlip = N - s;
      var flippedHex = sFlip.toString(16).padStart(64, '0');
      var okOrig = B.secp.verify(B.secp.pubCompressed(priv), hash, sig);
      var okFlip = B.secp.verify(B.secp.pubCompressed(priv), hash, { rHex: sig.rHex, sHex: flippedHex });
      var flipAllowed = okFlip && (!enforceLowS || sFlip <= N / 2n);
      mV1.set(okOrig ? api.t('صالح', 'valid') : api.t('مرفوض', 'rejected'));
      mV2.set(flipAllowed ? api.t('صالح', 'valid') : api.t('مرفوض', 'rejected'));
      mV2.tone(flipAllowed ? '#ef6472' : '#5bd97a');
      mRule.set(enforceLowS ? api.t('مفعّلة', 'on') : api.t('مطفية', 'off'));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 24;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('نفس الرسالة ونفس r، وs مختلف', 'same message, same r, different s'), padX, 20);
      ctx.font = '500 10px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = '#5bd97a';
      ctx.fillText('s      = ' + sig.sHex.slice(0, 32), padX, 48);
      ctx.fillText('        ' + sig.sHex.slice(32, 64), padX, 64);
      ctx.fillStyle = '#ef6472';
      ctx.fillText('n - s  = ' + flippedHex.slice(0, 32), padX, 92);
      ctx.fillText('        ' + flippedHex.slice(32, 64), padX, 108);
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillText(api.t('n = ' + N.toString(16).slice(0, 32) + '…', 'n = ' + N.toString(16).slice(0, 32) + '…'), padX, 134);
      ctx.fillStyle = enforceLowS ? '#5bd97a' : '#f7b23f';
      ctx.fillText(enforceLowS ? api.t('مع low-S: الشكل الأعلى من n/2 مرفوض، فالتوقيع له شكل واحد.', 'With low-S: the form above n/2 is rejected, so the signature has one shape.')
        : api.t('بدون low-S: الشكلان صالحان — طرف تالت يقدر يغيّر البايتات.', 'Without low-S: both forms verify — a third party can change the bytes.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> تفصيلة رياضية صغيرة (s مقابل n−s) كانت بتسمح بتغيير معاملات من غير إذن. قاعدة واحدة، سطر واحد، قفلت الثغرة.',
      '<b>Takeaway:</b> A small mathematical detail (s versus n−s) once let transactions be altered without permission. One rule, one line, closed it.'));

    render();
    st.onDraw(function () { render(); });
  }
});
