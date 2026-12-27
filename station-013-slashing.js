LAB.define({
  id: 'slashing', num: 13, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M14 4h6v6"/><circle cx="7.5" cy="16.5" r="2.5"/></svg>',
  title: { ar: 'القصّ: توقيعان لنفس البلوك = خسارة الحصّة', en: 'Slashing: two signatures on one slot costs the stake' },
  subtitle: { ar: 'العقوبات', en: 'Penalties' },
  card: { ar: 'خلّي مدقّق يوقّع بلوكين في نفس الدور وشوف العقوبة: حرق أساسي + عقوبة نسبية + طرد.', en: 'Make a validator sign two blocks for the same slot and watch the penalty: base burn, proportional penalty, and ejection.' },
  fact: {
    ar: 'المدقّق في إثبات الحصّة بيوقّع على البلوك اللي بيقترحه. لو وقّع على بلوكين متناقضين في نفس الدور (equivocation)، أي حد يقدر يبعت الإثبات وياخد مكافأة، والمدقّق بيتحرق منه جزء من حصّته. في إيثريوم العقوبة الأساسية 1/32 من الرصيد، وبتزيد نسبيًا لو عدد كبير اتقصّ في نفس الفترة. الحساب هنا: رصيد 32 ETH، عقوبة أساسية 1/32 = 1 ETH، والعقوبة النسبية محسوبة بمعادلة إيثريوم: الرصيد × أصغر من (3 × مجموع أرصدة المتقصّين أو مجموع الحصص) ÷ مجموع الحصص، بافتراض قيم معلنة.',
    en: 'A proof-of-stake validator signs the block it proposes. Sign two conflicting blocks for the same slot (equivocation) and anyone can submit the evidence, collect a reward, and have part of that stake burned. In Ethereum the base penalty is 1/32 of the balance, and it scales up when many validators are slashed in the same period. The numbers here: a 32 ETH balance, base penalty 1/32 = 1 ETH, and the proportional penalty computed with Ethereum\'s formula: balance × min(3 × total slashed, total stake) ÷ total stake, using declared inputs.'
  },
  plain: {
    ar: [
      "المدقّق في إثبات الحصّة بيوقّع على البلوك اللي بيقترحه، والتوقيع ده شهادة إنه شاف البلوك ده في الدور ده. لو وقّع على بلوكين مختلفين لنفس الدور (حالة اسمها equivocation)، يبقى وقّع على حاجتين متناقضتين، وأي حد يقدر يبعت التوقيعين كدليل. العقوبة: جزء من حصته بيتحرق، وهو بيطرد من الشبكة. فيه عقوبتين: عقوبة أساسية ثابتة قدها 1/32 من الرصيد، وعقوبة نسبية بتزيد لو عدد كبير من المدقّقين اتقصّ في نفس الفترة، والفكرة إن الحادثة الجماعية أخطر على الشبكة من غلطة فرد.",
      "تخيّلها زي عربون في صفقة: بتدفع عربون مقدّمًا، ولو خرقت الشرط بيتخصم منك، واللي يكشف الخرق بياخد جزء من العربون مكافأة. العربون هنا هو الحصة المقفولة، والخرق هو التوقيع المتناقض.",
      "الأرقام على الشاشة: الرصيد 32 إيثيريوم، والعقوبة الأساسية = 32 ÷ 32 = 1 إيثيريوم. عدد المتقصّين اللي بتحدده بالمنزلق بيتحوّل لمجموع أرصدة D = العدد × 32، ومجموع كل الحصص TOTAL = 500,000 مدقّق × 32 = 16 مليون إيثيريوم. العقوبة النسبية = الرصيد × أصغر من (3 × D أو TOTAL) ÷ TOTAL، يعني بتزيد مع عدد المتقصّين لحد ما توصل إن تلت الحصص اتقصّت، وساعتها بتاكل الرصيد كله. الرسم بيقسّم العمود على العقوبتين وبيوري الباقي من الرصيد، والمعادلة مكتوبة سطر سطر تحت.",
      "الفايدة خارج الدرس إن الأمان هنا اقتصادي مش تقني: الغش مكلف بشكل مباشر ومحسوب، واللي بيكشفه بياخد جزء من الغرامة، فبيبقى في مصلحة الجميع يبلّغ."
    ],
    en: [
      "A proof-of-stake validator signs the block it proposes, and that signature is a statement that it saw this block in this slot. Sign two different blocks for the same slot, a fault called equivocation, and you have signed two contradictory things, which anyone can present as evidence. The punishment: part of the stake is burned and the validator is ejected. Two penalties apply: a base penalty of one thirty-second of the balance, and a proportional penalty that grows when many validators are slashed in the same period, on the reasoning that a mass event hurts the network far more than one careless operator.",
      "Think of a deposit on a contract. You pay it up front, it is forfeited if you break the terms, and whoever exposes the breach collects a slice of it as a reward. The deposit here is the locked stake and the breach is the contradictory signature.",
      "The numbers on screen: the balance is 32 ETH, so the base penalty is 32 ÷ 32 = 1 ETH. The number of slashed validators you choose becomes a total slashed balance D = count × 32, and all stake together is TOTAL = 500,000 validators × 32 = 16 million ETH. The proportional penalty is balance × the smaller of (3 × D) and TOTAL, divided by TOTAL, so it climbs with the number slashed and only consumes the whole balance once a third of all stake has been slashed. The drawing splits the column into the two penalties and shows what is left, with the arithmetic written out line by line beneath.",
      "What carries past the classroom is that security here is economic rather than technical. Cheating costs money in a way that can be computed in advance, and whoever exposes it earns part of the fine, so reporting is in everyone's interest."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد عدد المتقصّين لحد ما توصل لتلت الحصص، وشوف العقوبة النسبية بتاكل الرصيد كله.',
    en: '<b>Try this:</b> raise the number of validators slashed until a third of all stake is hit, and watch the proportional penalty consume the whole balance.'
  },
  schematic: false,
  source: { label: 'Ethereum 2.0 spec — slashing penalty and whistleblower reward', url: 'https://eth2book.info/latest/part2/incentives/slashing/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var balance = 32, slashedInPeriod = 10, totalValidators = 500000;
    var mBase = api.metric({ label: { ar: 'العقوبة الأساسية', en: 'Base penalty' }, unit: 'ETH' });
    var mProp = api.metric({ label: { ar: 'العقوبة النسبية', en: 'Proportional' }, unit: 'ETH' });
    var mLeft = api.metric({ label: { ar: 'الرصيد الباقي', en: 'Balance left' }, unit: 'ETH' });
    var mStatus = api.metric({ label: { ar: 'الحالة', en: 'Status' } });

    api.ui.slider(api.panel, {
      label: { ar: 'مدقّقون متقصّون في نفس الفترة', en: 'Validators slashed this period' }, min: 1, max: 5000, step: 1, value: slashedInPeriod,
      format: function (v) { return api.fmt(v); }, oninput: function (v) { slashedInPeriod = v; render(); }
    });

    function render() {
      var base = balance / 32;                                  // 1 ETH عند 32
      var D = slashedInPeriod * balance;                        // مجموع الأرصدة المتقصّة
      var TOTAL = totalValidators * balance;                    // مجموع الحصص
      // صيغة إيثريوم: عقوبة نسبية = 3 × D² / TOTAL (بالـETH)، مقيّدة بالرصيد
      var prop = Math.min(balance, balance * Math.min(3 * D, TOTAL) / TOTAL);
      var left = Math.max(0, balance - base - prop);
      mBase.set(base.toFixed(3));
      mProp.set(prop.toFixed(3));
      mLeft.set(left.toFixed(3));
      mStatus.set(left <= 0 ? api.t('مطرود ومحروم', 'ejected, burned') : api.t('مطرود', 'ejected'));
      mStatus.tone(left <= 0 ? '#ef6472' : '#f7b23f');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 40, cx = w / 2, top = 44, bottom = h - 46;
      // عمود الرصيد
      var bw = Math.min(110, w * 0.16), bh = bottom - top;
      ctx.fillStyle = 'rgba(55,214,194,0.16)';
      ctx.fillRect(cx - bw / 2, top, bw, bh);
      ctx.strokeStyle = '#37d6c2'; ctx.strokeRect(cx - bw / 2, top, bw, bh);
      var used = 0;
      function seg(v, color, label) {
        var sh = bh * v / balance;
        ctx.fillStyle = color;
        ctx.fillRect(cx - bw / 2, bottom - used - sh, bw, sh);
        used += sh;
        if (sh > 16) {
          ctx.textAlign = 'center';
          ctx.font = '700 10px ui-monospace,Menlo,Consolas,monospace';
          ctx.fillStyle = '#0a0f18';
          ctx.fillText(label, cx, bottom - used + sh / 2 + 3.5);
        }
      }
      seg(base, '#f7b23f', 'base');
      seg(prop, '#ef6472', 'prop');
      ctx.textAlign = 'center';
      ctx.font = '700 13px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#eaf1fa';
      ctx.fillText('\u2066' + left.toFixed(2) + ' ETH\u2069', cx, top - 12);
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('الرصيد قبل العقوبة 32 ETH', 'Balance before: 32 ETH'), cx, bottom + 18);

      // المعادلة
      ctx.textAlign = 'left';
      ctx.font = '500 10.5px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = 'rgba(200,215,235,0.9)';
      var lines = [
        'base = 32 / 32 = ' + base.toFixed(3) + ' ETH',
        'D = ' + api.fmt(slashedInPeriod) + ' × 32 = ' + api.fmt(D) + ' ETH',
        'TOTAL = ' + api.fmt(totalValidators) + ' × 32 = ' + api.fmt(TOTAL) + ' ETH',
        'prop = 32 × min(3 × D, TOTAL) / TOTAL = ' + prop.toFixed(3) + ' ETH'
      ];
      lines.forEach(function (l, i) { ctx.fillText(l, padX, top + 16 + i * 18); });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('المُبلِّغ بياخد جزء من العقوبة كمكافأة.', 'The whistleblower earns a share of the penalty.'), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> العقوبة مش رمزية: بتاكل من رأس المال المحتجَز. عشان كده الغش في إثبات الحصّة خسارة مباشرة، مش بس خطر سمعة.',
      '<b>Takeaway:</b> The penalty is not symbolic: it eats the locked capital. That is why cheating under proof of stake is a direct loss, not just a reputational risk.'));

    render();
    st.onDraw(function () { render(); });
  }
});
