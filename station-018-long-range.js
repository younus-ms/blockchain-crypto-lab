LAB.define({
  id: 'long-range', num: 18, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h7l2-6 3 12 2-6h4"/></svg>',
  title: { ar: 'هجوم المدى الطويل: ليه نقطة تفتيش؟', en: 'The long-range attack: why a checkpoint?' },
  subtitle: { ar: 'إثبات الحصّة', en: 'Proof of stake' },
  card: { ar: 'عقدة جديدة بتزامن: تقبل سلسلة من الجينيسس ولا من نقطة تفتيش موثوقة؟ شوف الفرق.', en: 'A new node syncs: does it accept a chain from genesis or from a trusted checkpoint? Watch the difference.' },
  fact: {
    ar: 'في إثبات الحصّة، مفاتيح المدقّقين القديمة ممكن تشتري بلوكات تاريخية (لأن مفيش تكلفة طاقة). مهاجم بيملك مفاتيح قديمة يقدر يبني سلسلة بديلة من الجينيسس بتكلفة شبه صفر. الحل: عقدة جديدة بتبدأ من نقطة تفتيش حديثة (checkpoint) بدل الجينيسس — ده اسمه «الذاتية الضعيفة» (weak subjectivity): الثقة في نقطة حديثة، مش في التاريخ كله. اللي على الشاشة: سلسلتان بطول واحد (24 بلوك) من نفس الجينيسس، ونقطة تفتيش عند البلوك 16، وحكم العقدة على السلسلة البديلة.',
    en: 'Under proof of stake, old validator keys can be used to re-sign historical blocks because there is no energy cost. An attacker holding old keys can build an alternative chain from genesis at almost no cost. The fix: a new node starts from a recent checkpoint instead of genesis. That is weak subjectivity: trusting a recent point rather than all of history. What is on screen: two chains of equal length (24 blocks) from the same genesis, a checkpoint at block 16, and the node\'s verdict on the alternative chain.'
  },
  plain: {
    ar: [
      "في إثبات العمل، إعادة كتابة التاريخ مكلفة لأنك لازم تعيد كل الشغل من بلوك قديم لحد الآن. في إثبات الحصّة، مفيش شغل بالمعنى ده: المدقّق بيوقّع، والتوقيع مجاني تقريبًا. النتيجة إن اللي معاه مفاتيح مدقّقين قديمة (من أيام ما كان معاه حصة كبيرة) يقدر يوقّع سلسلة بديلة من الجينيسس بتكلفة شبه صفر، ويقدّمها لعقدة جديدة كأنها التاريخ الحقيقي. الحل اسمه «الذاتية الضعيفة»: العقدة الجديدة بتبدأ من نقطة تفتيش حديثة موثوقة، مش من الجينيسس، وبترفض أي سلسلة ما بتوصلش للنقطة دي.",
      "تخيّلها زي علامة مساحية موثّقة في أرض: بدل ما تعيد مسح الأرض من أولها كل مرة، بتبدأ من علامة حديثة معتمدة من جهة موثوقة. الثقة مش في التاريخ كله، في نقطة واحدة حديثة، ومنها بتكمل.",
      "الأرقام على الشاشة: الرسم بيوري سلسلتين، كل واحدة 24 بلوك، الاتنين بيبدأوا من نفس الجينيسس. سلسلة المهاجم مرسومة ببلوكات ملوّنة كلها من الأول، لأنها بتتبني بمفاتيح قديمة على طول الخط. نقطة التفتيش مرسومة عند البلوك 16، ولما تختار «من نقطة تفتيش» بيظهر خط متقطع عندها. عدّاد «تكلفة الهجوم» بيقول تقريبًا صفر في وضع الجينيسس، و«غير ممكن» في وضع نقطة التفتيش، لأن العقدة ما بتبصّش للسلسلة البديلة من الأصل. النتيجة المكتوبة («مقبولة» أو «مرفوضة») هي نفسها حكم العقدة اللي بتتناقش في الشرح.",
      "الفايدة خارج الدرس إنها بتوريك إن الأمان مش دايماً «شغل أكتر»؛ ساعات هو «نقطة ثقة محددة وواضحة». وده قرار هندسي حقيقي بتاخده الشبكات، ومحتاج تفهم تكلفته: العقدة الجديدة لازم تاخد نقطة من حد تثق فيه."
    ],
    en: [
      "Under proof of work, rewriting history is expensive because every block from the fork point to the present must be re-earned. Under proof of stake there is no such work: a validator signs, and signing is nearly free. The consequence is that anyone holding old validator keys, from a time when they held a large stake, can sign an alternative chain from genesis at almost no cost and present it to a fresh node as the real history. The fix is called weak subjectivity: a new node starts from a recent trusted checkpoint rather than from genesis, and rejects any chain that does not reach that point.",
      "Think of a certified survey marker on a piece of land. Instead of re-surveying the whole plot every time, you start from a recent marker that a trusted body certified. The trust sits in one recent point, not in all of history, and you carry on from there.",
      "The numbers on screen: the drawing shows two chains of twenty-four blocks each, both starting at the same genesis. The attacker's chain is drawn in solid colour from the first block, because it is rebuilt from old keys the whole way. The checkpoint sits at block sixteen, and choosing \"from checkpoint\" draws a dashed line there. The attack-cost metric reads about zero in genesis mode and \"impossible\" in checkpoint mode, because the node never even looks at the alternative chain. The verdict, accepted or rejected, is the node's judgement that the explanation is describing.",
      "Beyond the classroom this shows that security is not always \"more work\". Sometimes it is a definite, well-chosen point of trust. That is a real engineering choice networks make, and it has a cost worth understanding: a fresh node has to obtain that point from someone it trusts."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> شغّل التزامن من الجينيسس وشوف الهجوم بينجح، بعدين من نقطة تفتيش وشوفه بيفشل.',
    en: '<b>Try this:</b> sync from genesis and the attack succeeds, then from a checkpoint and it fails.'
  },
  schematic: false,
  source: { label: 'Ethereum weak subjectivity (Vitalik Buterin, PoS design notes)', url: 'https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/weak-subjectivity/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var mode = 'genesis';
    var mCost = api.metric({ label: { ar: 'تكلفة الهجوم', en: 'Attack cost' }, unit: 'x' });
    var mVerdict = api.metric({ label: { ar: 'النتيجة', en: 'Verdict' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'طريقة التزامن', en: 'Sync mode' },
      options: [{ value: 'genesis', label: { ar: 'من الجينيسس', en: 'From genesis' } },
        { value: 'checkpoint', label: { ar: 'من نقطة تفتيش', en: 'From checkpoint' } }],
      value: 'genesis', onchange: function (v) { mode = v; render(); }
    });

    function render() {
      var ok = mode === 'genesis';
      mCost.set(ok ? '≈0' : api.t('غير ممكن', 'impossible'));
      mCost.tone(ok ? '#ef6472' : '#5bd97a');
      mVerdict.set(ok ? api.t('السلسلة البديلة مقبولة', 'alternative chain accepted') : api.t('مرفوضة', 'rejected'));
      mVerdict.tone(ok ? '#ef6472' : '#5bd97a');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, base = h - 40;
      // سلسلتان
      function chain(y, color, label, blocks, startIdx) {
        ctx.textAlign = 'left';
        ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = color;
        ctx.fillText(label, padX, y - 8);
        var bw = Math.min(26, (w - padX * 2) / blocks);
        for (var i = 0; i < blocks; i++) {
          ctx.fillStyle = color + (i < startIdx ? '22' : '55');
          ctx.strokeStyle = color;
          ctx.fillRect(padX + i * bw, y, bw - 3, 20);
          ctx.strokeRect(padX + i * bw, y, bw - 3, 20);
        }
      }
      chain(base - 110, '#37d6c2', api.t('السلسلة الرسمية (من الجينيسس)', 'canonical chain (from genesis)'), 24, 24);
      chain(base - 60, '#ef6472', api.t('سلسلة المهاجم القديمة', 'attacker chain from old keys'), 24, 0);
      if (mode === 'checkpoint') {
        var cpx = padX + 16 * Math.min(26, (w - padX * 2) / 24);
        ctx.strokeStyle = '#f0b429';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(cpx, base - 130); ctx.lineTo(cpx, base - 30); ctx.stroke();
        ctx.setLineDash([]);
        ctx.textAlign = 'center';
        ctx.font = '600 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = '#f0b429';
        ctx.fillText(api.t('نقطة التفتيش', 'checkpoint'), cpx, base - 140);
      }
      ctx.textAlign = 'left';
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(mode === 'genesis'
        ? api.t('العقدة بتقبل أي سلسلة أطول، والمهاجم بمفاتيح قديمة بيبنيها بتكلفة صفر.', 'The node takes any longer chain, and an attacker with old keys builds one for free.')
        : api.t('العقدة بترفض أي سلسلة ما بتوصلش لنقطة التفتيش الموثوقة — الهجوم بيفشل مهما كان أطول.', 'The node rejects any chain that does not reach the trusted checkpoint — the attack fails however long it is.'),
        padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> إثبات الحصّة مش بيعتمد على «أطول سلسلة» بشكل مطلق؛ بيعتمد على نقطة مرجعية حديثة. من غيرها، التاريخ القديم قابل لإعادة الكتابة بمفاتيح قديمة.',
      '<b>Takeaway:</b> Proof of stake cannot lean on "longest chain" absolutely; it leans on a recent reference point. Without one, old history can be rewritten with old keys.'));

    render();
    st.onDraw(function () { render(); });
  }
});
