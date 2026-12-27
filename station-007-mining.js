LAB.define({
  id: 'mining', num: 7, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3l7 7-4 4-7-7 4-4z"/><path d="M10 7L4 13l7 7 6-6"/></svg>',
  title: { ar: 'التعدين: دوّر على الـnonce بنفسك', en: 'Mining: hunt the nonce yourself' },
  subtitle: { ar: 'إثبات العمل', en: 'Proof of work' },
  card: { ar: 'جرّب ملايين الـnonces بـ SHA-256 حقيقي لحد ما تلاقي بصمة تحت الهدف. العدّاد حقيقي، والوقت حقيقي.', en: 'Try millions of nonces with real SHA-256 until a hash falls under the target. The counter is real, the timing is real.' },
  fact: {
    ar: 'المعدّن بيغيّر الـnonce (32 بت) ويعيد حساب بصمة الرأس لحد ما تطلع أقل من الهدف. الهدف في البيتكوين بيتعبّر عنه بـ"bits" وبيتحوّل لعدد. مع صعوبة d، الهدف = هدف الشبكة الأصلي ÷ d، وعدد المحاولات المتوقع = 2^256 ÷ (الهدف+1). الصعوبة الحالية للبيتكوين بمئات التريليونات، يعني المحاولات المتوقعة أكبر من 10^23 لكل بلوك.',
    en: 'A miner varies the 32-bit nonce and re-hashes the header until the digest falls below the target. Bitcoin expresses the target in "bits", which converts to a number. At difficulty d the target is the genesis target divided by d, and the expected attempts are 2^256 / (target+1). Bitcoin difficulty today is in the hundreds of trillions, so expected work per block exceeds 10^23 hashes.'
  },
  plain: {
    ar: [
      "التعدين مش حل لغز ذكي، ده بحث أعمى. المعدّن عنده رأس بلوك ثابت، وفيه حقل واحد يقدر يحرّكه بسرعة اسمه nonce، وهو مجرد رقم. بيحط رقم، يحسب بصمة الرأس، ويبص: هل البصمة دي أقل من الهدف المطلوب؟ لو لأ، يزوّد الرقم واحد ويعيد. مفيش أي إشارة تقوله «قربت» أو «ابعد» — كل محاولة مستقلة تمامًا عن اللي قبلها، والبصمة الجديدة شكلها عشوائي مهما كان الرقم اللي قبله.",
      "تخيّلها زي ما ترمي زهر وعايز رقم معيّن: كل رمية مستقلة، ومعرفتك بالرمية اللي فاتت ما بتفيدكش في اللي جاية. اللي بيتغيّر هو عدد الرميات اللي هتقعدها، وده اللي بيتحكم فيه الهدف.",
      "الأرقام على الشاشة كلها بتتحسب قدامك. لو الهدف «صفرين هيكس»، فكل خانة هيكس فيها 16 احتمال، يعني احتمال إن أي محاولة تنجح = 1/256، والمتوقع إنك تقعد 16^2 = 256 محاولة — وده اللي مكتوب في سطر «المتوقع». شريط التقدّم مش نسبة محاولات خلصت، ده احتمال إنك تكون لقيت بعد العدد الحالي من المحاولات، وبيتحسب بالمعادلة 1 ناقص e أس (سالب المحاولات ÷ المتوقع)، فبيقرّب من 100% كل ما تعدّي 256 محاولة، وما بيوصلهاش أبدًا. عدّاد «محاولات» بيعدّ فعلًا، و«سرعة» بتقسم العدد على الثواني اللي عدّت، والـnonce اللي بيظهر جوه الصندوق هو الرقم اللي نجح فعلًا مع بصمته الحقيقية.",
      "الفايدة خارج الدرس إنك بتفهم ليه أمن البيتكوين بيتقاس بفاتورة كهرباء وأجهزة، مش بذكاء: أي حد عنده نفس المعدّات بيقدر يعمل نفس الشغل، واللي بيمنع التلاعب هو إن التلاعب يكلّف نفس التكلفة من الأول."
    ],
    en: [
      "Mining is not a clever puzzle, it is a blind search. A miner holds a fixed block header containing one field it can move quickly, the nonce, which is just a number. It picks a number, hashes the header, and looks: is this digest below the required target? If not, it adds one and tries again. Nothing tells it that it is getting warmer or colder. Every attempt is independent of the last, and the next digest looks random no matter what the previous number was.",
      "Think of rolling a die hoping for one particular face. Each roll stands alone, and knowing the last roll does not help with the next one. What changes is how many rolls you end up paying for, and that is what the target controls.",
      "Every number on the screen is computed in front of you. With a target of two hex zeros, each hex character has sixteen possible values, so any single attempt succeeds with probability 1/256, and the expected wait is 16^2 = 256 attempts, which is the figure printed as \"expected\". The progress bar is not the share of attempts completed; it is the chance that you would have found a result after the attempts made so far, computed as one minus e to the power of minus attempts over expected. It climbs toward 100 percent past 256 attempts and never quite arrives. The attempts counter really counts, the hash rate divides that count by the seconds elapsed, and the nonce shown inside the box is the value that actually succeeded, printed with its real digest.",
      "What you carry away is why Bitcoin's security is priced in electricity and hardware rather than in cleverness: anyone with the same equipment can do the same work, and what stops tampering is that tampering costs the same as starting over."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> ابدأ بصعوبة «صفر واحد» (سهلة)، بعدين زوّد لصفرين وتلاتة. كل صفر زيادة = 16 مرة شغل.',
    en: '<b>Try this:</b> start at "one zero" (easy), then move to two and three. Each extra zero multiplies the work by 16.'
  },
  task: { ar: 'لاقي nonce ببصمة تبدأ بصفرين على الأقل.', en: 'Find a nonce whose hash starts with at least two zeros.' },
  schematic: false,
  source: { label: 'Bitcoin whitepaper §4 — Proof-of-Work', url: 'https://bitcoin.org/bitcoin.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var zeros = 2;              // عدد الأصفار الهيكس المطلوبة
    var running = false, attempts = 0, found = null, rate = 0, t0 = 0, startAttempts = 0;
    var goal = api.goal(api.t('لسه ما لقيتش — اضغط «ابدأ التعدين».', 'Nothing found yet — press "Start mining".'));

    var mTries = api.metric({ label: { ar: 'محاولات', en: 'Attempts' } });
    var mRate = api.metric({ label: { ar: 'سرعة', en: 'Hash rate' }, unit: 'H/s' });
    var mFound = api.metric({ label: { ar: 'الـnonce', en: 'Nonce' } });
    var mHash = api.metric({ label: { ar: 'البصمة', en: 'Hash' } });

    var diffSlider = api.ui.slider(api.panel, {
      label: { ar: 'الصعوبة (أصفار بادئة)', en: 'Difficulty (leading zeros)' }, min: 1, max: 5, step: 1, value: zeros,
      format: function (v) { return '\u2066' + v + (v === 1 ? ' zero' : ' zeros') + ' ≈ 1/' + api.fmt(Math.pow(16, v)) + '\u2069'; },
      oninput: function (v) { zeros = v; reset(); }
    });
    var startBtn = api.ui.button(api.panel, {
      label: { ar: 'ابدأ التعدين', en: 'Start mining' },
      onclick: function () { if (running) { running = false; startBtn.setLabel(api.t('ابدأ التعدين', 'Start mining')); } else { start(); } }
    });
    api.ui.button(api.panel, {
      label: { ar: 'صفّر', en: 'Reset' },
      onclick: function () { running = false; startBtn.setLabel(api.t('ابدأ التعدين', 'Start mining')); reset(); }
    });

    var base = {
      version: '20000000',
      prev: '00000000000000000002a7c4c1e48d76c5a37902165a270156b7a8d72728a054',
      merkle: '4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b',
      time: '6553f100',
      bits: '1d00ffff'
    };
    function headerHex(nonce) {
      var n = ('00000000' + (nonce >>> 0).toString(16)).slice(-8);
      return base.version + base.prev + base.merkle + base.time + base.bits + n;
    }
    function ok(hash, z) {
      for (var i = 0; i < z; i++) if (hash[i] !== '0') return false;
      return true;
    }
    function reset() { running = false; attempts = 0; found = null; rate = 0; mTries.set('0'); mFound.set('—'); mHash.set('—'); draw(); }

    function start() {
      running = true; attempts = 0; found = null; t0 = performance.now(); startAttempts = 0;
      startBtn.setLabel(api.t('إيقاف', 'Stop'));
      step();
    }
    function step() {
      if (!running) return;
      var budget = 20000;           // دفعة صغيرة كل إطار حتى تبقى الواجهة مستجيبة
      for (var i = 0; i < budget; i++) {
        var nonce = attempts;
        var h = B.sha256hex(B.sha256(headerHex(nonce)));
        attempts++;
        if (ok(h, zeros)) { found = { nonce: nonce, hash: h }; running = false; break; }
      }
      var dt = (performance.now() - t0) / 1000;
      rate = dt > 0.05 ? Math.round(attempts / dt) : 0;
      mTries.set(api.fmt(attempts));
      mRate.set(rate > 0 ? api.fmt(rate) : '—');
      if (found) {
        startBtn.setLabel(api.t('ابدأ التعدين', 'Start mining'));
        mFound.set(String(found.nonce));
        mHash.set(found.hash.slice(0, 12) + '…');
        goal.set(true, api.t('لقيت nonce = ' + found.nonce + ' بعد ' + api.fmt(attempts) + ' محاولة (بصمة تبدأ بـ' + zeros + ' أصفار).',
          'Found nonce = ' + found.nonce + ' after ' + api.fmt(attempts) + ' tries (hash starts with ' + zeros + ' zeros).'));
      } else {
        setTimeout(step, 0);
      }
      draw();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 26;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('الهدف: بصمة تبدأ بـ ' + zeros + ' أصفار هيكس', 'Target: hash starting with ' + zeros + ' hex zeros'), padX, 20);

      // شريط تقدّم تقريبي: الاحتمال التراكمي بعد attempts محاولة
      var expected = Math.pow(16, zeros);
      var p = 1 - Math.exp(-attempts / expected);
      var bx = padX, by = 34, bw = w - padX * 2, bh = 12;
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = found ? '#5bd97a' : '#f0b429';
      ctx.fillRect(bx, by, bw * Math.min(1, p), bh);
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.9)';
      ctx.fillText(api.t('احتمال النجاح بعد المحاولات الحالية: ' + (p * 100).toFixed(1) + '%', 'Chance after current attempts: ' + (p * 100).toFixed(1) + '%'), bx, by + 26);
      ctx.fillText(api.t('المتوقع: ' + api.fmt(expected) + ' محاولة لكل بلوك عند الصعوبة دي', 'Expected: ' + api.fmt(expected) + ' tries per block at this difficulty'), bx, by + 42);

      // لوحة الـnonce المتغيّر
      var y = by + 66;
      ctx.font = '500 10px ui-monospace,Menlo,Consolas,monospace';
      var shown = found ? found.nonce : attempts;
      ctx.fillStyle = 'rgba(12,20,33,0.95)';
      ctx.strokeStyle = '#24374f';
      ctx.fillRect(bx, y, bw, 62);
      ctx.strokeRect(bx, y, bw, 62);
      ctx.fillStyle = 'rgba(150,175,205,0.85)';
      ctx.fillText('header = version|prev|merkle|time|bits|nonce', bx + 10, y + 16);
      ctx.fillStyle = '#eaf1fa';
      ctx.fillText(headerHex(shown).slice(0, 48) + '…', bx + 10, y + 34);
      ctx.fillStyle = '#5bd97a';
      ctx.fillText('nonce = ' + ('00000000' + (shown >>> 0).toString(16)).slice(-8) + '  (' + shown + ')', bx + 10, y + 52);

      // آخر بصمة
      var lastHash = found ? found.hash : B.sha256hex(B.sha256(headerHex(attempts)));
      ctx.font = '700 12px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = found ? '#5bd97a' : '#f7b23f';
      ctx.fillText(lastHash.slice(0, 40), bx, y + 90);
      ctx.fillText(lastHash.slice(40), bx, y + 108);
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('كل محاولة = حساب SHA-256 كامل على الـ80 بايت، مرتين زي البيتكوين.', 'Each attempt = a full SHA-256 over the 80 bytes, twice, as in Bitcoin.'), bx, y + 128);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> إثبات العمل مش لغز ذكي، هو بحث أعمى عن رقم. صعوبته بتتحوّل لرقم واحد: كام محاولة في المتوسط — وده اللي بيحدد تكلفة الأمان.',
      '<b>Takeaway:</b> Proof of work is not a clever puzzle, it is a blind search for a number. Its difficulty reduces to one figure: how many attempts on average, which is what sets the cost of security.'));

    reset();
    st.onDraw(function () { draw(); });
    // المحطة بتبدأ التعدين لوحدها عشان الزائر يشوف العدّاد بيجري فورًا.
    setTimeout(function () { if (!running) start(); }, 350);
    api.onCleanup(function () { running = false; });
  }
});
