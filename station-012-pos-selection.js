LAB.define({
  id: 'pos-selection', num: 12, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12l6 4"/></svg>',
  title: { ar: 'اختيار المدقّق بالإثبات: الوزن بالحصّة', en: 'Proof of stake: weight follows the stake' },
  subtitle: { ar: 'إثبات الحصّة', en: 'Proof of stake' },
  card: { ar: 'وزّع الحصص على خمسة مدقّقين وشغّل 3000 اختيار: نصيب كل واحد بيطابق حصته تقريبًا.', en: 'Split stake across five validators and run 3000 selections: each one\'s share of slots tracks their stake.' },
  fact: {
    ar: 'في إثبات الحصّة مفيش أجهزة تتسابق؛ الاختيار عشوائي بوزن الحصّة. المدقّق اللي معاه 32% من الحصص بياخد حوالي 32% من البلوكات على المدى الطويل، لكن في أي 100 بلوك التوزيع بيتذبذب. الاختيار هنا حقيقي: عيّنة عشوائية بوزن الحصص، والانحراف المعياري اللي على الشاشة محسوب من نفس العيّنة.',
    en: 'Proof of stake has no hardware race; selection is random with stake as the weight. A validator holding 32% of the stake gets about 32% of blocks over the long run, but over any 100 blocks the split wobbles. Selection here is real weighted sampling, and the deviation on screen is computed from the same sample.'
  },
  plain: {
    ar: [
      "في إثبات الحصّة مفيش أجهزة بتتسابق على حل مسألة. بدلها، الشبكة بتختار مين يضيف البلوك الجاي بقرعة، ووزن كل واحد في القرعة هو الحصّة اللي حاجزها (stake) — عملات مقفولة كضمان. اللي معاه 32% من الحصص بياخد على المدى الطويل حوالي 32% من البلوكات، لأن الاختيار عشوائي بوزن الحصص، بس في أي فترة قصيرة ممكن ياخد أكتر أو أقل. الفرق المهم إن «الوزن» ثابت لكن «النتيجة» عشوائية.",
      "تخيّلها زي سحب قرعة على جوائز بتذاكر: اللي معاه 40% من التذاكر بيكسب حوالي 40% من السحبات، بس في سحب واحد ممكن ياخد جائزتين وصاحبه ولا حاجة. مفيش غش في السحب، اللي بيختلف هو عدد التذاكر.",
      "على الشاشة، المنزلق بيحدد حصة المدقّق الأول، والباقي بيتوزّع على الأربعة التانيين بنفس النسب القديمة (25 و15 و12 و8) بعد ما تتطبّع على المية. بعد كده البرنامج بيجري 3000 اختيار: كل اختيار بياخد رقم عشوائي من صفر لمجموع الحصص ويشوف مين وقع فيه، زي ما تسحب تذكرة من صندوق. «أكبر مدقّق» = أعلى نسبة بلوكات خدها واحد، و«أقصى انحراف» = أكبر فرق بين نصيب مدقّق وحصته المتوقعة، بالسنتيمتر المئوي (نقطة مئوية). الشريط الباهت في الرسم هو الحصة، والغامق هو النصيب الفعلي، والخط الأبيض هو الحصة المتوقعة، فبتشوف التذبذب بعينك.",
      "الفايدة خارج الدرس إن ده يفسّر ليه الشبكات بتفرض حد أدنى للحصة وحد أقصى: لو واحد معاه نص الحصص، القرعة بتبقى لصالحه في كل بلوك، واللامركزية بتبقى على الورق بس."
    ],
    en: [
      "Proof of stake has no machines racing to solve anything. Instead the network picks who adds the next block by lottery, and each participant's weight in that lottery is the stake they have locked up as collateral. Someone holding thirty-two percent of the stake takes about thirty-two percent of blocks over the long run, because selection is random with stake as the weight, but over any short stretch they may take more or less. The weight is steady; the individual result is random.",
      "Think of a raffle. Whoever holds forty percent of the tickets wins about forty percent of the draws, yet a single draw might hand them two prizes while their neighbour gets none. Nobody cheats; what differs is how many tickets each person holds.",
      "On screen the slider sets the first validator's stake, and the rest is split among the other four in their old proportions (25, 15, 12 and 8) rescaled to the remaining hundred percent. The program then runs three thousand selections: each one draws a random number between zero and the total stake and sees who it lands on, exactly like pulling a ticket from a box. \"Top validator\" is the largest share of slots any one of them took, and \"max deviation\" is the biggest gap between a validator's actual share and its expected share, in percentage points. In the drawing the faint bar is the stake, the solid bar is the actual share, and the white line marks the expected share, so the wobble is visible.",
      "Beyond the lesson this explains why stake-based networks impose minimum and maximum stakes. Give one participant half the stake and the lottery favours them on every block, and decentralisation survives only on paper."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي واحد معاه 60% وشوفه بياخد أغلب البلوكات، بعدين ساوي الحصص وشوف التوزيع بيقرب من التساوي.',
    en: '<b>Try this:</b> give one validator 60% and watch it take most blocks, then equalise the stakes and watch the split even out.'
  },
  schematic: false,
  source: { label: 'Ethereum proof-of-stake: validator selection (beacon chain spec)', url: 'https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var names = ['V1', 'V2', 'V3', 'V4', 'V5'];
    var stakes = [40, 25, 15, 12, 8];   // نسب مئوية
    var picks = [0, 0, 0, 0, 0], slots = 3000;

    var mTop = api.metric({ label: { ar: 'أكبر مدقّق', en: 'Top validator' }, unit: '%' });
    var mDev = api.metric({ label: { ar: 'أقصى انحراف', en: 'Max deviation' }, unit: 'pt' });
    var mSlots = api.metric({ label: { ar: 'البلوكات', en: 'Slots' } });

    api.ui.slider(api.panel, {
      label: { ar: 'حصّة المدقّق V1', en: 'Stake of V1' }, min: 5, max: 70, step: 1, value: stakes[0],
      format: function (v) { return '\u2066' + v + '%\u2069'; },
      oninput: function (v) {
        stakes[0] = v;
        var rest = 100 - v, base = [25, 15, 12, 8], sum = base.reduce(function (a, b) { return a + b; }, 0);
        for (var i = 1; i < 5; i++) stakes[i] = Math.round(base[i - 1] * rest / sum);
        run();
      }
    });
    api.ui.button(api.panel, { label: { ar: 'شغّل 3000 اختيار', en: 'Run 3000 selections' }, onclick: function () { run(); } });

    function run() {
      picks = [0, 0, 0, 0, 0];
      var total = stakes.reduce(function (a, b) { return a + b; }, 0);
      for (var i = 0; i < slots; i++) {
        var r = Math.random() * total, acc = 0;
        for (var k = 0; k < 5; k++) { acc += stakes[k]; if (r <= acc) { picks[k]++; break; } }
      }
      var shares = picks.map(function (p) { return p / slots * 100; });
      var top = Math.max.apply(null, shares);
      var dev = 0;
      for (var j = 0; j < 5; j++) dev = Math.max(dev, Math.abs(shares[j] - stakes[j] / total * 100));
      mTop.set(top.toFixed(1));
      mDev.set(dev.toFixed(1));
      mSlots.set(api.fmt(slots));
      draw(shares, total);
    }

    function draw(shares, total) {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, top = 40, rowH = Math.min(40, (h - 90) / 5);
      var colors = ['#f0b429', '#37d6c2', '#9a8cf8', '#4aa8e0', '#5bd97a'];
      for (var i = 0; i < 5; i++) {
        var y = top + i * rowH;
        var expected = stakes[i] / total * 100;
        ctx.textAlign = 'left';
        ctx.font = '600 11px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(200,215,235,0.95)';
        ctx.fillText(names[i], padX, y + 12);
        // شريط الحصّة (خط رفيع) وشريط النتيجة (عريض)
        var bx = padX + 42, bw = w - bx - 110;
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(bx, y + 2, bw, 18);
        ctx.fillStyle = colors[i] + '55';
        ctx.fillRect(bx, y + 2, bw * expected / 100, 18);
        ctx.fillStyle = colors[i];
        ctx.fillRect(bx, y + 2, bw * shares[i] / 100, 18);
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath(); ctx.moveTo(bx + bw * expected / 100, y); ctx.lineTo(bx + bw * expected / 100, y + 22); ctx.stroke();
        ctx.textAlign = 'right';
        ctx.font = '600 10.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = '#eaf1fa';
        ctx.fillText(shares[i].toFixed(1) + '%', w - 34, y + 15);
        ctx.fillStyle = 'rgba(150,175,205,0.8)';
        ctx.font = '500 9.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillText('stake ' + (stakes[i] / total * 100).toFixed(0) + '%', w - 34, y + 27);
      }
      ctx.textAlign = 'left';
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('الشريط الباهت = الحصّة، والغامق = نصيبه الفعلي من البلوكات. الخط الأبيض = الحصّة المتوقعة.',
        'Faint bar = stake, solid = actual share of slots. White line = expected share.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> إثبات الحصّة بيحوّل الأمان لتكلفة رأس مال: عشان تكسب لازم تشتري حصّة، ولو غشّيت بتخسرها. الوزن بالحصّة، لكن النتيجة الفردية عشوائية.',
      '<b>Takeaway:</b> Proof of stake turns security into a capital cost: to win you must buy stake, and cheating forfeits it. Weight follows stake, but any single outcome is random.'));

    run();
    st.onDraw(function () { run(); });
  }
});
