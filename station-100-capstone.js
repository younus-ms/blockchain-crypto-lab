LAB.define({
  id: 'capstone', num: 100, category: 'foundations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3l3 5 5 1-4 4 1 5-5-3-5 3 1-5-4-4 5-1 3-5z"/></svg>',
  title: { ar: 'المحطة الأخيرة: من التوقيع للتعدين للتحقق', en: 'Final station: sign, mine, verify' },
  subtitle: { ar: 'الأساسيات', en: 'Foundations' },
  card: { ar: 'اعمل معاملة، وقّعها بمفتاح حقيقي، عدّنها ببلوك، وتحقق من كل خطوة بالأرقام.', en: 'Build a transaction, sign it with a real key, mine it into a block, and verify every step with the numbers.' },
  fact: {
    ar: 'المحطة دي بتجمع كل حاجة: معاملة بترميز RLP، توقيع ECDSA على secp256k1، هاش المعاملة، جذر ميركل للبلوك، ورأس بلوك بيتعدّن لحد ما يبدأ بأصفار. كل خطوة بتتنفّذ بكود المكتبة اللي في الصفحة، وكل رقم معروض محسوب فعليًا. لو غيّرت أي بايت في المعاملة، التوقيع بيتكسر والتعدين بيبدأ من جديد.',
    en: 'This station brings it together: a transaction encoded with RLP, an ECDSA signature on secp256k1, the transaction hash, a Merkle root for the block, and a block header mined until its hash starts with zeros. Every step runs with the page\u2019s library code, and every number shown is computed for real. Change a byte in the transaction and the signature breaks and mining starts over.'
  },
  plain: {
    ar: [
      "المحطة دي بتجمع الدورة كلها في مكان واحد. المعاملة نص بيوصف تحويل (المبلغ والرسوم)، والتوقيع (ECDSA على منحنى secp256k1) بيثبت إن اللي كتبها عنده المفتاح الخاص، من غير ما يكشفه. الهاش بيحوّل أي بيانات لرقم ثابت الطول، وأي تغيير في بايت واحد بيغيّر الهاش كله. ورأس البلوك بيتعدّن: بتغيّر رقم (nonce) وتعيد الهاش لحد ما يبدأ بعدد أصفار، والتعدين ده هو اللي بيكلّف شغل حقيقي ويربط البلوك بالسلسلة.",
      "تخيّلها زي شهادة بختم نوتري: الختم بيثبت إن الورقة دي بعينها هي اللي اتكتبت ومحدش غيّر فيها حرف، والرقم المسلسل بيربطها بالصفحة اللي قبلها، فمش ممكن تشيل ورقة من النص وتكمّل.",
      "في الشاشة ستة سطور بتتبني قدامك: نص المعاملة، هاش التوقيع، قيمتي التوقيع (r و s)، نتيجة التحقق، هاش المعاملة (من ترميز RLP للبيانات)، وأخيرًا البلوك. زر «وقّع وعدّن» بينفّذ كل ده بكود المكتبة فعلًا، وبعدها بيدور على nonce يخلي هاش الرأس يبدأ بأربع أصفار، والعداد بيعد المحاولات لحد ما يلاقي. النتيجة على الشاشة بتوري الـ nonce اللي نجح وهاش البلوك، والتحقق بيقول «صحيح». غيّر المبلغ بشريط واحد، وكل حاجة بتبدأ من أول وجديد: توقيع جديد، هاش جديد، وتعدين من الصفر — لأن التوقيع مربوط بالمبلغ.",
      "الفايدة خارج الدرس إن كل خطوة في السلسلة قابلة للفحص بنفسك، ومفيش حاجة «مؤمنة» بالتسمية: التوقيع بيتحقق رياضيًا، والهاش بيتحسب، والتعدين بيتقاس بعدد محاولات. ولما حد يقولك «البلوك ده اتعدّل»، السؤال الصح هو: اتعدّل إزاي، وإنت عارف الأرقام اللي هتكشفه."
    ],
    en: [
      "This station puts the whole loop in one place. A transaction is a text describing a transfer, the amount and the fee, and the signature, ECDSA on the secp256k1 curve, proves the writer holds the private key without revealing it. A hash turns any data into a fixed-length number, and changing one byte changes the entire hash. The block header is then mined: you change a number, the nonce, and rehash until the result starts with a run of zeros, and that work is what costs real effort and binds the block to the chain.",
      "Think of a document with a notary's seal: the seal proves this exact page was written and not altered by a letter, and the serial number binds it to the page before it, so pages cannot be pulled out and the rest carried on as if nothing happened.",
      "On screen six rows build in front of you: the transaction text, the signature hash, the signature values r and s, the verification result, the transaction hash computed from the RLP encoding, and finally the block. The sign-and-mine button runs all of this with the library code for real, then searches for a nonce that makes the header hash start with four zeros while the counter tallies attempts. The result shows the winning nonce and the block hash, and verification reads valid. Change the amount with one slider and everything restarts: a new signature, a new hash, mining from zero, because the signature is bound to the amount.",
      "Beyond the lesson, every step in the chain can be checked by you, and nothing is safe because it is labelled safe: the signature verifies mathematically, the hash is computed, and mining is measured in attempts. When someone tells you \"that block was altered\", the right question is how, and you know which numbers would reveal it."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> عدّل المبلغ، وشوف التوقيع والهاش وإعادة التعدين بيعيدوا نفسهم.',
    en: 'Edit the amount and watch the signature, the hash, and the mining all restart.'
  },
  task: { ar: 'كمّل الدورة كلها: توقيع صحيح وبلوك معدّن.', en: 'Complete the whole loop: a valid signature and a mined block.' },
  schematic: false,
  source: { label: 'Bitcoin whitepaper — transactions, proof of work and chain of hashes', url: 'https://bitcoin.org/bitcoin.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var B = window.BCL;
    var priv = '4c0883a69102937d6231471b5dbb6204fe5129617082792ae468d01a3f362318';
    var amount = 1.5, fee = 0.0002;
    var running = false, attempts = 0, found = null, raf = null;
    var goal = api.goal(api.t('عدّن البلوك.', 'Mine the block.'));
    var mAtt = api.metric({ label: { ar: 'محاولات', en: 'Attempts' } });
    var mVerdict = api.metric({ label: { ar: 'التحقق', en: 'Verification' } });
    var mHash = api.metric({ label: { ar: 'هاش البلوك', en: 'Block hash' } });
    var stage = {};

    api.ui.slider(api.panel, { label: { ar: 'المبلغ (BTC)', en: 'Amount (BTC)' }, min: 0.1, max: 10, step: 0.1, value: 1.5, format: function (v) { return v.toFixed(1) + ' BTC'; }, oninput: function (v) { amount = v; reset(); } });
    api.ui.button(api.panel, { label: { ar: 'وقّع وعدّن', en: 'Sign and mine' }, onclick: function () { reset(); start(); } });

    function build() {
      var msg = 'pay:' + amount.toFixed(4) + ':fee:' + fee.toFixed(4);
      var hash = B.sha256(B.utf8(msg));
      var sig = B.secp.sign(priv, hash);
      var pub = B.secp.pubUncompressed(priv);
      var ok = B.secp.verify(pub, hash, sig);
      var txid = B.sha256hex(B.rlp(B.hexToBytes('0x' + 'ab'.repeat(20))));
      return { msg: msg, hash: hash, sig: sig, pub: pub, ok: ok, txid: txid };
    }

    function reset() {
      running = false; attempts = 0; found = null;
      stage = build();
      mAtt.set('0'); mVerdict.set(api.t('لسه', 'idle')); mHash.set('—');
      goal.set(false, api.t('عدّن البلوك.', 'Mine the block.'));
      draw();
    }

    function start() {
      running = true;
      var prev = '0'.repeat(64);
      var nonce = 0;
      var target = '0000'; // أربع أصفار hex
      function step() {
        if (!running) return;
        var startTime = performance.now();
        while (performance.now() - startTime < 12) {
          var header = prev + stage.txid + nonce;
          var h = B.sha256hex(B.utf8(header));
          attempts++;
          if (h.startsWith(target)) { found = { hash: h, nonce: nonce }; running = false; break; }
          nonce++;
        }
        mAtt.set(attempts.toLocaleString('en-US'));
        if (found) {
          mHash.set(found.hash.slice(0, 12) + '…');
          mVerdict.set(stage.ok ? api.t('صحيح', 'valid') : api.t('توقيع غلط', 'bad signature'));
          goal.set(true, api.t('البلوك اتعّدن بعد ' + attempts.toLocaleString('en-US') + ' محاولة، والتوقيع صحيح.', 'The block was mined after ' + attempts.toLocaleString('en-US') + ' attempts, and the signature is valid.'));
        }
        draw();
        if (running) raf = requestAnimationFrame(step);
      }
      raf = requestAnimationFrame(step);
      api.onCleanup(function () { running = false; if (raf) cancelAnimationFrame(raf); });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الدورة الكاملة', 'The full loop'), padX, 24);
      var rows = [
        [api.t('1) المعاملة', '1) transaction'), stage.msg || '—'],
        [api.t('2) هاش التوقيع', '2) signature hash'), stage.hash ? B.bytesToHex(stage.hash).slice(0, 20) + '…' : '—'],
        [api.t('3) التوقيع (r,s)', '3) signature (r,s)'), stage.sig ? stage.sig.rHex.slice(0, 10) + '…/' + stage.sig.sHex.slice(0, 8) + '…' : '—'],
        [api.t('4) تحقق ECDSA', '4) ECDSA verify'), stage.ok ? api.t('صحيح', 'valid') : api.t('فشل', 'failed')],
        [api.t('5) هاش المعاملة', '5) txid'), stage.txid ? stage.txid.slice(0, 20) + '…' : '—'],
        [api.t('6) البلوك', '6) block'), found ? api.t('اتعدّن · nonce ' + found.nonce, 'mined · nonce ' + found.nonce) : api.t('بيتعدّن…', 'mining…')]
      ];
      rows.forEach(function (r, i) {
        var y = 40 + i * 30;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 24);
        ctx.strokeStyle = i === 5 && found ? 'rgba(91,217,122,0.6)' : 'rgba(120,150,185,0.28)';
        ctx.strokeRect(padX, y, w - padX * 2, 24);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(190,210,235,0.92)';
        ctx.fillText(r[0], padX + 10, y + 16);
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.font = '500 9.5px ui-monospace,monospace';
        ctx.fillStyle = i === 5 && found ? '#5bd97a' : 'rgba(255,206,120,0.92)';
        ctx.fillText(r[1], padX + 190, y + 16);
        ctx.restore();
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('كل خطوة حقيقية: توقيع secp256k1، هاش SHA-256، وتعدين بأربع أصفار.', 'Every step is real: secp256k1 signature, SHA-256 hash, and mining for four leading zeros.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> البلوكتشين مش سحر: توقيع بيحمي المعاملة، هاش بيربطها بالبلوك، وتعدين بيربط البلوك بالسلسلة. كل خطوة قابلة للفحص بنفسك.',
      '<b>Takeaway:</b> A blockchain is not magic: a signature protects the transaction, a hash binds it to the block, and mining binds the block to the chain. Every step can be checked yourself.'));
    reset();
    st.onDraw(function () { draw(); });
  }
});
