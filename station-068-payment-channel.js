LAB.define({
  id: 'payment-channel', num: 68, category: 'scaling',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8h16M4 16h16"/><circle cx="9" cy="8" r="2"/><circle cx="15" cy="16" r="2"/></svg>',
  title: { ar: 'قناة دفع: تحديثات بره السلسلة', en: 'Payment channel: updates off-chain' },
  subtitle: { ar: 'التوسّع', en: 'Scaling' },
  card: { ar: 'افتح قناة، بدّل الأرصدة بره السلسلة بتوقيعات، واقفل بالحالة الأخيرة. جرّب تقدّم حالة قديمة.', en: 'Open a channel, swap balances off-chain with signatures, and close on the latest state. Try submitting an old state.' },
  fact: {
    ar: 'القناة بتقفل مبلغ على السلسلة مرة واحدة، وبعدها الطرفان بيتبادلوا حالات موقّعة (كل حالة فيها رقم إصدار). أي حالة ممكن تنشر على السلسلة، لكن العقد بيفضّل صاحب أعلى إصدار. ده بيخلي الدفع فوري ورخيص، والخطر هو إن حد ينشر حالة قديمة، وده بيتمنع بالإصدار أو بغرامة. الحساب هنا حقيقي: توقيع ECDSA على كل حالة، والعقد بيقارن الإصدارات.',
    en: 'A channel locks funds on-chain once, then the two sides exchange signed states, each carrying a version number. Either state can be published, but the contract accepts the highest version. That makes payments instant and cheap; the risk is someone publishing an old state, which the version number or a penalty prevents. The computation here is real: an ECDSA signature per state, and the contract comparing versions.'
  },
  plain: {
    ar: [
      "قناة الدفع بتحل مشكلة الرسوم والسرعة بطريقة مختلفة عن الرول أب: بتقفل مبلغ على السلسلة مرة واحدة (مثلًا 1 بيتكوين بين أليس وبوب)، وبعدها الطرفان بيتبادلوا «حالات» موقّعة بره السلسلة: كل حالة فيها توزيع الأرصدة ورقم إصدار. الدفع بيبقى فوري ومجاني تقريبًا، لأن اللي بيتغيّر هو رقم في ورقة موقّعة، مش معاملة على الشبكة.",
      "تخيّلها زي حساب مفتوح في قهوة: كل مرة تطلب بيكتبلك على الورقة، وفي الآخر بتتحاسب مرة واحدة. الطلبات نفسها مش بتحصل في البنك، الحساب النهائي بس.",
      "في الشاشة القناة بتبدأ بـ1 بيتكوين لأليس وصفر لبوب. كل ضغطة على «دفعة 0.1» بتعمل حالة جديدة موقّعة من الطرفين برقم إصدار أعلى. المنزلق بيختار الحالة اللي هتقفل بيها، والبرنامج بيتحقق من توقيعي الطرفين، وبيقبل الإغلاق بس لو الإصدار أكبر من أو يساوي آخر إصدار. جرّب تقفل بحالة قديمة: الإغلاق بيرفض، والأرصدة بتفضل زي آخر حالة — وده اللي بيمنع الغش.",
      "الفايدة خارج الدرس إن ده نموذج «السلسلة كمرجع نهائي، مش لكل خطوة»: مئات المدفوعات بتتحول لمعاملتين. والخطر الحقيقي إن حد ينشر حالة قديمة، وده بيتمنع برقم الإصدار أو بغرامة، ومحتاج حد متصل يراقب — وده موضوع المحطة اللي بعدها."
    ],
    en: [
      "A payment channel solves fees and speed differently from a rollup. It locks an amount on-chain once, say one bitcoin between Alice and Bob, and afterwards the two sides exchange signed states off-chain, each state carrying a balance split and a version number. Payments become instant and nearly free, because what changes is a number on a signed sheet rather than a transaction on the network.",
      "Think of a tab at a café. Each order is written on the sheet, and you settle once at the end. The orders never reach the bank, only the final account does.",
      "On screen the channel starts with one bitcoin for Alice and none for Bob. Each press of \"pay 0.1\" produces a new state signed by both parties with a higher version. The slider chooses which state to close with, the program verifies both signatures, and it accepts the close only if that state's version is at least the latest. Try closing on an old state and the close is rejected while balances stay at the latest state, which is what stops the cheat.",
      "Beyond the lesson this is the model of \"the chain as final reference, not for every step\": hundreds of payments become two transactions. The real risk is someone publishing an old state, prevented by the version number or by a penalty, and it needs someone online watching, which is the next station."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اقفل بالحالة الأخيرة، بعدين اقفل بحالة قديمة وشوف الرفض.',
    en: 'Close on the latest state, then try closing on an old one and watch it fail.'
  },
  task: { ar: 'اقفل القناة بالحالة الصح.', en: 'Close the channel on the correct state.' },
  schematic: false,
  source: { label: 'Bitcoin Lightning Network — payment channels and commitment transactions', url: 'https://docs.lightning.engineering/the-lightning-network/payment-lifecycle' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var B = window.BCL;
    var keyA = '1111111111111111111111111111111111111111111111111111111111111111';
    var keyB = '2222222222222222222222222222222222222222222222222222222222222222';
    var pubA = B.secp.pubUncompressed(keyA), pubB = B.secp.pubUncompressed(keyB);
    var states = [], latest = 0, closed = null;
    var goal = api.goal(api.t('اقفل بالحالة الأخيرة.', 'Close on the latest state.'));
    var mBalA = api.metric({ label: { ar: 'رصيد أليس', en: 'Alice' }, unit: 'BTC' });
    var mBalB = api.metric({ label: { ar: 'رصيد بوب', en: 'Bob' }, unit: 'BTC' });
    var mVer = api.metric({ label: { ar: 'الإصدار', en: 'Version' } });

    api.ui.button(api.panel, { label: { ar: 'دفعة 0.1 BTC من أليس لبوب', en: 'Pay 0.1 BTC Alice → Bob' }, onclick: function () { pay(); } });
    var closeWith = 0;
    var closeSlider = api.ui.slider(api.panel, { label: { ar: 'الحالة اللي هتقفل بيها', en: 'State to close with' }, min: 0, max: 0, step: 1, value: 0, oninput: function (v) { closeWith = v; } });
    api.ui.button(api.panel, { label: { ar: 'اقفل القناة', en: 'Close channel' }, onclick: function () { close(); } });
    api.ui.button(api.panel, { label: { ar: 'ابدأ من جديد', en: 'Reset' }, onclick: function () { reset(); } });

    function reset() {
      states = [{ v: 0, a: 1.0, b: 0.0 }]; latest = 0; closed = null; closeWith = 0;
      states.forEach(function (s) { s.sigA = B.secp.sign(keyA, B.sha256(B.utf8(stateMsg(s)))); s.sigB = B.secp.sign(keyB, B.sha256(B.utf8(stateMsg(s)))); });
      mBalA.set('1.000'); mBalB.set('0.000'); mVer.set('0');
      if (closeSlider) { closeSlider.input.max = 0; closeSlider.set(0); }
      goal.set(false, api.t('اقفل بالحالة الأخيرة.', 'Close on the latest state.'));
      draw();
    }
    function stateMsg(s) { return 'channel:0xabc|v:' + s.v + '|a:' + s.a.toFixed(4) + '|b:' + s.b.toFixed(4); }
    function pay() {
      var last = states[states.length - 1];
      if (last.a < 0.1) return;
      var s = { v: last.v + 1, a: +(last.a - 0.1).toFixed(4), b: +(last.b + 0.1).toFixed(4) };
      s.sigA = B.secp.sign(keyA, B.sha256(B.utf8(stateMsg(s))));
      s.sigB = B.secp.sign(keyB, B.sha256(B.utf8(stateMsg(s))));
      states.push(s); latest = s.v;
      mBalA.set(s.a.toFixed(3)); mBalB.set(s.b.toFixed(3)); mVer.set(String(s.v));
      closeSlider.input.max = latest; closeSlider.set(latest); closeWith = latest;
      draw();
    }
    function close() {
      var s = states[closeWith] || states[0];
      var okA = B.secp.verify(pubA, B.sha256(B.utf8(stateMsg(s))), s.sigA);
      var okB = B.secp.verify(pubB, B.sha256(B.utf8(stateMsg(s))), s.sigB);
      var valid = okA && okB && s.v >= latest;
      closed = { v: s.v, ok: valid, a: s.a, b: s.b };
      mBalA.set(valid ? s.a.toFixed(3) : states[latest].a.toFixed(3));
      mBalB.set(valid ? s.b.toFixed(3) : states[latest].b.toFixed(3));
      goal.set(valid, valid ? api.t('القناة اتقفلت على الإصدار ' + s.v + '.', 'Channel closed on version ' + s.v + '.') : api.t('مرفوض: الإصدار ' + s.v + ' أقدم من ' + latest + '.', 'Rejected: version ' + s.v + ' is older than ' + latest + '.'));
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
      ctx.fillText(api.t('حالات القناة الموقّعة', 'Signed channel states'), padX, 24);
      states.slice(-4).forEach(function (s, i) {
        var y = 42 + i * 34;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 26);
        ctx.strokeStyle = s.v === latest ? 'rgba(91,217,122,0.6)' : 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 26);
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.font = '500 10px ui-monospace,Menlo,monospace';
        ctx.fillStyle = 'rgba(200,220,240,0.95)';
        ctx.fillText('v' + s.v + '  alice ' + s.a.toFixed(2) + '  bob ' + s.b.toFixed(2) + '  sigs 2/2', padX + 10, y + 17);
        ctx.restore();
      });
      var baseY = h - 46, maxB = h - 150;
      [[api.t('أليس', 'Alice'), closed && closed.ok ? closed.a : states[latest].a, '#78beff'], [api.t('بوب', 'Bob'), closed && closed.ok ? closed.b : states[latest].b, '#ffce78']].forEach(function (b, i) {
        var bh = Math.max(3, b[1] / 1.0 * maxB);
        var x = padX + 60 + i * 180;
        ctx.fillStyle = b[2]; ctx.globalAlpha = 0.8;
        ctx.fillRect(x, baseY - bh, 90, bh);
        ctx.globalAlpha = 1;
        ctx.font = '600 10px ui-monospace,monospace';
        ctx.fillStyle = '#cfe0f5';
        ctx.fillText(b[1].toFixed(3) + ' BTC', x, baseY - bh - 6);
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(b[0], x, baseY + 14);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.9)';
      ctx.fillText(api.t('آخر إصدار: ' + latest + ' · الحالات كلها موقّعة من الطرفين', 'Latest version: ' + latest + ' · every state signed by both sides'), padX + 380, baseY + 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القناة بتحوّل مئات المدفوعات لمعاملتين على السلسلة، بس الشرط إن كل حالة موقّعة، والإصدار هو اللي بيمنع إعادة الحالة القديمة.',
      '<b>Takeaway:</b> A channel turns hundreds of payments into two on-chain transactions, provided every state is signed and the version number is what blocks an old state from being replayed.'));
    reset();
    st.onDraw(function () { draw(); });
  }
});
