LAB.define({
  id: 'utxo', num: 21, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="7" cy="12" r="3.5"/><circle cx="17" cy="12" r="3.5"/><path d="M10.5 12h3"/></svg>',
  title: { ar: 'نموذج UTXO: محفظتك كومة عملات', en: 'The UTXO model: your wallet is a pile of coins' },
  subtitle: { ar: 'UTXO', en: 'UTXO' },
  card: { ar: 'اختار عملات عشان تدفع مبلغ، وشوف الباقي بيرجع كعملة جديدة. مفيش «رصيد» في البروتوكول.', en: 'Pick coins to pay an amount and watch the change come back as a new coin. There is no "balance" in the protocol.' },
  fact: {
    ar: 'في البيتكوين مفيش حساب برصيد: فيه مخرجات معاملات غير مصروفة (UTXO). لما تدفع، بتختار مخرجات تكفي المبلغ، وبتعمل مخرجات جديدة: واحد للدافع وواحد للباقي (change). الرصيد اللي بتشوفه في المحفظة = مجموع المخرجات اللي مفاتيحها معاك. الحساب هنا حقيقي على مجموعة عملات ثابتة، مع رسم للمدخلات والمخرجات.',
    en: 'Bitcoin has no account with a balance: it has unspent transaction outputs (UTXOs). To pay, you select outputs that cover the amount and create new outputs: one to the payee, one back to yourself as change. The "balance" a wallet shows is the sum of outputs whose keys you hold. The arithmetic here runs on a fixed coin set, drawn as inputs and outputs.'
  },
  plain: {
    ar: [
      "البيتكوين مفيها حاجة اسمها «رصيد حساب» زي البنك. اللي موجود «مخرجات معاملات غير مصروفة» (UTXO): كل عملة عبارة عن مبلغ اتسجّل في معاملة قديمة ولسه ما اتصرفش. لما تحب تدفع، المحفظة بتختار عملات من عندك تكفي المبلغ، وبتعمل معاملة جديدة مخرجاتها: مبلغ للمستلم، ومبلغ باقي (change) بيرجع لعنوانك. المحفظة اللي بتقولك «رصيدك 8» هي ببساطة بتجمع عملاتك.",
      "تخيّلها زي الدفع بالكاش في السوق: إنت ما بتخصمش من رصيد في دفتر، بتدّي ورقة من جيبك وتاخد الباقي ورق. لو الورقة كبيرة، الباقي بيرجع لك كأنه ورقة جديدة، ومش ممكن ترجّع نص الورقة اللي دفعتها.",
      "في الشاشة خمس عملات: 5 و2 و0.5 و0.25 و0.1 بيتكوين. بتختار المبلغ بالمنزلق، وبتفعّل العملات اللي عايز تستخدمها، والبرنامج بيجمعهم ويحسب: الباقي = مجموع المدخلات − المبلغ − الرسوم. الرسوم هنا ثابتة 0.0005 بيتكوين، وبتتخصم من المدخلات، والباقي بيظهر كمخرج جديد باسمك. لو المدخلات ما كفتش، العدّاد بيقولك ناقص كام بالظبط. والرسم بيوري المدخلات فوق والمخرجات تحت، عشان تشوف إن المبلغ اللي رايح للمستلم والباقي الاتنين مخرجات جديدة.",
      "الفايدة خارج الدرس إن خصوصية البيتكوين مرتبطة بالشكل ده: عنوانك اللي بيستلم الباقي بيتربط بيك، والرسوم بتتحسب بحجم المدخلات والمخرجات مش بقيمة المبلغ. وده يفسّر ليه المحافظ بتفضّل عملات معينة عند الدفع."
    ],
    en: [
      "Bitcoin has no account balance the way a bank does. What exists is the unspent transaction output, or UTXO: each coin is an amount recorded in an earlier transaction that has not been spent yet. To pay, your wallet selects coins of yours that cover the amount and builds a new transaction whose outputs are a payment to the recipient and a change amount back to an address you control. When your wallet shows a balance of eight, it is simply adding up your coins.",
      "Think of paying cash at a market. You do not debit a ledger; you hand over a note and take change in notes. If the note is large, the change comes back to you as a new note, and you cannot hand over half of the note you just spent.",
      "The screen holds five coins: 5, 2, 0.5, 0.25 and 0.1 bitcoin. You set the amount with the slider and switch coins on, and the program sums them and computes change as inputs minus amount minus fee. The fee here is a fixed 0.0005 bitcoin, taken out of the inputs, and the remainder appears as a new output addressed to you. If the inputs do not cover the amount, the counter tells you exactly how short you are. The drawing puts inputs above and outputs below, so you can see that the payment and the change are both new outputs.",
      "Outside the classroom, Bitcoin's privacy follows from this shape. The address that receives your change gets linked to you, and the fee depends on the number of inputs and outputs rather than the amount you are paying. That is why wallets are fussy about which coins they spend."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اختار عملة كبيرة وشوف الباقي بيرجع لك؛ بعدين اختار عملات صغيرة بالظبط وشوف مفيش باقي.',
    en: '<b>Try this:</b> pick one large coin and watch the change come back; then pick small coins that add up exactly and no change is needed.'
  },
  schematic: false,
  source: { label: 'Bitcoin Developer Guide — UTXO model and change outputs', url: 'https://developer.bitcoin.org/devguide/transactions.html' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var coins = [
      { id: 'c1', v: 5, picked: false }, { id: 'c2', v: 2, picked: false }, { id: 'c3', v: 0.5, picked: false },
      { id: 'c4', v: 0.25, picked: false }, { id: 'c5', v: 0.1, picked: false }
    ];
    var amount = 6.2;
    var mIn = api.metric({ label: { ar: 'المدخلات', en: 'Inputs' }, unit: 'BTC' });
    var mChange = api.metric({ label: { ar: 'الباقي', en: 'Change' }, unit: 'BTC' });
    var mFee = api.metric({ label: { ar: 'الرسوم', en: 'Fee' }, unit: 'BTC' });
    var goal = api.goal(api.t('اختار عملات تغطي المبلغ.', 'Select coins that cover the amount.'));

    api.ui.slider(api.panel, { label: { ar: 'المبلغ المطلوب', en: 'Amount to pay' }, min: 0.1, max: 8, step: 0.1, value: amount,
      format: function (v) { return '\u2066' + v.toFixed(1) + ' BTC\u2069'; }, oninput: function (v) { amount = v; render(); } });

    coins.forEach(function (c) {
      api.ui.toggle(api.panel, {
        label: { ar: 'عملة ' + c.id + ' (' + c.v + ' BTC)', en: 'Coin ' + c.id + ' (' + c.v + ' BTC)' }, value: false,
        onLabel: { ar: 'مختارة', en: 'picked' }, offLabel: { ar: 'متروكة', en: 'left' },
        onchange: function (v) { c.picked = v; render(); }
      });
    });

    function render() {
      var picked = coins.filter(function (c) { return c.picked; });
      var sum = picked.reduce(function (a, c) { return a + c.v; }, 0);
      var fee = 0.0005;
      var change = Math.max(0, sum - amount - fee);
      mIn.set(sum.toFixed(2));
      mChange.set(change.toFixed(4));
      mFee.set(fee.toFixed(4));
      if (sum >= amount + fee) goal.set(true, api.t('تغطي المبلغ. الباقي ' + change.toFixed(4) + ' BTC بيرجع كعملة جديدة لك.',
        'Covers the amount. Change ' + change.toFixed(4) + ' BTC returns as a new coin to you.'));
      else goal.set(false, api.t('ناقص ' + (amount + fee - sum).toFixed(2) + ' BTC.', 'Short by ' + (amount + fee - sum).toFixed(2) + ' BTC.'));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28, top = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('عملاتك', 'your coins'), padX, 18);
      var cw = Math.min(96, (w - padX * 2) / 5 - 8);
      coins.forEach(function (c, i) {
        var x = padX + i * (cw + 8);
        ctx.fillStyle = c.picked ? 'rgba(240,180,41,0.22)' : 'rgba(12,20,33,0.9)';
        ctx.strokeStyle = c.picked ? '#f0b429' : '#24374f';
        ctx.lineWidth = c.picked ? 1.8 : 1;
        ctx.fillRect(x, top, cw, 34);
        ctx.strokeRect(x, top, cw, 34);
        ctx.textAlign = 'center';
        ctx.font = '600 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = c.picked ? '#ffd88a' : 'rgba(160,185,215,0.9)';
        ctx.fillText(c.id + ' · ' + c.v, x + cw / 2, top + 22);
      });
      // سهم لأسفل
      ctx.strokeStyle = 'rgba(120,160,200,0.45)';
      ctx.beginPath(); ctx.moveTo(w / 2, top + 44); ctx.lineTo(w / 2, top + 70); ctx.stroke();
      // المخرجات
      var oy = top + 84;
      var outs = [{ n: api.t('إلى المستلم', 'to payee'), v: amount, c: '#37d6c2' }];
      if (change > 0) outs.push({ n: api.t('باقي لك', 'change back'), v: change, c: '#9a8cf8' });
      outs.forEach(function (o, i) {
        var x = padX + i * (w - padX * 2) / Math.max(2, outs.length) + 10;
        ctx.fillStyle = o.c + '22';
        ctx.strokeStyle = o.c;
        ctx.fillRect(x, oy, 150, 40);
        ctx.strokeRect(x, oy, 150, 40);
        ctx.textAlign = 'left';
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(180,200,225,0.9)';
        ctx.fillText(o.n, x + 8, oy + 15);
        ctx.font = '700 11px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = o.c;
        ctx.fillText(o.v.toFixed(4) + ' BTC', x + 8, oy + 31);
      });
      ctx.textAlign = 'left';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('الرسوم بتتخصم من المدخلات، والباقي بيرجع كعملة جديدة.', 'The fee comes out of the inputs; the remainder returns as a new coin.'), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> مفيش «خصم من رصيد»: كل معاملة بتستهلك عملات كاملة وتخلق عملات جديدة. عشان كده الخصوصية والرسوم والاختيار كلهم مرتبطين بنموذج UTXO.',
      '<b>Takeaway:</b> Nothing is debited from a balance: each transaction consumes whole coins and creates new ones. Privacy, fees and coin selection all follow from that model.'));

    render();
    st.onDraw(function () { render(); });
  }
});
