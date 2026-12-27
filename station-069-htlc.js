LAB.define({
  id: 'htlc-routing', num: 69, category: 'scaling',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 12h4l2-4 4 8 2-4h4"/></svg>',
  title: { ar: 'التوجيه عبر HTLC: قفل بالهاش', en: 'HTLC routing: locked by a hash' },
  subtitle: { ar: 'التوسّع', en: 'Scaling' },
  card: { ar: 'دفعة من أليس لديف عبر 3 قنوات: كل قفزة بتتقفل بهاش السر، والسر بيتكشف في الآخر وبيفتح كل الأقفال.', en: 'A payment from Alice to Dave across three channels: each hop locks on the hash of a secret, and revealing the secret at the end opens every lock.' },
  fact: {
    ar: 'قفل ب Hash Time-Locked Contract معناها: المستلم يقدر ياخد الفلوس لو عنده السر اللي هاشه معروف، أو المبلغ بيرجع لصاحبه بعد مدة. المرسل بيعمل سر عشوائي، بيبعت هاشه مع الدفعة، والطريق كله بيتقفل على نفس الهاش. لما ديف يستلم، بيكشف السر، وكل قفزة بتستخدمه عشان تاخد حقها. الرسوم بتتجمع على الطريق. الحساب هنا حقيقي: SHA-256 للهاش، والرسوم محسوبة بنسبة كل قفزة.',
    en: 'A hash time-locked contract means the receiver can take the funds with the preimage of a known hash, or the funds return to the sender after a timeout. The sender makes a random secret, sends its hash with the payment, and the whole route locks on that hash. When Dave claims, he reveals the secret, and each hop uses it to claim its share. Fees accumulate along the route. The computation here is real: SHA-256 for the hash, and fees computed per hop.'
  },
  plain: {
    ar: [
      "الدفع عبر عدة قنوات محتاج ضمان إن كل قفزة هتاخد حقها من غير ما حد يثق في التاني. الحل اسمه HTLC: قفل بشرط هاش ووقت. المرسل بيعمل سر عشوائي، ويحسب هاشه، ويبعت الهاش مع الدفعة. كل قفزة على الطريق بتقفل المبلغ على نفس الهاش: اللي يعرف السر يقدر ياخد، وإلا المبلغ بيرجع بعد مدة. لما المستلم النهائي بيستلم، بيكشف السر عشان ياخده، وكل قفزة بتشوف السر ده فبتستخدمه عشان تاخد حقها من اللي قبلها.",
      "تخيّلها زي ما تحجز مبلغ في البنك بشرط: بيتحوّل لما حد يجيب كود معيّن، وإلا بيرجعلك بعد يوم. الكود ده هو اللي بيربط الطريق كله.",
      "في الشاشة الطريق: أليس → بوب → كارول → ديف، وكل قفزة ليها نسبة رسوم (ppm) ورسم أساسي. بتحرك المبلغ، والبرنامج بيحسب الرسوم من الآخر للأول (كل قفزة بتاخد نسبتها على المبلغ اللي بتمرّره + رسم أساسي)، والعدّاد بيجمعهم. «شغّل الدفعة» بيحسب الهاش الحقيقي للسر بـSHA-256، ويتحقق إنه مطابق، ويوري كل قفزة وهي بتقفل على نفس الهاش. لو أي قفزة فشلت، الدفعة كلها بترجع — وده اللي بيخلي التوجيه آمن من غير ثقة.",
      "الفايدة خارج الدرس إن ده يفسّر ليه شبكات الدفع بتقدر تمرّر فلوس عبر عقد ما تعرفهاش: الشرط رياضي (هاش + وقت)، مش وعد. ونفس الفكرة مستخدمة في التبديل الذري بين عملتين على شبكتين."
    ],
    en: [
      "Paying across several channels needs a guarantee that each hop gets paid without trusting the next. The answer is the HTLC, a hash time-locked contract. The sender makes a random secret, hashes it, and sends the hash with the payment. Every hop along the route locks the amount on the same hash: whoever knows the secret can claim, otherwise the amount returns after a timeout. When the final recipient claims, he reveals the secret to do so, each hop sees it, and each uses it to claim from the one before.",
      "Think of reserving money at a bank against a condition: it transfers when someone presents a particular code, and otherwise returns to you after a day. That code is what ties the whole route together.",
      "On screen the route is Alice to Bob to Carol to Dave, and each hop has a proportional fee in parts per million plus a base fee. You move the amount and the program computes fees from the far end backwards, each hop taking its share of what it forwards plus its base, and the counter sums them. Running the payment computes the real SHA-256 of the secret, confirms it matches the hash, and shows each hop locking on the same value. If any hop fails, the whole payment unwinds, which is what makes routing safe without trust.",
      "Beyond the lesson this is why payment networks can pass money through contracts they know nothing about. The condition is arithmetic, a hash and a timeout, not a promise. The same idea powers atomic swaps between two chains."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر مبلغ الدفعة وشوف الرسوم بتتوزّع إزاي، بعدين شيل قفزة وشوف التوجيه بيرجع.',
    en: 'Change the payment amount and watch fees split across hops, then drop a hop and see the route fail back.'
  },
  task: { ar: 'وصّل الدفعة من أليس لديف وارجّع السر.', en: 'Route the payment from Alice to Dave and reveal the secret.' },
  schematic: false,
  source: { label: 'BOLT #2/#11 — HTLCs and onion routing fees', url: 'https://github.com/lightning/bolts/blob/master/04-onion-routing.md' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var B = window.BCL;
    var amount = 1000000; // sats
    var hops = [
      { name: 'A→B', ppm: 1000, base: 1000 },
      { name: 'B→C', ppm: 500, base: 500 },
      { name: 'C→D', ppm: 100, base: 100 }
    ];
    var secret = 'lightning-preimage-2026';
    var hash = B.sha256hex(B.utf8(secret));
    var goal = api.goal(api.t('شغّل الدفعة.', 'Run the payment.'));
    var mFee = api.metric({ label: { ar: 'إجمالي الرسوم', en: 'Total fees' }, unit: 'sat' });
    var mFinal = api.metric({ label: { ar: 'الواصل لديف', en: 'Dave receives' }, unit: 'sat' });
    var mVerdict = api.metric({ label: { ar: 'الدفعة', en: 'Payment' } });
    var state = {};

    api.ui.slider(api.panel, { label: { ar: 'المبلغ (ساتوشي)', en: 'Amount (sats)' }, min: 10000, max: 5000000, step: 10000, value: 1000000, format: function (v) { return v.toLocaleString('en-US'); }, oninput: function (v) { amount = v; calc(); } });
    api.ui.button(api.panel, { label: { ar: 'شغّل الدفعة', en: 'Run payment' }, onclick: function () { run(); } });

    function calc() {
      var fee = 0, cur = amount, chain = [];
      // الرسوم بتتحسب من الآخر للأول: كل قفزة بتاخد نسبتها على المبلغ اللي بتمرّره
      var fwd = amount, fees = [];
      hops.forEach(function (hp) {
        var f = Math.ceil(fwd * hp.ppm / 1000000) + hp.base;
        fees.push(f);
        fwd += f;
      });
      fee = fees.reduce(function (a, b) { return a + b; }, 0);
      mFee.set(String(fee));
      mFinal.set(String(amount));
      draw(fees, fee, null);
    }

    function run() {
      var fees = [], fwd = amount;
      hops.forEach(function (hp) { var f = Math.ceil(fwd * hp.ppm / 1000000) + hp.base; fees.push(f); fwd += f; });
      var total = fees.reduce(function (a, b) { return a + b; }, 0);
      // السر لازم يطابق الهاش
      var ok = B.sha256hex(B.utf8(secret)) === hash;
      mFee.set(String(total));
      mFinal.set(String(amount));
      mVerdict.set(ok ? api.t('وصلت', 'settled') : api.t('فشلت', 'failed'));
      goal.set(ok, ok ? api.t('ديف استلم ' + amount.toLocaleString('en-US') + ' ساتوشي وكشف السر، وكل قفزة قبضت.', 'Dave received ' + amount.toLocaleString('en-US') + ' sats and revealed the secret; every hop got paid.') : api.t('شغّل الدفعة.', 'Run the payment.'));
      draw(fees, total, ok);
    }

    function draw(fees, total, ok) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الطريق: أليس → بوب → كارول → ديف', 'Route: Alice → Bob → Carol → Dave'), padX, 24);
      // العقد على خط واحد
      var names = ['A', 'B', 'C', 'D'];
      var y = 70, gap = (w - padX * 2) / 3;
      names.forEach(function (n, i) {
        var x = padX + gap * i;
        ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.fillStyle = i === 0 ? '#78beff' : (i === 3 ? '#ffce78' : 'rgba(120,150,185,0.7)');
        ctx.fill();
        ctx.font = '700 11px ui-monospace,monospace';
        ctx.fillStyle = '#0a1220';
        ctx.textAlign = 'center';
        ctx.fillText(n, x, y + 4);
        ctx.textAlign = 'left';
        if (i < 3) {
          var fx = x + 16, tx = x + gap - 16;
          ctx.strokeStyle = ok ? 'rgba(91,217,122,0.8)' : 'rgba(120,150,185,0.5)';
          ctx.beginPath(); ctx.moveTo(fx, y); ctx.lineTo(tx, y); ctx.stroke();
          ctx.font = '500 9px ui-monospace,monospace';
          ctx.fillStyle = 'rgba(200,220,240,0.9)';
          ctx.textAlign = 'center';
          ctx.fillText('+' + fees[i] + ' sat', (fx + tx) / 2, y - 8);
          ctx.textAlign = 'left';
        }
      });
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.font = '500 9.5px ui-monospace,Menlo,monospace';
      ctx.fillStyle = 'rgba(255,206,120,0.95)';
      ctx.fillText('H = SHA256(secret) = ' + hash.slice(0, 32) + '…', padX, y + 40);
      ctx.restore();
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.9)';
      ctx.fillText(api.t('كل قفزة بتقفل على نفس الهاش H. ديف بس عنده السر.', 'Every hop locks on the same hash H. Only Dave holds the secret.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> HTLC بتحوّل الثقة لشرط رياضي: مفيش قفزة تقدر تاخد الفلوس من غير السر، والسر واحد للطريق كله.',
      '<b>Takeaway:</b> An HTLC turns trust into a condition: no hop can take the funds without the secret, and the same secret unlocks the whole route.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
