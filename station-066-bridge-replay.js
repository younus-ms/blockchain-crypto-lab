LAB.define({
  id: 'bridge-replay', num: 66, category: 'scaling',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 17c4-10 14-10 18 0"/><path d="M3 17v3M21 17v3"/></svg>',
  title: { ar: 'الكوبري: توقيع واحد مرتين', en: 'Bridge: one signature, two mints' },
  subtitle: { ar: 'الجسور', en: 'Bridges' },
  card: { ar: 'الكوبري بيصك عملة على الشبكة التانية لما يشوف توقيع. لو مفيش سجل للعمليات المنفّذة، نفس التوقيع بيشتغل مرتين.', en: 'A bridge mints on the other chain when it sees a signature. Without a record of executed transfers, the same signature works twice.' },
  fact: {
    ar: 'الجسور بتخزّن الأصل على شبكة وتصك نسخة على التانية. الصك بيتم بعد التحقق من توقيع أو حدث. لو التحقق مافيهوش سجل (nonce أو hash للعملية)، المهاجم بيعيد نفس الرسالة والموقع بيصك تاني. ده مش خيال: كذا كوبري اتسرق بنفس الفكرة. الحساب هنا حقيقي: توقيع ECDSA على secp256k1 بيتحقق منه بكود المكتبة، والسجل بيتمنع التكرار.',
    en: 'A bridge locks an asset on one chain and mints a copy on another. The mint happens after checking a signature or an event. If the check keeps no record (a nonce or the operation hash), an attacker replays the same message and the contract mints again. This is not hypothetical: several bridges were drained this way. The computation here is real: an ECDSA signature on secp256k1 verified with the library code, and a ledger that blocks replays.'
  },
  plain: {
    ar: [
      "الكوبري بيشتغل كده: بتحط عملة على شبكة (بتتقفل)، والكوبري بيصك نسخة منها على الشبكة التانية. الصك بيحصل بعد ما الكوبري يشوف دليل: توقيع من موقّع، أو حدث من العقد المقفول. المشكلة الكلاسيكية إن الدليل ده ممكن يتقدّم أكتر من مرة، لأن التوقيع نفسه صحيح في كل مرة — التوقيع بيثبت مين قال الكلام، مش إن الكلام جديد.",
      "تخيّلها زي إيصال بنكي: لو صرفت نفس الإيصال مرتين والصراف مش بيعمل علامة عليه، هياخدك بجد. العلامة (السجل) هي الفرق بين إيصال وإيصال قابل للتكرار.",
      "في الشاشة رسالة موقّعة واحدة: «اصك 100 لعنوان معيّن برقم عملية 7»، وتوقيع ECDSA حقيقي بيتحقق منه بكود المكتبة. المفتاح «سجل العمليات» بيحدد إذا الكوبري بيتذكر العمليات اللي اتنفّذت ولا لأ. لو مطفي: كل ضغطة على «أعد إرسال الرسالة» بتصك 100 تاني، والمعروض بيبقى 200 و300 والمقفول على L1 لسه 100 — فرق بدون غطاء. لو مفعّل: المحاولة التانية بترفض برسالة «العملية اتنفّذت قبل كده»، والمعروض بيفضل 100.",
      "الفايدة خارج الدرس إن ده مش درس نظري: كذا كوبري اتسرق بنفس الفكرة، والخسائر بمليارات. القاعدة العملية إن كل عملية لازم يكون لها معرّف فريد يتسجل قبل التنفيذ، وإن التوقيع لوحده مش كفاية."
    ],
    en: [
      "A bridge works like this: an asset is locked on one chain and the bridge mints a copy on another. The mint happens once the bridge sees evidence: a signature from a signer, or an event from the locking contract. The classic failure is that this evidence can be presented more than once, because the signature is valid every time. A signature proves who said something, not that the statement is new.",
      "Think of a bank receipt. Cash the same receipt twice while the clerk makes no mark on it and you will be paid twice. The mark, the ledger, is the difference between a receipt and a repeatable one.",
      "On screen there is a single signed message, \"mint 100 to a given address with operation id 7\", and a real ECDSA signature verified with the library code. The \"operation ledger\" switch decides whether the bridge remembers executed operations. With it off, every press of \"replay the message\" mints another 100, so supply reads 200, then 300, while only 100 is locked on L1: a shortfall with no backing. With it on, the second attempt is rejected as already executed and supply stays at 100.",
      "Beyond the lesson this is no theoretical exercise. Several bridges were drained exactly this way, at costs in the billions. The practical rule is that every operation needs a unique id recorded before it executes, and a signature alone is not enough."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اعمل صك مرتين بنفس الرسالة من غير سجل، بعدين فعّل السجل وشوف الرفض.',
    en: 'Mint twice with the same message and no ledger, then enable the ledger and watch the second one fail.'
  },
  task: { ar: 'اصك نفس التحويل مرتين بتوقيع واحد.', en: 'Mint the same transfer twice with one signature.' },
  schematic: false,
  source: { label: 'Ethereum.org — bridge risks and replay protection', url: 'https://ethereum.org/en/developers/docs/bridges/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var guard = false;
    var goal = api.goal(api.t('اصك مرتين.', 'Mint twice.'));
    var mSupply = api.metric({ label: { ar: 'المعروض على L2', en: 'L2 supply' }, unit: 'wBTC' });
    var mTries = api.metric({ label: { ar: 'محاولات', en: 'Attempts' } });
    var mRes = api.metric({ label: { ar: 'آخر محاولة', en: 'Last attempt' } });
    var log = [];

    api.ui.toggle(api.panel, { label: { ar: 'سجل العمليات (منع التكرار)', en: 'Operation ledger (replay guard)' }, value: false, onLabel: { ar: 'مفعّل', en: 'on' }, offLabel: { ar: 'مطفي', en: 'off' }, onchange: function (v) { guard = v; reset(); } });
    api.ui.button(api.panel, { label: { ar: 'أعد إرسال الرسالة', en: 'Replay the message' }, onclick: function () { attempt(); } });
    api.ui.button(api.panel, { label: { ar: 'ابدأ من جديد', en: 'Reset' }, onclick: function () { reset(); } });

    // مفتاح الموقّع (ثابت للعرض)
    var priv = '4c0883a69102937d6231471b5dbb6204fe5129617082792ae468d01a3f362318';
    var msg = 'mint:100:0x00000000000000000000000000000000000000aa:nonce:7';
    var msgHash = B.sha256(B.utf8(msg));
    var pub = B.secp.pubUncompressed(priv);
    var sig = B.secp.sign(priv, msgHash);
    var supply = 0, tries = 0, used = {};

    function reset() {
      supply = 0; tries = 0; used = {}; log = [];
      mSupply.set('0'); mTries.set('0'); mRes.set(api.t('لسه', 'idle'));
      goal.set(false, api.t('اصك مرتين.', 'Mint twice.'));
      render();
    }

    function attempt() {
      tries++;
      var okSig = B.secp.verify(pub, msgHash, sig);
      var key = B.sha256hex(B.utf8(msg));
      var replay = guard && used[key];
      if (!okSig) { log.push({ ok: false, t: api.t('توقيع غلط', 'bad signature') }); }
      else if (replay) { log.push({ ok: false, t: api.t('مرفوض: العملية اتنفّذت قبل كده', 'rejected: operation already executed') }); }
      else { used[key] = true; supply += 100; log.push({ ok: true, t: api.t('صك 100 wBTC', 'minted 100 wBTC') }); }
      mSupply.set(String(supply));
      mTries.set(String(tries));
      mRes.set(log[log.length - 1].ok ? api.t('نجح', 'ok') : api.t('رفض', 'reverted'));
      if (supply > 100) goal.set(true, api.t('المعروض بقى ' + supply + ' بتوقيع واحد بس.', 'Supply is now ' + supply + ' from a single signature.'));
      else goal.set(false, api.t('اصك مرتين.', 'Mint twice.'));
      render();
    }

    function render() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الرسالة الموقّعة (نفسها كل مرة)', 'The signed message (identical every time)'), padX, 24);
      ctx.save();
      ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.font = '500 10px ui-monospace,Menlo,monospace';
      ctx.fillStyle = 'rgba(200,220,240,0.95)';
      ctx.fillText(msg, padX, 44);
      ctx.fillStyle = 'rgba(255,206,120,0.95)';
      ctx.fillText('sig r=' + sig.rHex.slice(0, 20) + '… s=' + sig.sHex.slice(0, 16) + '…', padX, 62);
      ctx.restore();
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('سجل الصك', 'Mint log'), padX, 90);
      log.slice(-5).forEach(function (l, i) {
        var y = 102 + i * 26;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 20);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = l.ok ? '#9be8b4' : '#ef6472';
        ctx.fillText(l.t, padX + 10, y + 14);
      });
      // شريط المعروض مقابل المقفول
      var baseY = h - 40;
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.9)';
      ctx.fillText(api.t('المقفول على L1: 100 wBTC · المصكوك على L2: ' + supply, 'Locked on L1: 100 wBTC · minted on L2: ' + supply), padX, baseY);
      if (supply > 100) {
        ctx.fillStyle = '#ef6472';
        ctx.fillText(api.t('فرق ' + (supply - 100) + ' بدون غطاء', 'shortfall of ' + (supply - 100) + ' with no backing'), padX, baseY + 18);
      }
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> أي صك لازم يبقى له سجل ومعرّف فريد. التوقيع بيثبت مين قال الكلام، مش إن الكلام ده جديد.',
      '<b>Takeaway:</b> Every mint needs a ledger and a unique id. A signature proves who said it, not that it is new.'));
    reset();
    st.onDraw(function () { render(); });
  }
});
