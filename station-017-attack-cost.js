LAB.define({
  id: 'attack-cost', num: 17, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3v18M8 7h6a3 3 0 1 1 0 6H8h7a3 3 0 1 1 0 6H8"/></svg>',
  title: { ar: 'تكلفة الهجوم 51%: بالأرقام', en: 'The price of a 51% attack, in numbers' },
  subtitle: { ar: 'الأمان', en: 'Security' },
  card: { ar: 'حدّد حجم الشبكة وسعر العتاد والكهرباء، وشوف إيه اللي محتاجه مهاجم عشان يسيطر، وبكام في اليوم.', en: 'Set network size, hardware price and power cost, and see what a majority attacker needs and what it costs per day.' },
  fact: {
    ar: 'عشان تسيطر لازم هاش أكتر من نص الشبكة. التكلفة = عتاد (بسعر السوق لكل تيراهاش) + كهرباء. ده مش تكلفة نهائية: العتاد بيفضل ملكك بعد الهجوم، والكهرباء هي الخسارة الحقيقية. الحساب هنا بالمعادلات المباشرة على مدخلات معلنة (سعر عتاد، جول/تيراهاش، سعر كهرباء) — مش أرقام محفوظة.',
    en: 'To control the chain you need more than half the network hash rate. Cost = hardware (market price per TH/s) + electricity. That is not a final bill: the hardware remains yours, so electricity is the real running loss. This computes directly from declared inputs (hardware price, J/TH, power price) rather than quoting fixed numbers.'
  },
  plain: {
    ar: [
      "عشان تسيطر على شبكة إثبات عمل، محتاج هاش أكتر من نص الشبكة، لأن اللي بيلاقي بلوكات أكتر بيمد سلسلته أسرع ويفرض نسخته. التكلفة نوعين: عتاد بتشتريه مرة (بسعر السوق لكل تيراهاش/ثانية)، وكهرباء بتدفعها كل يوم. النوع التاني هو الخسارة الحقيقية، لأن العتاد بيفضل ملكك بعد الهجوم وينفع تبيعه، لكن الكهرباء بتتبخر.",
      "تخيّلها زي ما تحسب تكلفة تفتح محل منافس جنب محل شغال: رأس مال مرة واحدة في التجهيز، وإيجار وكهرباء كل شهر. المشروع بيستاهل ولا لأ بيتحدد بمقارنة التكلفة اليومية بالدخل اليومي، مش برأس المال لوحده.",
      "الأرقام على الشاشة بتتحسب كلها من مدخلاتك: الهاش المطلوب = نص هاش الشبكة. العتاد = الهاش المطلوب بالتيراهاش × سعر التيراهاش (مثلاً نص مليون تيراهاش × 20 دولار = 10 مليون دولار). القدرة = الهاش × الكفاءة، والكهرباء اليومية = القدرة × 24 ساعة × سعر الكيلوواط·ساعة. المقارنة الأخيرة بتقسم الكهرباء اليومية على مكافآت الشبكة اليومية، والمكافآت دي محسوبة بـ144 بلوك × 3.125 بيتكوين × 60,000 دولار للسعر (والسعر هنا مدخل معلن، مش حقيقة ثابتة). النسبة أقل من 1 معناها إن الهجوم خسارة صافية.",
      "الفايدة خارج الدرس إن «الأمان الاقتصادي» مش كلام تسويقي: هو المقارنة بين تكلفة السيطرة والدخل المتوقع منها. نفس الحساب بيتعمل في تقييم أي نظام بيحتاج تكلفة عشان تخرّبه، من الشبكات لأسواق المزادات."
    ],
    en: [
      "To control a proof-of-work network you need more hashing power than the rest of it, because whoever finds more blocks extends their chain faster and imposes their version. The cost comes in two parts: hardware bought once, priced per terahash per second, and electricity paid every day. The second part is the real loss, because the hardware stays yours and can be resold after the attack while the electricity simply evaporates.",
      "Think of pricing a competing shop next to one that already trades: capital up front for the fit-out, then rent and power every month. Whether the venture makes sense is decided by comparing daily cost with daily revenue, not by the capital figure alone.",
      "Every number on screen derives from your inputs. Required hash is half the network's hash rate. Hardware is that hash in terahashes times the price per terahash, so half a million terahashes at twenty dollars is ten million dollars. Power is hash rate times efficiency, and daily electricity is that power over twenty-four hours times the price per kilowatt-hour. The last comparison divides daily electricity by the network's daily rewards, and those rewards are computed as 144 blocks × 3.125 bitcoin × 60,000 dollars, a price that is a declared input rather than a settled fact. A ratio below one means attacking is a net loss.",
      "Beyond the classroom, \"economic security\" is not marketing language. It is the comparison between what control costs and what control earns, and the same calculation prices the durability of anything that is expensive to subvert, from networks to auction markets."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر سعر الكهرباء من 3 لـ10 سنت وشوف التكلفة اليومية بتتضاعف أكتر من 3 مرات.',
    en: '<b>Try this:</b> move power from 3 to 10 cents and watch the daily cost more than triple.'
  },
  schematic: false,
  source: { label: 'Cambridge CBECI + published ASIC specs (cost model, not a quote)', url: 'https://ccaf.io/cbnsi/cbeci' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var net = 600, price = 20, jth = 22, cent = 5;
    var mHash = api.metric({ label: { ar: 'الهاش المطلوب', en: 'Hash needed' }, unit: 'EH/s' });
    var mCapex = api.metric({ label: { ar: 'العتاد', en: 'Hardware' }, unit: 'M USD' });
    var mDaily = api.metric({ label: { ar: 'كهرباء يوميًا', en: 'Power/day' }, unit: 'k USD' });
    var mBreakeven = api.metric({ label: { ar: 'مقابل مكافآت', en: 'vs daily rewards' }, unit: '×' });

    api.ui.slider(api.panel, { label: { ar: 'هاش الشبكة (EH/s)', en: 'Network hash (EH/s)' }, min: 100, max: 1200, step: 20, value: net,
      format: function (v) { return '\u2066' + v + '\u2069'; }, oninput: function (v) { net = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'سعر العتاد (دولار/تيراهاش)', en: 'Hardware ($ per TH/s)' }, min: 5, max: 60, step: 1, value: price,
      format: function (v) { return '\u2066$' + v + '\u2069'; }, oninput: function (v) { price = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'الكفاءة (جول/تيراهاش)', en: 'Efficiency (J/TH)' }, min: 12, max: 40, step: 1, value: jth,
      format: function (v) { return '\u2066' + v + '\u2069'; }, oninput: function (v) { jth = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'كهرباء (سنت/كيلوواط·س)', en: 'Power (cents/kWh)' }, min: 2, max: 14, step: 1, value: cent,
      format: function (v) { return '\u2066' + v + '\u2069'; }, oninput: function (v) { cent = v; render(); } });

    function render() {
      var needEH = net * 0.5;
      var needTH = needEH * 1e6;                  // تيراهاش
      var capexM = needTH * price / 1e6;          // مليون دولار
      var watts = needEH * 1e18 / 1e12 * jth;
      var kwhDay = watts * 24 / 1000;
      var dailyK = kwhDay * cent / 100 / 1000;    // ألف دولار
      var rewardBTC = 3.125 * 144;                // مكافأة الحقبة الرابعة
      var rewardUSD = rewardBTC * 60000;          // سعر معلن كمدخل
      mHash.set(needEH.toFixed(0));
      mCapex.set(api.fmt(Math.round(capexM)));
      mDaily.set(api.fmt(Math.round(dailyK)));
      mBreakeven.set((dailyK * 1000 / rewardUSD).toFixed(2));
      mBreakeven.tone(dailyK * 1000 > rewardUSD ? '#ef6472' : '#5bd97a');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 32, y = 40, bw = w - padX * 2;
      // شريط الهاش
      ctx.fillStyle = 'rgba(55,214,194,0.16)';
      ctx.fillRect(padX, y, bw, 24);
      ctx.fillStyle = 'rgba(239,100,114,0.7)';
      ctx.fillRect(padX, y, bw * 0.5, 24);
      ctx.strokeStyle = '#24374f'; ctx.strokeRect(padX, y, bw, 24);
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#eaf1fa';
      ctx.fillText(api.t('نص الشبكة اللي المهاجم محتاجه = ' + needEH.toFixed(0) + ' EH/s', 'Half the network an attacker needs = ' + needEH.toFixed(0) + ' EH/s'), padX + 8, y + 16);

      // تكلفة
      var lines = [
        [api.t('عتاد', 'hardware'), '$' + api.fmt(Math.round(capexM)) + 'M ' + api.t('(مرة واحدة)', '(one-off)')],
        [api.t('قدرة', 'power draw'), api.fmt(Math.round(watts / 1e6)) + ' MW'],
        [api.t('كهرباء', 'electricity'), '$' + api.fmt(Math.round(dailyK)) + 'K / ' + api.t('يوم', 'day')],
        [api.t('مكافآت الشبكة', 'network rewards'), '$' + api.fmt(Math.round(rewardUSD / 1000)) + 'K / ' + api.t('يوم', 'day') + ' (144 × 3.125 BTC × 60k)']
      ];
      lines.forEach(function (l, i) {
        var yy = y + 60 + i * 26;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, yy, bw, 22);
        ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.95)';
        ctx.fillText(l[0], padX + 8, yy + 15);
        ctx.textAlign = 'right';
        ctx.font = '600 11px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = '#f0b429';
        ctx.fillText(l[1], padX + bw - 8, yy + 15);
        ctx.textAlign = 'left';
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('العتاد بيفضل مع المهاجم؛ الخسارة الحقيقية هي الكهرباء وفرصة العمل.', 'The hardware stays with the attacker; the real loss is power and opportunity cost.'), padX, h - 10);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> حماية الشبكة بتتقاس بتكلفة السيطرة عليها. لما تكلفة الكهرباء اليومية تعدّي مكافآت الشبكة، الهجوم بيبقى خسارة صافية — وده معنى «الأمان الاقتصادي».',
      '<b>Takeaway:</b> A network\'s protection is measured by what control costs. When daily power exceeds the network\'s rewards, attacking becomes a net loss, and that is what economic security means.'));

    render();
    st.onDraw(function () { render(); });
  }
});
