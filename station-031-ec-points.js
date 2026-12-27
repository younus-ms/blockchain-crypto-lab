LAB.define({
  id: 'ec-points', num: 31, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 18c6 0 6-12 12-12s6 12 6 12"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="6" r="1.6"/></svg>',
  title: { ar: 'منحنى secp256k1: نقطة + نقطة = نقطة', en: 'The secp256k1 curve: point plus point is a point' },
  subtitle: { ar: 'الرياضيات', en: 'The maths' },
  card: { ar: 'شوف جمع نقطتين على المنحنى، والأرقام الحقيقية لمضاعفات G على secp256k1.', en: 'Watch two points add on the curve, with the real numbers for multiples of G on secp256k1.' },
  fact: {
    ar: 'المفتاح العام في البيتكوين = المفتاح الخاص × نقطة ثابتة اسمها G، بحساب «الضرب» على المنحنى: y² = x³ + 7 فوق عدد أولي كبير. الجمع هندسيًا: خط بين النقطتين يقطع المنحنى في نقطة ثالثة، وانعكاسها هو الناتج. الرسم هنا توضيحي على الأعداد الحقيقية (شكل المنحنى)، لكن الأرقام المعروضة (إحداثيات 1G..5G) محسوبة على secp256k1 الحقيقي.',
    en: 'A Bitcoin public key is the private key times a fixed point G, using "multiplication" on the curve y² = x³ + 7 over a large prime. Addition is geometric: a line through two points meets the curve at a third point, and its reflection is the sum. The drawing here is illustrative over the reals, but the numbers shown (coordinates of 1G..5G) are computed on real secp256k1.'
  },
  plain: {
    ar: [
      "المنحنى اللي بتبني عليه البيتكوين وإيثريوم اسمه secp256k1، ومعادلته y² = x³ + 7 فوق عدد أولي كبير. المفتاح العام نقطة على المنحنى، والمفتاح الخاص رقم، والعلاقة بينهم إن المفتاح العام = الخاص × نقطة ثابتة اسمها G، بمعنى إنك بتجمع G على نفسها بعدد المرات. الجمع على المنحنى هندسي: ترسم خط بين نقطتين، الخط بيقطع المنحنى في نقطة تالتة، وبترد النقطة دي حول المحور الأفقي، والناتج هو المجموع.",
      "تخيّلها زي كورة بلياردو على طاولة ليها حدود غريبة: تضرب الكورة، ترتد عن الحرف، وتوصل لنقطة معينة. نفس الحركة بتتكرر بنفس القواعد كل مرة، والنتيجة محددة تمامًا لكن شكلها عشوائي.",
      "في الشاشة: الرسم توضيحي على الأعداد الحقيقية عشان تشوف شكل المنحنى والنقط P وQ ومجموعهم، لأن الشكل الحقيقي على عدد أولي كبير مش قابل للرسم. لكن الأرقام اللي تحت الرسم حقيقية: البرنامج بيحسب k×G على secp256k1 الحقيقي لمنزلق من 1 لـ12، وبينطبع أول خانات x وy. عند k=1 بتطلع إحداثيات G نفسها، وعند 2 و3 و4 الأرقام بتتغيّر تمامًا كل مرة، لأن الجمع على المنحنى بيخلط الإحداثيات في دالة غير خطية.",
      "الفايدة خارج الدرس إن صعوبة استخراج المفتاح الخاص من العام اسمها «مسألة اللوغاريتم المتقطّع»، وهي المسألة اللي بتخلي محافظ العملات آمنة. لو حد لقى طريقة سريعة لحلها، كل التوقيعات في الدنيا بتقع في يوم واحد."
    ],
    en: [
      "The curve Bitcoin and Ethereum build on is called secp256k1, with the equation y² = x³ + 7 over a large prime. A public key is a point on the curve, a private key is a number, and the public key is the private key times a fixed point G, meaning G added to itself that many times. Addition on the curve is geometric: draw a line through two points, the line meets the curve at a third point, reflect that point across the horizontal axis, and the reflection is the sum.",
      "Think of a billiard ball on a table with peculiar cushions. You strike it, it bounces off the edge, and it lands somewhere specific. The same stroke follows the same rules every time, and the result is fully determined while looking random.",
      "On screen the drawing is illustrative over the real numbers so you can see the curve and the points P, Q and their sum, because the real shape over a huge prime cannot be drawn. The numbers below it are real: the program computes k×G on actual secp256k1 for a slider from one to twelve and prints the first characters of x and y. At k=1 you get G's own coordinates, and at 2, 3 and 4 the values change completely each time, because point addition folds the coordinates through a non-linear function.",
      "What carries outside the classroom is that recovering a private key from a public one is the discrete logarithm problem, and that problem is what keeps wallets safe. Anyone who found a fast way to solve it would break every signature in the world on the same day."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد المضاعف من 1 لـ5 وشوف الإحداثيات وهي بتتغيّر — دي أرقام حقيقية مش تقريب.',
    en: '<b>Try this:</b> raise the multiplier from 1 to 5 and watch the coordinates move — these are real values, not approximations.'
  },
  schematic: true,
  source: { label: 'SEC 2 — Recommended Elliptic Curve Domain Parameters (secp256k1)', url: 'https://www.secg.org/sec2-v2.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var k = 3;
    var mX = api.metric({ label: { ar: 'x', en: 'x' } });
    var mY = api.metric({ label: { ar: 'y', en: 'y' } });

    api.ui.slider(api.panel, { label: { ar: 'المضاعف k (k×G)', en: 'Multiplier k (k×G)' }, min: 1, max: 12, step: 1, value: k,
      format: function (v) { return String(v); }, oninput: function (v) { k = v; render(); } });

    function render() {
      var P = B.secp.pointMul(BigInt(k), { x: B.secp.Gx, y: B.secp.Gy });
      var xh = P.x.toString(16), yh = P.y.toString(16);
      mX.set(xh.slice(0, 10) + '…');
      mY.set(yh.slice(0, 10) + '…');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var cx = w * 0.5, cy = h * 0.62, sx = w * 0.11, sy = h * 0.5;
      // محاور
      ctx.strokeStyle = 'rgba(36,55,79,0.9)';
      ctx.beginPath(); ctx.moveTo(30, cy); ctx.lineTo(w - 20, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 14); ctx.lineTo(cx, h - 18); ctx.stroke();
      // منحنى y² = x³ - 3x + 3 (نموذج توضيحي على الأعداد الحقيقية)
      ctx.strokeStyle = '#37d6c2';
      ctx.lineWidth = 1.8;
      for (var s = -1; s <= 1; s += 2) {
        ctx.beginPath();
        var started = false;
        for (var px = -2.2; px <= 2.6; px += 0.02) {
          var yy = px * px * px - 3 * px + 3;
          if (yy < 0) { started = false; continue; }
          var py = s * Math.sqrt(yy);
          var X = cx + px * sx, Y = cy - py * sy * 0.55;
          if (!started) { ctx.moveTo(X, Y); started = true; } else ctx.lineTo(X, Y);
        }
        ctx.stroke();
      }
      // نقاط توضيحية
      function pt(px, py, color, label) {
        var X = cx + px * sx, Y = cy - py * sy * 0.55;
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(X, Y, 5, 0, Math.PI * 2); ctx.fill();
        ctx.textAlign = 'center';
        ctx.font = '600 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = color;
        ctx.fillText(label, X, Y - 10);
      }
      pt(-1.5, 1.5, '#f7b23f', 'P');
      pt(0.5, 1.32, '#9a8cf8', 'Q');
      pt(1.9, -0.9, '#5bd97a', 'P+Q');
      // خط بين P و Q
      ctx.strokeStyle = 'rgba(247,178,63,0.6)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx - 1.5 * sx, cy - 1.5 * sy * 0.55);
      ctx.lineTo(cx + 2.2 * sx, cy - (-0.55) * sy * 0.55);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الرسم توضيحي على الأعداد الحقيقية — الأرقام تحت حقيقية على secp256k1', 'The drawing is illustrative over the reals — the numbers below are real secp256k1'), 24, 18);
      ctx.font = '500 9.5px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText('k×G  x = 0x' + xh.slice(0, 40), 24, h - 40);
      ctx.fillText('     y = 0x' + yh.slice(0, 40), 24, h - 22);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المفتاح العام نقطة، والتوقيع معادلة على النقطة. صعوبة استخراج المفتاح الخاص = مسألة اللوغاريتم المتقطّع على المنحنى.',
      '<b>Takeaway:</b> A public key is a point and a signature is an equation on that point. Recovering the private key means solving the discrete logarithm on the curve.'));

    render();
    st.onDraw(function () { render(); });
  }
});
