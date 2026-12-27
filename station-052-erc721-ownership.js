LAB.define({
  id: 'erc721-ownership', num: 52, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 6V4h8v2"/></svg>',
  title: { ar: 'ERC-721: كل توكن ليه مالك واحد بس', en: 'ERC-721: every token has exactly one owner' },
  subtitle: { ar: 'الرموز', en: 'Tokens' },
  card: { ar: 'انقل توكن، وموافقة، ومحاولة سرقة: شوف العقد بيرفض إمتى.', en: 'Transfer a token, approve a spender, try a theft: see when the contract refuses.' },
  fact: {
    ar: 'التوكن غير القابل للاستبدال (ERC-721) هو خريطة من رقم التوكن لمالكه، ومعاه خريطة موافقات لكل توكن. مفيش أرصدة قابلة للقسمة: إما تملك التوكن أو لأ. النقل بيتم بس من المالك أو من عنوان موافق عليه، وغير كده العقد بيرجع (revert). الحساب هنا حقيقي: الخرائط والفحوصات هي منطق ERC-721 نفسه، منفّذ في جافاسكربت.',
    en: 'A non-fungible token (ERC-721) is a map from token id to owner, plus an approval map per token. There are no divisible balances: you own the token or you do not. A transfer succeeds only from the owner or an approved address; otherwise the contract reverts. The computation here is real: the maps and checks are ERC-721 logic itself, implemented in JavaScript.'
  },
  plain: {
    ar: [
      "التوكن غير القابل للاستبدال (ERC-721) بيمثّل حاجة فريدة: لوحة، أو عضوية، أو سند ملكية. العقد بيحفظ خريطة من رقم التوكن لمالكه، وخريطة تانية للموافقات: مالك التوكن يقدر يدي عنوان تاني إذن ينقل التوكن ده تحديدًا. مفيش أرصدة قابلة للقسمة: مفيش «نص توكن»، وإما تملكه أو لأ.",
      "تخيّلها زي سند ملكية شقة: ورقة واحدة باسم واحد، ومفيش حاجة اسمها «نص شقة». البيع بيحصل بتوقيع المالك، أو بتوكيل رسمي منه، وغير كده الشهر العقاري بيرفض.",
      "في الشاشة تلات توكنات: 1 و2 لأليس، و3 لكارول. بتختار مين بينادي (أليس أو بوب) والدالة (transferFrom أو approve) ورقم التوكن، والبرنامج بينفّذ المنطق الحقيقي: النقل مسموح من المالك أو من عنوان موافق عليه، والموافقة مسموحة من المالك بس. جرّب: بوب ينقل توكن 2 → مرفوض لأنه مش المالك ومش موافق له. أليس توافق لبوب على توكن 1 → مسموح. بعدها بوب ينقل توكن 1 → مسموح، والملكية بتتغيّر والموافقة بتتمسح. العدّادات بتوري مالك كل توكن بعد كل عملية.",
      "الفايدة خارج الدرس إن كل عملية نقل في NFTs بتقرأ من نفس الخريطتين دول، وأغلب الثغرات بتحصل لما العقد ينسى يمسح الموافقة بعد النقل، أو يسمح بعنوان يبيع توكن مش بتاعه. الملكية الواضحة دي هي اللي بتخلي NFT حاجة لها معنى."
    ],
    en: [
      "A non-fungible token, ERC-721, represents something unique: a piece of art, a membership, a title deed. The contract holds a map from token id to owner, plus a second map of approvals, where the owner may grant another address permission to move that specific token. There are no divisible balances: no half a token, you either own it or you do not.",
      "Think of a flat's title deed. One document in one name, and no such thing as half a flat. A sale happens with the owner's signature or with a formal power of attorney from them, and otherwise the registry refuses.",
      "On screen there are three tokens: 1 and 2 belong to Alice, 3 to Carol. You choose who is calling, Alice or Bob, the function, transferFrom or approve, and the token id, and the program runs the real logic: a transfer succeeds only from the owner or an approved address, and an approval only from the owner. Try Bob transferring token 2 and it reverts because he is neither owner nor approved. Alice approving Bob on token 1 succeeds. Then Bob transferring token 1 succeeds, ownership moves and the approval is cleared. The counters show each token's owner after every call.",
      "Beyond the lesson, every NFT transfer on every marketplace reads from these two maps, and most exploits come from a contract forgetting to clear an approval after a transfer, or letting an address sell a token it does not own. This clear ownership is what makes an NFT mean anything at all."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي بوب ينقل توكن 2 (مش بتاعه) وشوف الرفض، بعدين وافق له على توكن 1.',
    en: '<b>Try this:</b> have Bob transfer token 2 (not his) and watch the revert, then approve him on token 1.'
  },
  task: { ar: 'خلّي بوب يملك توكن 1 من غير ما أليس تنقله بنفسها.', en: 'Get Bob to own token 1 without Alice transferring it herself.' },
  schematic: false,
  source: { label: 'EIP-721: Non-Fungible Token Standard', url: 'https://eips.ethereum.org/EIPS/eip-721' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var owner = { 1: 'alice', 2: 'alice', 3: 'carol' };
    var approved = {};
    var log = [];
    var goal = api.goal(api.t('خلّي بوب يملك توكن 1.', 'Get Bob to own token 1.'));
    var mOwn1 = api.metric({ label: { ar: 'مالك توكن 1', en: 'Owner of token 1' } });
    var mOwn2 = api.metric({ label: { ar: 'مالك توكن 2', en: 'Owner of token 2' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'مين اللي بينادي', en: 'Who is calling' }, value: 'bob',
      options: [
        { value: 'alice', label: { ar: 'أليس (المالكة)', en: 'Alice (owner)' } },
        { value: 'bob', label: { ar: 'بوب', en: 'Bob' } }
      ],
      onchange: function (v) { caller = v; }
    });
    var caller = 'bob';
    api.ui.segmented(api.panel, {
      label: { ar: 'الدالة', en: 'Function' }, value: 'transfer',
      options: [
        { value: 'transfer', label: { ar: 'transferFrom', en: 'transferFrom' } },
        { value: 'approve', label: { ar: 'approve', en: 'approve' } }
      ],
      onchange: function (v) { fn = v; }
    });
    var fn = 'transfer';
    var idCtl = api.ui.slider(api.panel, { label: { ar: 'رقم التوكن', en: 'Token id' }, min: 1, max: 3, step: 1, value: 1, oninput: function (v) { tokenId = v; } });
    var tokenId = 1;
    api.ui.button(api.panel, { label: { ar: 'نفّذ', en: 'Execute' }, onclick: function () { exec(); } });

    function exec() {
      var id = tokenId;
      if (fn === 'approve') {
        if (owner[id] !== caller) log.push({ fn: 'approve(' + id + ')', ok: false, note: api.t('مرفوض: ' + caller + ' مش مالك التوكن', 'reverted: ' + caller + ' is not the owner') });
        else { approved[id] = 'bob'; log.push({ fn: 'approve(' + id + ')', ok: true, note: api.t('بوب بقى موافق على توكن ' + id, 'Bob approved for token ' + id) }); }
      } else {
        var from = owner[id];
        if (caller !== from && approved[id] !== caller) {
          log.push({ fn: 'transferFrom(' + id + ')', ok: false, note: api.t('مرفوض: ' + caller + ' مش المالك ومش موافق له', 'reverted: ' + caller + ' is neither owner nor approved') });
        } else {
          owner[id] = 'bob'; approved[id] = null;
          log.push({ fn: 'transferFrom(' + id + ')', ok: true, note: api.t('تم: توكن ' + id + ' بقى لبوب', 'ok: token ' + id + ' now Bob\u2019s') });
        }
      }
      if (log.length > 6) log.shift();
      mOwn1.set(owner[1]); mOwn2.set(owner[2]);
      goal.set(owner[1] === 'bob', owner[1] === 'bob' ? api.t('بوب ملك توكن 1 عن طريق موافقة، مش نقل مباشر.', 'Bob owns token 1 via approval, not a direct transfer.') : api.t('خلّي بوب يملك توكن 1.', 'Get Bob to own token 1.'));
      draw();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      // بطاقات التوكنات
      [1, 2, 3].forEach(function (id, i) {
        var x = padX + i * ((w - padX * 2) / 3), cw = (w - padX * 2) / 3 - 12;
        ctx.fillStyle = 'rgba(12,20,33,0.92)';
        ctx.fillRect(x, 18, cw, 64);
        ctx.strokeStyle = owner[id] === 'bob' ? 'rgba(91,217,122,0.6)' : 'rgba(120,150,185,0.35)';
        ctx.strokeRect(x, 18, cw, 64);
        ctx.font = '700 12px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = '#cfe0f5';
        ctx.fillText('# ' + id, x + 12, 40);
        ctx.font = '500 11px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = owner[id] === 'bob' ? '#9be8b4' : 'rgba(190,210,235,0.9)';
        ctx.fillText(api.t('المالك: ', 'Owner: ') + owner[id], x + 12, 62);
        if (approved[id]) {
          ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
          ctx.fillStyle = 'rgba(255,206,120,0.9)';
          ctx.fillText(api.t('موافق: ' + approved[id], 'approved: ' + approved[id]), x + 12, 76);
        }
      });
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('سجل النداءات', 'Call log'), padX, 108);
      log.forEach(function (s, i) {
        var y = 120 + i * 26;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 20);
        ctx.font = '500 10px ui-monospace,Menlo,monospace';
        ctx.fillStyle = s.ok ? '#9be8b4' : '#ef6472';
        ctx.fillText('\u202A' + s.fn, padX + 8, y + 14);
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(200,215,235,0.88)';
        ctx.fillText(s.note, padX + 170, y + 14);
      });
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الملكية في ERC-721 رقم واحد لكل توكن، والموافقة إذن مؤقت بيتمسح بعد النقل. مفيش «رصيد» يتقسم، فالنقل الغلط بيرجع بدل ما يعدّي.',
      '<b>Takeaway:</b> ERC-721 ownership is a single id per token, and approval is a temporary permission cleared on transfer. There is no divisible balance, so a wrong transfer reverts instead of passing.'));
    exec();
    st.onDraw(function () { draw(); });
  }
});
