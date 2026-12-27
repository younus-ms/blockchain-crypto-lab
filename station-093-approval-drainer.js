LAB.define({
  id: 'approval-drainer', num: 93, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16v10H4z"/><path d="M8 12h8"/><path d="M15 9l3 3-3 3"/></svg>',
  title: { ar: 'ساحب الموافقات: approve بيفتح الباب', en: 'Approval drainer: approve opens the door' },
  subtitle: { ar: 'الهجمات', en: 'Attacks' },
  card: { ar: 'وافقت لموقع على 1000 توكن. لو الموقع اتخترق، بيقدر يسحبهم كلهم في معاملة واحدة.', en: 'You approved a site for 1,000 tokens. If that site is compromised, it can take all of them in one transaction.' },
  fact: {
    ar: 'الموافقة (approve) إذن دائم لحد ما تتراجع. أغلب السرقات في المحافظ مش بتكسر تشفير: بتستغل موافقة قديمة على عقد خبيث. السحب بيحصل بـ transferFrom من العنوان الموافق عليه. الحل: موافقة بمبلغ محدد مش غير محدود، ومراجعة الموافقات القديمة وإلغاؤها. الحساب هنا حقيقي: منطق ERC-20 (allowance ثم خصم) بيتنفّذ خطوة بخطوة على الأرقام.',
    en: 'An approval lasts until it is revoked. Most wallet drains do not break cryptography: they use an old approval on a malicious contract. The drain happens through transferFrom from the approved address. The fix is a specific amount instead of unlimited, and reviewing and revoking old approvals. The computation here is real: ERC-20 logic (allowance, then decrement) executed step by step on the numbers.'
  },
  plain: {
    ar: [
      "الموافقة (approve) في ERC-20 مش معاملة بتتنفّذ مرة واحدة: هي إذن قائم بيتخزّن في العقد، ويفضل شغّال لحد ما تلغيه. لما توافق لموقع على 1000 توكن، إنت مش بتبعت 1000، إنت بتدي الموقع حق يسحبهم في أي وقت. لو الموقع ده اتخترق أو اتغيّر كوده، الساحب بيستخدم الموافقة دي ويسحب بـtransferFrom في معاملة واحدة، من غير أي تأكيد إضافي منك.",
      "تخيّلها زي توكيل دائم لشركة تسحب من حسابك البنكي: هي مش محتاجة إذن كل مرة، وإنت ممكن تنسى إنك عملت التوكيل من سنتين.",
      "في الشاشة رصيدك 5000 توكن، والموافقة القائمة 1000. زر «اسحب كل المسموح» بينفّذ منطق ERC-20 الحقيقي: يتحقق من الموافقة والرصيد، يخصم، ويحوّل. العدّادات بتوري الموافقة المتبقية ورصيد الساحب ورصيدك. بعد أول سحب الموافقة بتبقى صفر، فمحاولة تانية بترفض. ومفتاح «تراجع عن الموافقة» بيصفّر الإذن قبل السحب، فالسحب بيفشل من الأول — وده الفرق بين محفظة آمنة ومحفظة اتسحبت.",
      "الفايدة خارج الدرس إن مراجعة الموافقات القديمة حاجة أساسية، مش رفاهية. كل موافقة «غير محدودة» على عقد منسي هي مفتاح سايبه في باب حد تاني، وأغلب السرقات في المحافظ بتحصل بالطريقة دي مش بكسر تشفير."
    ],
    en: [
      "An ERC-20 approval is not a transaction that happens once: it is a standing permission stored in the contract, and it stays live until you revoke it. When you approve a site for a thousand tokens you are not sending a thousand tokens, you are giving that site the right to take them at any time. If the site is compromised or its code changes, a drainer uses that approval and calls transferFrom in a single transaction, with no further confirmation from you.",
      "Think of a standing power of attorney for a company to debit your bank account. It does not need permission each time, and you may forget you signed it two years ago.",
      "On screen your balance is five thousand tokens and the standing approval is one thousand. The drain button runs real ERC-20 logic: check the allowance and the balance, decrement, transfer. The counters show the remaining allowance, the drainer's balance and yours. After the first drain the allowance is zero, so a second attempt reverts. The revoke switch sets the permission to zero before any drain, so the drain fails from the start, which is the difference between a safe wallet and one that was emptied.",
      "Beyond the lesson, reviewing old approvals is essential rather than optional. Every unlimited approval on a forgotten contract is a key left in someone else's door, and most wallet drains happen this way rather than by breaking cryptography."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اسحب بالموافقة، بعدين ارجعها لصفر وشوف المحاولة بتفشل.',
    en: 'Drain with the approval, then revoke to zero and watch the attempt fail.'
  },
  task: { ar: 'اسحب أكبر مبلغ ممكن من الموافقة القائمة.', en: 'Drain as much as possible from the standing approval.' },
  schematic: false,
  source: { label: 'EIP-20 — approve/transferFrom, and allowance hygiene', url: 'https://eips.ethereum.org/EIPS/eip-20' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var victim = 5000, attacker = 0, allowance = 1000, revoked = false;
    var goal = api.goal(api.t('اسحب بالموافقة.', 'Drain with the approval.'));
    var mAllow = api.metric({ label: { ar: 'الموافقة المتبقية', en: 'Allowance left' }, unit: 'TKN' });
    var mAtt = api.metric({ label: { ar: 'رصيد الساحب', en: 'Drainer balance' }, unit: 'TKN' });
    var mVic = api.metric({ label: { ar: 'رصيدك', en: 'Your balance' }, unit: 'TKN' });
    var log = [];

    api.ui.button(api.panel, { label: { ar: 'اسحب كل المسموح', en: 'Drain the allowance' }, onclick: function () { drain(); } });
    api.ui.toggle(api.panel, { label: { ar: 'تراجع عن الموافقة (approve 0)', en: 'Revoke approval (approve 0)' }, value: false, onLabel: { ar: 'ملغاة', en: 'revoked' }, offLabel: { ar: 'قائمة', en: 'active' }, onchange: function (v) { revoked = v; if (v) { allowance = 0; log.push({ ok: false, t: api.t('الموافقة اتلغت: صفر', 'approval set to zero') }); } refresh(); } });

    function drain() {
      var amt = Math.min(allowance, victim);
      if (amt <= 0) { log.push({ ok: false, t: api.t('مرفوض: مفيش موافقة', 'reverted: no allowance') }); }
      else { victim -= amt; attacker += amt; allowance -= amt; log.push({ ok: true, t: api.t('transferFrom: اتحوّل ' + amt, 'transferFrom: moved ' + amt) }); }
      if (log.length > 5) log.shift();
      refresh();
    }

    function refresh() {
      mAllow.set(String(allowance)); mAtt.set(String(attacker)); mVic.set(String(victim));
      goal.set(attacker > 0, attacker > 0 ? api.t('الساحب قبض ' + attacker + ' توكن بموافقة قديمة.', 'The drainer took ' + attacker + ' tokens with an old approval.') : api.t('اسحب بالموافقة.', 'Drain with the approval.'));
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
      ctx.fillText(api.t('مسار السحب', 'Drain path'), padX, 24);
      var nodes = [
        [api.t('محفظتك', 'your wallet'), 'rgba(120,190,255,0.85)'],
        [api.t('الموافقة', 'allowance'), 'rgba(255,206,120,0.85)'],
        [api.t('العقد الخبيث', 'malicious contract'), 'rgba(239,100,114,0.85)'],
        [api.t('محفظة الساحب', 'drainer wallet'), 'rgba(190,150,255,0.85)']
      ];
      var gap = (w - padX * 2) / nodes.length;
      nodes.forEach(function (n, i) {
        var x = padX + gap * i + gap / 2;
        ctx.beginPath(); ctx.arc(x, 74, 22, 0, Math.PI * 2);
        ctx.fillStyle = n[1]; ctx.fill();
        ctx.font = '500 9px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(200,220,240,0.95)';
        ctx.textAlign = 'center';
        ctx.fillText(n[0], x, 106);
        ctx.textAlign = 'left';
        if (i < nodes.length - 1) {
          ctx.strokeStyle = 'rgba(150,175,205,0.5)';
          ctx.beginPath(); ctx.moveTo(x + 24, 74); ctx.lineTo(x + gap - 24, 74); ctx.stroke();
        }
      });
      log.forEach(function (l, i) {
        var y = 130 + i * 26;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 20);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = l.ok ? '#9be8b4' : '#ef6472';
        ctx.fillText(l.t, padX + 10, y + 14);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('الموافقة إذن قائم مش معاملة: مفيش تأكيد عند كل سحب.', 'An approval is a standing permission, not a transaction: there is no confirmation on each drain.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل موافقة هي مفتاح بتسيبه في باب حد تاني. وافق بمبلغ محدد، وامسح الموافقات اللي مش محتاجها.',
      '<b>Takeaway:</b> Every approval is a key you leave in someone else\u2019s door. Approve a specific amount, and clear approvals you no longer need.'));
    refresh();
    st.onDraw(function () { refresh(); });
  }
});
