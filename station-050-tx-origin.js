LAB.define({
  id: 'tx-origin', num: 50, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8 8l8 8"/><path d="M15 6h3v3"/></svg>',
  title: { ar: 'tx.origin: الثقة في العنوان الغلط', en: 'tx.origin: trusting the wrong address' },
  subtitle: { ar: 'الهجمات', en: 'Attacks' },
  card: { ar: 'عقد بيسمح بس لصاحب المحفظة عبر tx.origin. شوف المهاجم بيمرّره بنداء من عقد وسيط.', en: 'A contract allows only the wallet owner via tx.origin. Watch an attacker pass the check through a middle contract.' },
  fact: {
    ar: 'tx.origin هو العنوان اللي بدأ المعاملة (المحفظة)، وmsg.sender هو المتصل المباشر (ممكن يكون عقد). لو الشرط على tx.origin، فأي عقد يقدر ينفّذ نيابة عن المستخدم يعدّي الفحص. الصح: msg.sender مع قائمة عناوين مسموحة. الحساب هنا حقيقي: تنفيذ EVM بسياقين (نداء مباشر ونداء عبر عقد).',
    en: 'tx.origin is the address that started the transaction (the wallet); msg.sender is the direct caller (which may be a contract). If the check is on tx.origin, any contract that acts on the user\'s behalf passes it. The right check is msg.sender against an allow-list. The computation here is real EVM execution in two contexts (direct call and call through a contract).'
  },
  plain: {
    ar: [
      "في إيثريوم، لما عقد بيتنفّذ، عنده عنوانين مهمين: msg.sender هو المتصل المباشر (ممكن يكون محفظة أو عقد)، وtx.origin هو العنوان اللي بدأ المعاملة كلها من الأول (المحفظة). الفرق بيبان لما عقد بينادي عقد تاني: tx.origin بيفضل المحفظة، لكن msg.sender بيبقى العقد الوسيط. لو الشرط في العقد على tx.origin، فأي عقد يقدر ينفّذ نيابة عن المستخدم بيعدّي الفحص.",
      "تخيّلها زي بواب عمارة بيفتح الباب لأن اللي كلّمه في التليفون كان صاحب الشقة، مش اللي واقف قدامه. البواب مش غبي، هو بس بيستخدم إشارة غلط: التليفون بيقول مين اتصل، مش مين واقف.",
      "في الشاشة عقد بسيط بيسمح بالتنفيذ بس لو العنوان المطابق هو المالك. المفتاح بيبدّل الشرط بين tx.origin وmsg.sender. البرنامج بينفّذ الكود فعلًا مرتين: مرة بنداء مباشر من المالك، ومرة بنداء من عقد المهاجم مع إن tx.origin لسه المالك (لأن المهاجم بيخدع المستخدم يبدأ المعاملة). في وضع tx.origin: النداء المباشر مسموح، والنداء عبر العقد كمان مسموح — ودي الثغرة. في وضع msg.sender: المباشر مسموح، والوسيط مرفوض.",
      "الفايدة خارج الدرس إن ده فرق بين «مين بدأ» و«مين بيتكلم دلوقتي»، وأغلب الثغرات بتحصل لما الكود يخلط بينهم. القاعدة العملية: استخدم msg.sender مع قايمة عناوين مسموحة، وما تعتمدش على tx.origin في أي قرار صلاحية."
    ],
    en: [
      "On Ethereum, while a contract executes it has two addresses that matter: msg.sender is the direct caller, which may be a wallet or a contract, and tx.origin is the address that started the whole transaction in the first place, always a wallet. The difference shows when a contract calls another contract: tx.origin stays the wallet while msg.sender becomes the middle contract. If a contract checks tx.origin, any contract acting on the user's behalf passes that check.",
      "Think of a doorman who opens the door because the person on the phone was the flat's owner, not because of who is standing in front of him. He is not foolish, he is using the wrong signal: the phone says who called, not who is here.",
      "On screen a contract allows execution only when the matching address is the owner. The switch moves the check between tx.origin and msg.sender. The program really runs the code twice: once with a direct call from the owner, once from the attacker's contract while tx.origin is still the owner, because the attacker lures the user into starting the transaction. Under tx.origin the direct call is allowed and the routed call is allowed too, which is the hole. Under msg.sender the direct call is allowed and the middleman is refused.",
      "Beyond the lesson, this is the gap between who started and who is speaking now, and most of these bugs come from code mixing them up. The practical rule: check msg.sender against an allow-list, and never make an authorisation decision on tx.origin."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> بدّل الشرط من tx.origin لـmsg.sender: نداء المهاجم بيفشل.',
    en: '<b>Try this:</b> switch the check from tx.origin to msg.sender: the attacker call fails.'
  },
  schematic: false,
  source: { label: 'Solidity docs — tx.origin and msg.sender (security considerations)', url: 'https://docs.soliditylang.org/en/latest/security-considerations.html#tx-origin' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var B = window.BCL;
    var useOrigin = true;
    var owner = '0x' + '0'.repeat(38) + '01';
    var attacker = '0x00000000000000000000000000000000000000aa';
    var victim = '0x00000000000000000000000000000000000000bb';
    var mResult = api.metric({ label: { ar: 'نداء مباشر', en: 'Direct call' } });
    var mPhish = api.metric({ label: { ar: 'نداء عبر عقد', en: 'Via contract' } });

    api.ui.toggle(api.panel, { label: { ar: 'الشرط على tx.origin', en: 'Check tx.origin' }, value: true,
      onLabel: { ar: 'tx.origin', en: 'tx.origin' }, offLabel: { ar: 'msg.sender', en: 'msg.sender' },
      onchange: function (v) { useOrigin = v; render(); } });

    function check(origin, caller) {
      // الكود: لو العنوان المسموح == الشرط، نفّذ (نكتب 1 في التخزين)، وإلا ارجع
      var opcode = useOrigin ? 'ORIGIN' : 'CALLER';
      var code = B.EVM.assemble([
        opcode, 'PUSH20 ' + owner, 'EQ', 'ISZERO', 'PUSH2 @fail', 'JUMPI',
        'PUSH1 1', 'PUSH1 0', 'SSTORE', 'STOP',
        'JUMPDEST', 'STOP'
      ].join('\n'));
      var stg = {};
      var res = B.EVM.run({ code: code, gas: 100000, storage: stg, caller: caller, origin: origin, address: victim });
      return stg['0'.repeat(64)] === '1';
    }

    function render() {
      var direct = check(owner, owner);
      var viaContract = check(owner, attacker);
      mResult.set(direct ? api.t('مسموح', 'allowed') : api.t('مرفوض', 'blocked'));
      mPhish.set(viaContract ? api.t('مسموح', 'allowed') : api.t('مرفوض', 'blocked'));
      mPhish.tone(viaContract ? '#ef6472' : '#5bd97a');
      mResult.tone(direct ? '#5bd97a' : '#93a6c0');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var cx = w / 2, y = 60;
      function node(x, yy, label, color) {
        ctx.fillStyle = color + '22';
        ctx.strokeStyle = color;
        ctx.beginPath(); ctx.arc(x, yy, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'center';
        ctx.font = '600 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = color;
        ctx.fillText(label, x, yy + 4);
      }
      node(cx - 200, y, api.t('المستخدم', 'user'), '#37d6c2');
      node(cx, y + 60, api.t('عقد المهاجم', 'attacker'), '#ef6472');
      node(cx + 200, y, api.t('العقد', 'victim'), '#f0b429');
      ctx.strokeStyle = 'rgba(120,160,200,0.5)';
      ctx.beginPath(); ctx.moveTo(cx - 175, y + 12); ctx.lineTo(cx - 25, y + 52); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 25, y + 52); ctx.lineTo(cx + 175, y + 12); ctx.stroke();
      ctx.textAlign = 'left';
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('tx.origin = المستخدم · msg.sender = عقد المهاجم', 'tx.origin = the user · msg.sender = the attacker contract'), 30, h - 50);
      ctx.fillStyle = useOrigin ? '#ef6472' : '#5bd97a';
      ctx.fillText(useOrigin ? api.t('الشرط على tx.origin: العقد بيشوف المستخدم، فبيسمح.', 'Check on tx.origin: the contract sees the user and allows it.')
        : api.t('الشرط على msg.sender: العقد بيشوف المهاجم، فبيرفض.', 'Check on msg.sender: the contract sees the attacker and refuses.'), 30, h - 26);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> tx.origin بيوصف «مين بدأ»، وmsg.sender بيوصف «مين بيتكلم دلوقتي». الأمان بيعتمد على التاني، لأن الأول بيخلط بين المستخدم والوسيط.',
      '<b>Takeaway:</b> tx.origin says who started, msg.sender says who is speaking now. Security depends on the second, because the first confuses the user with the middleman.'));

    render();
    st.onDraw(function () { render(); });
  }
});
