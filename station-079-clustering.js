LAB.define({
  id: 'clustering', num: 79, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="7" r="2.5"/><circle cx="12" cy="17" r="2.5"/><path d="M9 8l2 7M15 8l-2 7M9.5 7h5"/></svg>',
  title: { ar: 'تجميع العناوين: عناوينك بتتكلم عنك', en: 'Address clustering: your addresses talk' },
  subtitle: { ar: 'الخصوصية', en: 'Privacy' },
  card: { ar: 'لما تصرف عملات من عناوين مع بعض، التحليل بيستنتج إنهم محفظة واحدة. شوف الشبكة بتتجمّع.', en: 'When you spend coins from several addresses together, analysis infers they are one wallet. Watch the graph merge.' },
  fact: {
    ar: 'افتراض الملكية المشتركة (common-input-ownership): لو معاملة فيها مدخلات من عناوين مختلفة، فأغلب الظن إنهم كلهم لواحد. ده مش اختراق تشفير: هو استنتاج من شكل المعاملات نفسها. مع كل تجميع، بيفضل عدد أقل من «الأشخاص» في الشبكة. الحساب هنا حقيقي: التجميع بيتنفّذ على مجموعة معاملات معروضة، والعدد النهائي محسوب.',
    en: 'The common-input-ownership heuristic: if a transaction has inputs from different addresses, they most likely belong to one owner. This is not breaking cryptography: it is inference from the shape of the transactions. Each merge leaves fewer distinct "people" in the graph. The computation here is real: the clustering runs on the displayed transaction set, and the final count is derived.'
  },
  plain: {
    ar: [
      "الخصوصية في البيتكوين مش مضمونة بالتصميم: كل معاملة معلنة، وكل عنوان مكشوف. اللي بيحميك جزئيًا إن العنوان مش مربوط باسمك. لكن فيه استنتاجات بتكسر ده: أهمها «افتراض الملكية المشتركة» — لو معاملة واحدة فيها مدخلات من عناوين مختلفة، فأغلب الظن إن العناوين دي كلها لواحد، لأن محدش بيجمع فلوس ناس تانية في معاملة واحدة إلا لو هو بيديرهم.",
      "تخيّلها زي ما تدفع من تلات محافظ مختلفة في نفس الفاتورة: الكاشير بيفهم إن التلاتة بتوعك، حتى لو الأسماء مختلفة. الفاتورة نفسها هي الدليل.",
      "في الشاشة 6 عناوين (A1، A2، B1، B2، C1، C2) و3 معاملات. كل ضغطة على «شغّل خطوة تحليل» بتنفّذ خطوة تجميع حقيقية (union-find): معاملة بمدخلات A1 وA2 بتوحّدهم، ومعاملة بمدخلات B1 وB2 بتوحّدهم مع بعض، لحد ما العناوين الستة يبقوا مجموعة واحدة. العدّاد بيعرض عدد المجموعات وهو بينزل من 6 لـ1.",
      "الفايدة خارج الدرس إن «الشفافية» و«الخصوصية» عكس بعض. اللي بيستخدم عنوان واحد لكل حاجة بيسلّم نفسه للتحليل، واللي بيستخدم عنوان جديد لكل دفعة بيقلل الربط، لكن مش بيمنعه تمامًا — التحليل بيستخدم كمان التوقيت والمبالغ ومسار الأموال."
    ],
    en: [
      "Privacy on Bitcoin is not guaranteed by design: every transaction is published and every address exposed. What partly protects you is that an address is not tied to your name. But inference breaks that, and the strongest one is common-input-ownership: if a single transaction has inputs from different addresses, those addresses most likely belong to one owner, because nobody pools other people's coins into one transaction unless they manage them.",
      "Think of paying one bill from three different wallets. The cashier understands all three are yours, even if the names differ. The bill itself is the evidence.",
      "On screen there are six addresses (A1, A2, B1, B2, C1, C2) and three transactions. Each press of \"run one step\" performs a real clustering step with union-find: a transaction with inputs A1 and A2 merges them, one with B1 and B2 merges those, until all six fall into one cluster. The counter shows the number of clusters dropping from six to one.",
      "Beyond the lesson, transparency and privacy pull against each other. Using one address for everything hands yourself to analysis, and using a fresh address per payment reduces linkage without eliminating it, because analysis also uses timing, amounts and the flow of funds."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> شغّل التجميع على الترتيب، وشوف العناوين الستة بقوا كام شخص.',
    en: 'Run the clustering and see how six addresses become fewer people.'
  },
  task: { ar: 'وصّل كل العناوين لمجموعة واحدة.', en: 'Merge all addresses into one cluster.' },
  schematic: false,
  source: { label: 'Bitcoin privacy — common-input-ownership heuristic (Bitcoin Wiki)', url: 'https://en.bitcoin.it/wiki/Privacy' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var addrs = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    var txs = [
      { ins: ['A1', 'A2'], out: ['B1'] },
      { ins: ['B1', 'B2'], out: ['C1'] },
      { ins: ['C1'], out: ['C2'] }
    ];
    var step = 0;
    var mClusters = api.metric({ label: { ar: 'المجموعات', en: 'Clusters' } });
    var mPeople = api.metric({ label: { ar: 'أشخاص', en: 'People' } });
    var goal = api.goal(api.t('شغّل التحليل.', 'Run the analysis.'));

    api.ui.button(api.panel, { label: { ar: 'شغّل خطوة تحليل', en: 'Run one step' }, onclick: function () { if (step < txs.length) step++; render(); } });
    api.ui.button(api.panel, { label: { ar: 'ابدأ من جديد', en: 'Reset' }, onclick: function () { step = 0; render(); } });

    function clusters() {
      var parent = {};
      addrs.forEach(function (a) { parent[a] = a; });
      function find(x) { while (parent[x] !== x) x = parent[x]; return x; }
      function union(a, b) { var ra = find(a), rb = find(b); if (ra !== rb) parent[rb] = ra; }
      txs.slice(0, step).forEach(function (t) { t.ins.forEach(function (i) { union(t.ins[0], i); }); });
      var groups = {};
      addrs.forEach(function (a) { var r = find(a); (groups[r] = groups[r] || []).push(a); });
      return groups;
    }

    function render() {
      var g = clusters();
      var keys = Object.keys(g);
      mClusters.set(String(keys.length));
      mPeople.set(String(keys.length));
      goal.set(keys.length === 1, keys.length === 1 ? api.t('كل العناوين في مجموعة واحدة: شخص واحد.', 'All addresses in one cluster: one person.') : api.t('شغّل التحليل خطوة بخطوة.', 'Run the analysis step by step.'));
      draw(g, keys);
    }

    function draw(g, keys) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('العناوين ومجموعاتها', 'Addresses and their clusters'), padX, 24);
      var colors = ['rgba(120,190,255,0.9)', 'rgba(255,206,120,0.9)', 'rgba(91,217,122,0.9)', 'rgba(190,150,255,0.9)', 'rgba(239,100,114,0.9)', 'rgba(160,200,255,0.9)'];
      var y = 60;
      keys.forEach(function (k, i) {
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 34);
        ctx.strokeStyle = colors[i % colors.length];
        ctx.strokeRect(padX, y, w - padX * 2, 34);
        ctx.font = '600 11px ui-monospace,monospace';
        ctx.fillStyle = colors[i % colors.length];
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.fillText('cluster ' + (i + 1) + ':  ' + g[k].join('  ·  '), padX + 12, y + 22);
        ctx.restore();
        y += 40;
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('كل معاملة بتجمع مدخلات من عناوين بتوحّدهم في مجموعة.', 'Each transaction joining inputs from several addresses merges them into one cluster.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الشفافية مش خصوصية. المعاملات المعلنة بتسمح باستنتاجات مش موجودة في التشفير نفسه. الحل: عناوين جديدة لكل دفعة، أو بروتوكولات خصوصية حقيقية.',
      '<b>Takeaway:</b> Transparency is not privacy. Published transactions allow inferences that are not in the cryptography. The fix is a fresh address per payment, or real privacy protocols.'));
    render();
    st.onDraw(function () { render(); });
  }
});
