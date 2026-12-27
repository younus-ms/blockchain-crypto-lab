LAB.define({
  id: 'censorship', num: 90, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/><path d="M9 3v18" stroke-dasharray="3 3"/></svg>',
  title: { ar: 'المراقبة: معاملة مش بتدخل بلوك', en: 'Censorship: a transaction that never lands' },
  subtitle: { ar: 'الإجماع', en: 'Consensus' },
  card: { ar: 'لو منادي البلوك بيرفض معاملتك، احسب كام بلوك تنتظر، وإيه اللي بيتغيّر لو فيه منادين تانيين.', en: 'If a block builder refuses your transaction, compute how many blocks you wait, and what changes when other builders exist.' },
  fact: {
    ar: 'المراقبة مش منع من الشبكة: هي تجاهل. لو منادي بلوك واحد بيسيطر على نص البلوكات، معاملتك بتستنى متوسط بلوكين. لما يبقى فيه منادين مستقلين بياخدوا نص البلوكات، متوسط الانتظار بيقل. الحساب هنا حقيقي: احتمال الإنشاء هندسي، والمتوسط = 1 ÷ نسبة البلوكات اللي بتقبل معاملتك.',
    en: 'Censorship is not blocking: it is ignoring. If one builder controls half the blocks, your transaction waits two blocks on average. When independent builders take half the blocks, the average wait falls. The computation here is real: inclusion is geometric, and the mean is 1 ÷ the share of blocks that accept your transaction.'
  },
  plain: {
    ar: [
      "المراقبة (censorship) مش منع من الشبكة: هي إن منادي البلوك يتجاهل معاملتك، فمش بتدخل بلوك. في شبكة فيها منادي واحد مسيطر، ده خطر حقيقي. في شبكة فيها منادين مستقلين كتير، معاملتك بتدخل من واحد تاني، فالتأخير بيبقى مسألة احتمالية بسيطة: لو نسبة البلوكات اللي بتقبل معاملتك هي f، فالانتظار بيتبع توزيع هندسي، ومتوسطه 1 ÷ f.",
      "تخيّلها زي ما تبعت خطاب لمكتب بيرميه في السلة كل مرة: كل ما يزيد عدد المكاتب اللي بتستقبل نفس الخطاب، أسرع بيوصل. المكاتب هي المنادين، والخطاب هو معاملتك.",
      "في الشاشة منزلق لنسبة البلوكات اللي بتقبل معاملتك (من 1 لـ100%). البرنامج بيحسب متوسط الانتظار بالبلوكات (1 ÷ f)، ويحوّله لدقايق على أساس بلوك كل 12 ثانية، ويحسب احتمال إنك تستنى 5 بلوكات أو أكتر (وهو (1−f)^5). الرسم بيوري 12 بلوك بأخضر وأحمر حسب القبول. عند 50%: متوسط بلوكين، واحتمال انتظار 5+ حوالي 3%. عند 1%: متوسط 100 بلوك — وده معنى المراقبة الفعلية.",
      "الفايدة خارج الدرس إن «مقاومة المراقبة» مش صفة بصرية: هي عدد المنادين المستقلين وحجمهم، وهل في طريقة تانية توصل بيها معاملتك للسلسلة. لما تسمع إن شبكة «بتفلتر» معاملات، السؤال الصح: كام منادي مستقل موجود، وكام بلوك بيتجاهل معاملتك فعليًا."
    ],
    en: [
      "Censorship is not a block on the network: it is a block builder ignoring your transaction so it never lands. On a network with one dominant builder that is a real risk. On a network with many independent builders your transaction enters through another one, so the delay becomes a simple probabilistic matter: if the share of blocks that accept your transaction is f, the wait follows a geometric distribution with mean 1 ÷ f.",
      "Think of mailing the same letter to an office that bins it every time. The more offices that accept it, the sooner it arrives. The offices are the builders and the letter is your transaction.",
      "On screen a slider sets the share of blocks accepting your transaction from 1 to 100 percent. The program computes the mean wait in blocks as 1 ÷ f, converts it to minutes at twelve-second blocks, and computes the chance of waiting five blocks or more, which is (1−f)^5. The drawing shows twelve blocks in green or red by acceptance. At fifty percent the mean is two blocks and the chance of five or more is about three percent. At one percent the mean is a hundred blocks, which is what real censorship looks like.",
      "Beyond the lesson, \"censorship resistance\" is not a visible badge. It is how many independent builders exist and how large they are, and whether another path exists to get your transaction on chain. When you hear that a network filters transactions, the right question is how many independent builders there are and what share of blocks actually ignores you."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد نسبة البلوكات المستقبلة وشوف متوسط الانتظار بينزل.',
    en: 'Raise the share of accepting blocks and watch the average wait fall.'
  },
  task: { ar: 'احسب متوسط الانتظار بشروطك.', en: 'Compute the average wait under your conditions.' },
  schematic: false,
  source: { label: 'Ethereum.org — MEV and block building (censorship resistance)', url: 'https://ethereum.org/en/developers/docs/mev/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var accept = 0.5, seconds = 12;
    var mMean = api.metric({ label: { ar: 'متوسط الانتظار', en: 'Mean wait' }, unit: 'blocks' });
    var mMin = api.metric({ label: { ar: 'بالدقايق', en: 'In minutes' }, unit: 'min' });
    var mP90 = api.metric({ label: { ar: 'احتمال انتظار 5+', en: 'P(wait ≥ 5)' }, unit: '%' });

    api.ui.slider(api.panel, { label: { ar: 'نسبة البلوكات اللي بتقبلها', en: 'Share of blocks accepting it' }, min: 1, max: 100, step: 1, value: 50, format: function (v) { return v + '%'; }, oninput: function (v) { accept = v / 100; calc(); } });

    function calc() {
      var mean = 1 / accept;
      mMean.set(mean.toFixed(2));
      mMin.set((mean * seconds / 60).toFixed(1));
      mP90.set((Math.pow(1 - accept, 5) * 100).toFixed(1));
      draw(mean);
    }

    function draw(mean) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, y = 60, bw = (w - padX * 2) / 12;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('12 بلوك: الأخضر قبل معاملتك، الأحمر رفضها', '12 blocks: green accepted yours, red refused'), padX, 24);
      var rnd = window.BCL.rng(7);
      for (var i = 0; i < 12; i++) {
        var ok = rnd() < accept;
        ctx.fillStyle = ok ? 'rgba(91,217,122,0.8)' : 'rgba(239,100,114,0.75)';
        ctx.fillRect(padX + i * bw, y, bw - 6, 40);
      }
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.9)';
      ctx.fillText(api.t('متوسط الانتظار = 1 ÷ ' + accept.toFixed(2) + ' = ' + mean.toFixed(2) + ' بلوك', 'Mean wait = 1 ÷ ' + accept.toFixed(2) + ' = ' + mean.toFixed(2) + ' blocks'), padX, y + 70);
      ctx.fillText(api.t('يعني ' + (mean * seconds).toFixed(0) + ' ثانية تقريبًا على شبكة ببلوك كل ' + seconds + ' ثانية.', 'About ' + (mean * seconds).toFixed(0) + ' seconds on a chain with ' + seconds + '-second blocks.'), padX, y + 92);
      ctx.fillStyle = 'rgba(140,165,195,0.75)';
      ctx.fillText(api.t('لو نسبة القبول 1%، المتوسط 100 بلوك: ده معنى المراقبة الفعلية.', 'At 1% acceptance the mean is 100 blocks: that is real censorship.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> مقاومة المراقبة مش صفة واحدة: هي عدد المنادين المستقلين ونسبة البلوكات اللي بيقبلوا معاملتك.',
      '<b>Takeaway:</b> Censorship resistance is not one property: it is how many independent builders exist and what share of blocks accept your transaction.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
