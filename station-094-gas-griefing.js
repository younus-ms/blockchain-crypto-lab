LAB.define({
  id: 'gas-griefing', num: 94, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="8" width="12" height="8" rx="1"/><path d="M16 10h3v4h-3"/><path d="M7 6v2M10 6v2"/></svg>',
  title: { ar: 'خنق الغاز: 63/64 بتخنق النداء الداخلي', en: 'Gas griefing: the 63/64 rule strangles the inner call' },
  subtitle: { ar: 'EVMs', en: 'EVM' },
  card: { ar: 'عقد بيبعت غاز قليل لنداء داخلي، فيفشل مهما حاولت. شوف القاعدة والحساب.', en: 'A contract forwards too little gas to an inner call, so it fails no matter what you do. See the rule and the arithmetic.' },
  fact: {
    ar: 'قاعدة EIP-150: لما عقد بينادي عقد تاني، أقصى غاز بيتبعت هو 63/64 من المتاح. الـ 1/64 الباقي بيحمي المتصل إنه يكمّل بعد الفشل. النتيجة: لو العملية الداخلية محتاجة أكتر من 63/64، مش هتنجح مهما زوّدت الغاز. الحساب هنا حقيقي: القاعدة مطبقة بالأرقام، والحد الأقصى محسوب من الغاز المتاح.',
    en: 'EIP-150 rule: when a contract calls another, the maximum gas forwarded is 63/64 of what is available. The remaining 1/64 protects the caller so it can continue after a failure. The consequence: if the inner operation needs more than 63/64, it will not succeed no matter how much gas you supply. The computation here is real: the rule is applied to the numbers, and the ceiling is computed from the available gas.'
  },
  plain: {
    ar: [
      "لما عقد بينادي عقد تاني، الغاز مش بيتبعت كله: قاعدة EIP-150 بتقول أقصى حاجة بتتبعت هي 63/64 من الغاز المتاح وقت النداء، والـ1/64 الباقي بيتحجز للمتصل عشان يقدر يكمّل بعد ما النداء يفشل (يرجع رسالة خطأ بدل ما يفشل كله). معنى ده إن فيه سقف حقيقي: لو العملية الداخلية محتاجة أكتر من 63/64، مش هتنجح مهما زوّدت الغاز اللي دفعته.",
      "تخيّلها زي ما تحوّل مبلغ لولدك وتخصم منه مصاريف التحويل أول: اللي بيوصل أقل من اللي هو محتاجه، ومهما كبّرت المبلغ المحوّل المصاريف بتكبر معاه بنفس النسبة، فالفرق بيكبر بدل ما يقل.",
      "في الشاشة سلايدرين: الغاز المتاح والغاز اللي محتاجه النداء الداخلي. الحساب بيطبّق القاعدة نفسها: أقصى مرسل = المتاح − المتاح ÷ 64، والباقي هو المحتفظ به. العدّادات بتوري الاتنين، والرسم بيقسّم الشريط ويحط علامة حمراء عند احتياج النداء الداخلي. على الإعدادات الافتراضية (100,000 متاح، 90,000 مطلوب) بيتبعت 98,438 ويتحجز 1,562، فالنداء ينجح. لو رفعت الاحتياج فوق 98,438 النداء بيفشل مهما رفعت المتاح، لأن السقف بيتحرك مع المتاح بنسبة واحدة.",
      "الفايدة خارج الدرس إن ده أداة تعطيل رخيصة: عقد بيبعت غاز ثابت لنداء داخلي ممكن حد يخلّيه يفشل دايمًا، واللي بيدفع الغاز هو الضحية. وعشان كده العقود الجادة بتحسب الـ63/64 في كودها قبل ما تنادي، أو بتستخدم try/catch وتتعامل مع الفشل بدل ما تفترض النجاح."
    ],
    en: [
      "When one contract calls another, the gas is not forwarded in full: the EIP-150 rule says the maximum forwarded is 63/64 of the gas available at the call, and the remaining 1/64 is held back so the caller can continue after the inner call fails (returning an error instead of failing entirely). That means there is a real ceiling: if the inner operation needs more than 63/64, it will not succeed no matter how much gas you pay for.",
      "Think of sending money to your son with the transfer fee deducted first. What arrives is less than he needs, and however much you increase the amount you send the fee grows with it, so the gap widens instead of closing.",
      "On screen there are two sliders: gas available and gas the inner call needs. The arithmetic applies the rule itself: max forwarded = available minus available divided by 64, and the rest is what is kept back. The counters show both, and the bar chart marks the inner call's requirement with a red line. At the defaults, 100,000 available and 90,000 needed, 98,438 is forwarded and 1,562 is held back, so the call succeeds. Raise the requirement above 98,438 and it fails whatever you do to the available gas, because the ceiling moves with the available gas at a fixed ratio.",
      "Beyond the lesson, this makes a cheap denial of service: a contract that forwards a fixed amount of gas to an inner call can be made to fail every time, and the person paying the gas is the victim. Serious contracts compute the 63/64 share before calling, or use try/catch and handle failure rather than assuming success."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد الغاز وشوف نسبة الـ 63/64 بترتفع بس الفرق بيكبر.',
    en: 'Raise the gas and watch the 63/64 share rise while the gap grows.'
  },
  task: { ar: 'احسب أقصى غاز ممكن يوصلك للنداء الداخلي.', en: 'Compute the maximum gas that can reach the inner call.' },
  schematic: false,
  source: { label: 'EIP-150 — Gas cost changes (the 63/64 rule)', url: 'https://eips.ethereum.org/EIPS/eip-150' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var available = 100000, needed = 90000;
    var mMax = api.metric({ label: { ar: 'أقصى غاز للداخل', en: 'Max forwarded' }, unit: 'gas' });
    var mKept = api.metric({ label: { ar: 'المحتفظ به', en: 'Kept back' }, unit: 'gas' });
    var mVerdict = api.metric({ label: { ar: 'النداء الداخلي', en: 'Inner call' } });

    api.ui.slider(api.panel, { label: { ar: 'الغاز المتاح', en: 'Gas available' }, min: 21000, max: 500000, step: 1000, value: 100000, format: function (v) { return v.toLocaleString('en-US'); }, oninput: function (v) { available = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'الغاز اللي محتاجه الداخلي', en: 'Gas the inner call needs' }, min: 21000, max: 500000, step: 1000, value: 90000, format: function (v) { return v.toLocaleString('en-US'); }, oninput: function (v) { needed = v; calc(); } });

    function calc() {
      var maxFwd = available - Math.floor(available / 64);
      var kept = available - maxFwd;
      var ok = maxFwd >= needed;
      mMax.set(maxFwd.toLocaleString('en-US'));
      mKept.set(kept.toLocaleString('en-US'));
      mVerdict.set(ok ? api.t('ينجح', 'succeeds') : api.t('يفشل', 'fails'));
      draw(maxFwd, kept, ok);
    }

    function draw(maxFwd, kept, ok) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, barY = 70, barH = 36, barW = w - padX * 2;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('توزيع الغاز', 'Gas split'), padX, 24);
      var fwdW = barW * (maxFwd / available);
      ctx.fillStyle = 'rgba(120,190,255,0.85)';
      ctx.fillRect(padX, barY, fwdW, barH);
      ctx.fillStyle = 'rgba(255,206,120,0.85)';
      ctx.fillRect(padX + fwdW, barY, barW - fwdW, barH);
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#0a1220';
      ctx.fillText(api.t('مُرسل ' + maxFwd.toLocaleString('en-US'), 'forwarded ' + maxFwd.toLocaleString('en-US')), padX + 8, barY + 22);
      ctx.fillStyle = '#0a1220';
      ctx.fillText(api.t('محتفظ ' + kept.toLocaleString('en-US'), 'kept ' + kept.toLocaleString('en-US')), padX + fwdW + 6, barY + 22);
      // مؤشر الحاجة
      var needX = padX + barW * Math.min(1, needed / available);
      ctx.strokeStyle = '#ef6472';
      ctx.beginPath(); ctx.moveTo(needX, barY - 10); ctx.lineTo(needX, barY + barH + 10); ctx.stroke();
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#ef6472';
      ctx.fillText(api.t('الحاجة ' + needed.toLocaleString('en-US'), 'needs ' + needed.toLocaleString('en-US')), needX - 40, barY - 16);
      ctx.font = '600 11px ui-monospace,monospace';
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.fillStyle = ok ? '#5bd97a' : '#ef6472';
      ctx.fillText('max = available − available/64 = ' + maxFwd.toLocaleString('en-US'), padX, barY + barH + 46);
      ctx.restore();
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('الـ 1/64 محجوز للمتصل عشان يكمّل بعد فشل النداء. مش اختياري ولا بيتغيّر.', 'The 1/64 is reserved for the caller to continue after a failed call. It is neither optional nor adjustable.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الغاز مش بيتبعت كله للنداء الداخلي: 63/64 حد أقصى. أي عقد بيحتاج كل الغاز المتاح هيفشل، وده هجوم تعطيل رخيص.',
      '<b>Takeaway:</b> Gas is never fully forwarded: 63/64 is the ceiling. A contract that needs all available gas fails, and that makes a cheap denial-of-service.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
