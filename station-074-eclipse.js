LAB.define({
  id: 'eclipse', num: 74, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 4"/></svg>',
  title: { ar: 'عزل العقدة: تحيط بيها كله', en: 'Eclipse: surround the node' },
  subtitle: { ar: 'الهجمات', en: 'Attacks' },
  card: { ar: 'لو المهاجم ملأ جدول أقرانك، كل اتصالاتك بتروح له، وبيوريك سلسلة مزيفة. احسب الاحتمال.', en: 'If the attacker fills your peer table, every connection goes to them and they show you a fake chain. Compute the odds.' },
  fact: {
    ar: 'العقدة بتحتاج 8 اتصالات صادرة. لو نسبة الأقران اللي يسيطر عليها المهاجم p، احتمال إن كل الثمانية يكونوا له = p^8. بيسيطر على الشبكة كلها من غير ما يعدّن بلوك واحد: بيمنعك تشوف البلوكات الحقيقية، ويوريك سلسلة مزيفة، فتقبل معاملة مدفوعة مرتين. الحماية: تنويع عناوين الأقران، وربط ثابت (anchor connections)، والتحقق من السلسلة بمنابع متعددة. الحساب هنا حقيقي: p^8 وتوزيع ثنائي.',
    en: 'A node needs eight outbound connections. If the attacker controls a share p of the peer table, the chance all eight are theirs is p^8. They take over your view without mining a single block: they hide the real chain and show you a fake one, so you accept a double spend. Defences: peer address diversity, fixed anchor connections, and checking the chain through multiple sources. The computation here is real: p^8 and a binomial distribution.'
  },
  plain: {
    ar: [
      "هجوم العزل مش بيكسر تشفير ولا بيعدّن بلوك: هو بيخليك تشوف عالم مزيف. العقدة بتحتاج عدد اتصالات صادرة (افتراضيًا 8) تتعرف بيها على الشبكة. لو المهاجم قدر يملا جدول الأقران بتاعك بعناوينه، كل اتصالاتك بتروح له، فبيمنع عنك البلوكات الحقيقية ويوريك سلسلة بديلة، فتقبل معاملة مدفوعة مرتين. الاحتمال = نسبة الأقران المملوكة أس عدد الاتصالات: p^8.",
      "تخيّلها زي ما حد يغيّر كل أرقام التليفونات اللي في موبايلك: كل ما تحاول تكلم حد، بتكلم الشخص ده. هو ما سجّلش خطك، هو بس غيّر دفترك.",
      "في الشاشة منزلق لنسبة الأقران اللي يسيطر عليها المهاجم، والبرنامج بيحسب احتمال إن كل التمانية يكونوا له: عند 30% الاحتمال 0.07% (آمن عمليًا)، وعند 50% بيبقى 0.39%، وعند 70% بيطلع 5.8%، وعند 90% بيطلع 43%. عشان توصل لاحتمال أكبر من 50% لازم تسيطر على أكتر من 91% من الأقران — وده رقم صعب، وده سبب إن الهجوم ده مش سهل على شبكة كبيرة. الرسم بيوري العقدة في النص والتمانية حوالينها، والأحمر منهم للمهاجم.",
      "الفايدة خارج الدرس إن الأمان مش بس رياضيات التوقيعات: من بتتصل بيه جزء من أمانك. عشان كده العقد بتستخدم عناوين متنوعة وربط ثابت (anchor) وDNS seeds متعددة، ومين ما يعرفش الحكاية دي يفتكر إن العزل «مش واقعي»."
    ],
    en: [
      "An eclipse attack breaks no cryptography and mines no block: it makes you see a false world. A node needs a number of outbound connections, eight by default, to learn about the network. If an attacker fills your peer table with their own addresses, every connection goes to them, they hide the real blocks and show you an alternative chain, and you accept a payment that was already spent elsewhere. The probability is the owned share raised to the number of connections: p^8.",
      "Think of someone replacing every phone number in your mobile. Whatever you try to call, you reach that person. They did not tap your line, they edited your address book.",
      "On screen a slider sets the share of peers the attacker controls, and the program computes the chance all eight are theirs. At thirty percent that is 0.07 percent, practically safe. At fifty it is 0.39, at seventy 5.8, at ninety 43 percent. To push the chance above one half you must control more than ninety-one percent of the peer table, which is hard, and that is why the attack is not easy on a large network. The drawing shows your node at the centre with eight peers around it, red for the attacker's.",
      "Beyond the lesson, security is not only the mathematics of signatures: whom you connect to is part of it. That is why nodes use address diversity, fixed anchor connections and multiple DNS seeds, and why someone who has not met the idea assumes an eclipse is unrealistic."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد نسبة الأقران المملوكة وشوف احتمال العزل بيقفز إزاي.',
    en: 'Raise the share of owned peers and watch the eclipse probability jump.'
  },
  task: { ar: 'وصّل احتمال العزل فوق 50%.', en: 'Push the eclipse probability above 50%.' },
  schematic: false,
  source: { label: 'Heilman et al. — Eclipse Attacks on Bitcoin\u2019s Peer-to-Peer Network (2015)', url: 'https://www.usenix.org/system/files/conference/usenixsecurity15/sec15-paper-heilman.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var p = 0.5, slots = 8;
    var mProb = api.metric({ label: { ar: 'احتمال العزل', en: 'Eclipse chance' }, unit: '%' });
    var mOwned = api.metric({ label: { ar: 'أقران المهاجم', en: 'Attacker peers' }, unit: '/8' });
    var mView = api.metric({ label: { ar: 'اللي بتشوفه', en: 'Your view' } });
    var goal = api.goal(api.t('وصّل فوق 50%.', 'Push above 50%.'));

    api.ui.slider(api.panel, { label: { ar: 'نسبة الأقران المملوكة', en: 'Owned peer share' }, min: 5, max: 95, step: 5, value: 50, format: function (v) { return v + '%'; }, oninput: function (v) { p = v / 100; calc(); } });

    function calc() {
      var prob = Math.pow(p, slots);
      // متوسط عدد الأقران المملوكة من 8 محاولات
      var owned = p * slots;
      mProb.set((prob * 100).toFixed(prob < 0.01 ? 4 : 2));
      mOwned.set(owned.toFixed(1));
      mView.set(prob > 0.5 ? api.t('سلسلة مزيفة', 'fake chain') : api.t('سلسلة حقيقية', 'real chain'));
      goal.set(prob > 0.5, prob > 0.5 ? api.t('احتمال العزل ' + (prob * 100).toFixed(1) + '%: أغلب الوقت بتشوف سلسلة المهاجم.', 'Eclipse chance ' + (prob * 100).toFixed(1) + '%: most of the time you see the attacker\u2019s chain.') : api.t('احتمال العزل ' + (prob * 100).toFixed(2) + '%.', 'Eclipse chance ' + (prob * 100).toFixed(2) + '%.'));
      draw(prob, owned);
    }

    function draw(prob, owned) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var cx = w / 2, cy = 90, R = 34;
      // العقدة في النص
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(120,190,255,0.9)'; ctx.fill();
      ctx.font = '700 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#0a1220';
      ctx.textAlign = 'center';
      ctx.fillText(api.t('عقدتك', 'your node'), cx, cy + 4);
      // الأقران التمانية
      for (var i = 0; i < slots; i++) {
        var ang = -Math.PI / 2 + i * (2 * Math.PI / slots);
        var px = cx + Math.cos(ang) * 110, py = cy + Math.sin(ang) * 110;
        var isAttacker = (i / slots) < p;
        ctx.beginPath(); ctx.arc(px, py, 14, 0, Math.PI * 2);
        ctx.fillStyle = isAttacker ? 'rgba(239,100,114,0.9)' : 'rgba(91,217,122,0.85)';
        ctx.fill();
        ctx.strokeStyle = isAttacker ? 'rgba(239,100,114,0.6)' : 'rgba(91,217,122,0.5)';
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R); ctx.lineTo(px - Math.cos(ang) * 14, py - Math.sin(ang) * 14); ctx.stroke();
      }
      ctx.textAlign = 'left';
      ctx.font = '600 11px ui-monospace,monospace';
      ctx.fillStyle = '#cfe0f5';
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.fillText('P(all 8 owned) = p^8 = ' + (prob * 100).toFixed(2) + '%', 30, h - 60);
      ctx.restore();
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('الأحمر = أقران المهاجم · الأخضر = أقران حقيقيين', 'Red = attacker peers · green = honest peers'), 30, h - 40);
      ctx.fillText(api.t('العزل مش بيسرق عملات: بيمنعك تشوف الحقيقة.', 'Eclipse does not steal coins: it hides the truth from you.'), 30, h - 18);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الأمان مش بس في الرياضيات، كمان في من بتتصل بيه. عزل العقدة بيكسر إجماعها من غير أي قوة تعدين.',
      '<b>Takeaway:</b> Security is not only in the math, it is in whom you connect to. Eclipsing a node breaks its consensus with no mining power at all.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
