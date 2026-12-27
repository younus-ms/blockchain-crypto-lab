// ==========================================================================
// Blockchain & Crypto Lab — المحرّك الأساسي (core)
// مسؤول عن أربعة أشياء فقط:
//   1) تسجيل المحطات العشر (كل محطة ملف مستقل يسجّل نفسه عبر LAB.define).
//   2) اللغة: عربي/إنجليزي مع حفظ اختيار المستخدم على جهازه.
//   3) التنقّل بين الصفحة الرئيسية والمحطات عبر الـ hash في العنوان (#/s3).
//   4) المكوّنات المشتركة: المنزلقات، بطاقات الأرقام، ولوحة الرسم canvas
//      مع ضبط دقة الشاشة (devicePixelRatio) وإعادة الرسم عند تغيير الحجم.
// كل محطة تستقبل كائن api وتبني داخله واجهتها ورسمها بنفسها.
// ==========================================================================
/* Blockchain & Crypto Lab — core: routing, i18n, controls, canvas stage */
(function () {
  'use strict';

  var LAB = (window.LAB = window.LAB || { stations: [] });
  // سجل المحطات: كل ملف محطة ينادي LAB.define({...}) وقت التحميل.
  // الترتيب على الشاشة يعتمد على s.num وليس على ترتيب التحميل.
  LAB.define = function (s) { LAB.stations.push(s); };

  var LS_LANG = 'bcl.lang';
  var DEFAULT_LANG = 'ar';
  // اللغة الحالية: تُقرأ من ?lang=ar|en في العنوان (مفيدة للعرض على بروجكتور)،
  // وإلا من localStorage، وإلا العربية. أي اختيار جديد يُحفظ كافتراضي على الجهاز.
  LAB.lang = (function () {
    try {
      var forced = new URLSearchParams(location.search).get('lang');
      if (forced === 'ar' || forced === 'en') return forced;
    } catch (e) {}
    try { return localStorage.getItem(LS_LANG) || DEFAULT_LANG; } catch (e) { return DEFAULT_LANG; }
  })();
  LAB.t = function (ar, en) { return LAB.lang === 'ar' ? ar : en; };
  // اختيار النص المناسب من كائن {ar, en}. كل نص في المحطات يُكتب بالشكل ده
  // حتى تبقى كل محطة ثنائية اللغة بدون تكرار منطق اللغة.
  LAB.pick = function (o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[LAB.lang] != null ? o[LAB.lang] : o.en;
  };
  // تنسيق الأرقام: فاصلة آلاف (1,234) وعدد منازل عشرية محدد.
  // مهم للقراءة السريعة على الشاشة، ويُستخدم في بطاقات الأرقام كلها.
  LAB.fmt = function (v, d) {
    if (v == null || isNaN(v)) return '—';
    var n = Number(v);
    var s = (d == null) ? String(Math.round(n)) : n.toFixed(d);
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // أيقونات SVG مضمّنة (بدون أي ملف خارجي)، تُستخدم في الترويسة والبطاقات.
  var ICON = {
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.1.9 1.8V17h5.2v-1.3c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
  };

// تصنيفات المحطات الستة. كل محطة تعلن تصنيفها في تعريفها (category)،
// والفهرس يستخدم هذه القائمة للفلترة والعرض.
LAB.CATS = [
  { id: 'foundations', ar: 'الأساسيات: هاش وسلاسل', en: 'Foundations: hash & chain', color: '#37d6c2' },
  { id: 'consensus',   ar: 'الإجماع والتعدين',      en: 'Consensus & mining',        color: '#f7b23f' },
  { id: 'tx',          ar: 'المعاملات والمحافظ',     en: 'Transactions & wallets',    color: '#9a8cf8' },
  { id: 'evm',         ar: 'العقود والـ EVM',        en: 'Contracts & the EVM',       color: '#ef6472' },
  { id: 'scaling',     ar: 'التوسّع والطبقات',       en: 'Scaling & layers',          color: '#4aa8e0' },
  { id: 'economics',   ar: 'الاقتصاد والخصوصية',    en: 'Economics & privacy',       color: '#5bd97a' }
];
LAB.cat = function (id) {
  for (var i = 0; i < LAB.CATS.length; i++) if (LAB.CATS[i].id === id) return LAB.CATS[i];
  return { id: id || '', ar: '', en: '', color: '#93a6c0' };
};
LAB.ICON = ICON;

  var app = document.getElementById('app');
  var rafId = null;
  var cleanupFns = [];
  var stageRefs = [];

  // تنظيف كامل قبل الانتقال لمحطة أخرى: إيقاف حلقة الرسم (requestAnimationFrame)،
  // فصل ResizeObserver، وتنفيذ أي دالة تنظيف سجّلتها المحطة.
  // بدون ذلك تبقى حلقات رسم تعمل في الخلفية وتستهلك المعالج.
  function stopAll() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    stageRefs.forEach(function (fn) { try { fn(); } catch (e) {} });
    stageRefs = [];
    cleanupFns.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanupFns = [];
  }

  /* ---------------- controls ---------------- */
  function ctl(panel, label) {
    var d = document.createElement('div');
    d.className = 'ctl';
    d.innerHTML = '<div class="ctl-head"><span class="ctl-label">' + label + '</span><span class="ctl-val"></span></div>';
    panel.appendChild(d);
    return d;
  }

  var ui = {
    // منزلق (range input): يبني عنوانًا + قيمة حالية + شريط سحب،
    // وينادي o.oninput مع كل حركة. o.format تتحكم في شكل الرقم المعروض.
    // اتجاه الشريط LTR دائمًا حتى لا ينقلب سلوك السحب في الواجهة العربية.
    slider: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var valEl = d.querySelector('.ctl-val');
      var inp = document.createElement('input');
      inp.type = 'range';
      inp.className = 'range';
      inp.min = o.min; inp.max = o.max; inp.step = o.step == null ? 1 : o.step;
      inp.value = o.value;
      d.appendChild(inp);
      var fmt = o.format || function (v) { return LAB.fmt(v, o.digits); };
      function show() { valEl.textContent = fmt(Number(inp.value)); }
      inp.addEventListener('input', function () { show(); if (o.oninput) o.oninput(Number(inp.value)); });
      show();
      return {
        input: inp,
        set: function (v) { inp.value = v; show(); },
        get value() { return Number(inp.value); }
      };
    },
    // أزرار اختيار (segmented): خيار واحد ظاهر كـ«مفعّل». تُستخدم للاختيار بين
    // حالتين أو أكثر (نحاس/حديد، شقّ مفتوح/مقفول).
    segmented: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var seg = document.createElement('div');
      seg.className = 'seg';
      var btns = o.options.map(function (op) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'seg-btn';
        b.textContent = LAB.pick(op.label);
        b.addEventListener('click', function () {
          btns.forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on');
          if (o.onchange) o.onchange(op.value);
        });
        seg.appendChild(b);
        return b;
      });
      d.appendChild(seg);
      if (o.value != null) {
        var i = o.options.map(function (x) { return x.value; }).indexOf(o.value);
        if (i >= 0) btns[i].classList.add('on');
      }
      return { select: function (v) { btns.forEach(function (x) { x.classList.remove('on'); }); var i = o.options.map(function (x) { return x.value; }).indexOf(v); if (i >= 0) btns[i].classList.add('on'); } };
    },
    // مفتاح تشغيل/إيقاف بسيط فوق نفس نمط الأزرار، مع نص مختلف لكل حالة.
    toggle: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var seg = document.createElement('div');
      seg.className = 'seg';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'seg-btn' + (o.value ? ' on' : '');
      b.textContent = LAB.pick(o.onLabel || { ar: 'مفعّل', en: 'On' });
      var offLabel = LAB.pick(o.offLabel || { ar: 'متوقف', en: 'Off' });
      var onLabel = LAB.pick(o.onLabel || { ar: 'مفعّل', en: 'On' });
      var state = !!o.value;
      function paint() { b.textContent = state ? onLabel : offLabel; b.classList.toggle('on', state); }
      b.addEventListener('click', function () { state = !state; paint(); if (o.onchange) o.onchange(state); });
      seg.appendChild(b);
      d.appendChild(seg);
      paint();
      return { get value() { return state; }, set: function (v) { state = !!v; paint(); } };
    },
    // زر تنفيذ فعل (إطلاق جسيمات، جرعة، عكس الزمن...). يُعيد مقبضًا
    // لتغيير نص الزر لاحقًا (مثل: تشغيل/إيقاف مؤقت).
    text: function (panel, o) {
      // حقل نص قصير (بحث/إدخال): يُستخدم في محطات تحتاج نصًا من الطالب مثل محطة الهاش.
      var d = ctl(panel, LAB.pick(o.label));
      var inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'search';
      inp.style.width = '100%';
      inp.value = o.value || '';
      inp.maxLength = o.maxLength || 40;
      inp.addEventListener('input', function () { if (o.oninput) o.oninput(inp.value); });
      d.appendChild(inp);
      return { el: inp, get value() { return inp.value; }, set: function (v) { inp.value = v; } };
    },
    button: function (panel, o) {
      var d = document.createElement('div');
      d.className = 'ctl';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.innerHTML = LAB.pick(o.label);
      b.addEventListener('click', function () { if (o.onclick) o.onclick(b); });
      d.appendChild(b);
      panel.appendChild(d);
      return { el: b, setLabel: function (html) { b.innerHTML = html; } };
    }
  };
  /* ---------------- رسم بياني مشترك ---------------- */
  // محاور + شبكة + دالة تحويل إحداثيات، تستخدمها المحطات اللي فيها منحنيات.
  // بيرجّع X(v) وY(v) لتحويل قيم البيانات لإحداثيات اللوحة.
  LAB.plot = function (ctx, o) {
    var x = o.x, y = o.y, w = o.w, h = o.h;
    var xmin = o.xmin, xmax = o.xmax, ymin = o.ymin, ymax = o.ymax;
    var X = function (v) { return x + (v - xmin) / (xmax - xmin) * w; };
    var Y = function (v) { return y + h - (v - ymin) / (ymax - ymin) * h; };
    ctx.save();
    ctx.strokeStyle = 'rgba(120,150,185,0.18)';
    ctx.lineWidth = 1;
    for (var i = 0; i <= 4; i++) {
      var gy = y + h * i / 4;
      ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
    }
    for (var j = 0; j <= 4; j++) {
      var gx = x + w * j / 4;
      ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(150,175,205,0.5)';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
    ctx.restore();
    return { X: X, Y: Y, x: x, y: y, w: w, h: h, x0: xmin, x1: xmax, y0: ymin, y1: ymax };
  };
  // رسم منحنى من دالة f(x) على مدى [xmin,xmax]
  LAB.curve = function (ctx, P, f, color, width) {
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = width || 2;
    ctx.beginPath();
    var first = true;
    for (var i = 0; i <= 160; i++) {
      var t = i / 160;
      var vx = P.x0 + t * (P.x1 - P.x0);
      var vy = f(vx);
      if (!isFinite(vy)) { first = true; continue; }
      if (first) { ctx.moveTo(P.X(vx), P.Y(vy)); first = false; }
      else ctx.lineTo(P.X(vx), P.Y(vy));
    }
    ctx.stroke();
    ctx.restore();
  };

  LAB.ui = ui;

  /* ---------------- stage ---------------- */
  // لوحة الرسم: تنشئ canvas داخل الحاوية، وتضبط أبعادها الفيزيائية على
  // devicePixelRatio حتى لا تبدو ضبابية على شاشات retina، وتراقب تغيّر العرض
  // بـ ResizeObserver ثم تنادي onDraw. الارتفاع محسوب من النسبة o.ratio
  // ليبقى الشكل ثابتًا على أي عرض شاشة.
  function makeStage(host, o) {
    o = o || {};
    var cv = document.createElement('canvas');
    cv.className = 'cv';
    host.appendChild(cv);
    var ctx = cv.getContext('2d');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = 0, H = 0;
    var ratio = o.ratio || 0.58;
    var drawFn = o.onDraw || null;
    var api = {
      ctx: ctx, canvas: cv,
      get w() { return W; }, get h() { return H; },
      fit: fit, redraw: fit,
      // تسجيل دالة الرسم: تُنادى عند كل تغيير حجم، وإلا فإن ضبط أبعاد الـcanvas يمسح الرسم.
      onDraw: function (fn) { drawFn = fn; }
    };
    function fit() {
      var r = host.getBoundingClientRect();
      W = Math.max(300, Math.round(r.width));
      H = Math.max(170, Math.round(W * ratio));
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (o.onResize) o.onResize(W, H);
      if (drawFn) drawFn(ctx, W, H);
    }
    var ro = new ResizeObserver(function () { fit(); });
    ro.observe(host);
    stageRefs.push(function () { ro.disconnect(); });
    fit();
    return api;
  }

  // بطاقة رقم واحدة (metric): عنوان + قيمة + وحدة. تُعاد دالة set لتحديث القيمة
  // في كل إطار. القيمة تُغلَّف بمحرفَي LRI/PDI (U+2066/U+2069) حتى تظهر
  // الأرقام والوحدات بترتيب صحيح داخل واجهة RTL.
  function makeMetric(host, o) {
    var tile = document.createElement('div');
    tile.className = 'metric';
    tile.innerHTML = '<div class="m-val"><span class="m-num">—</span><span class="m-unit"></span></div><div class="m-lab"></div>';
    host.appendChild(tile);
    var numEl = tile.querySelector('.m-num');
    var unitEl = tile.querySelector('.m-unit');
    tile.querySelector('.m-lab').textContent = LAB.pick(o.label);
    if (o.unit) unitEl.textContent = LAB.pick(o.unit);
    return {
      el: tile,
      set: function (v, unit) { numEl.textContent = '\u2066' + v + '\u2069'; if (unit != null) unitEl.textContent = unit; },
      tone: function (color) { numEl.style.color = color || ''; }
    };
  }

  /* ---------------- chrome ---------------- */
  function headerHTML() {
    return '<header class="topbar"><div class="wrap topbar-in">' +
      '<a class="brand" href="#/" style="color:inherit"><span class="dot"></span>' +
      '<span><span class="bt">' + LAB.t('مختبر البلوك تشين', 'Blockchain Lab') + '</span>' +
      '<span class="bs">' + LAB.t('١٠٠ محطة · بلوك تشين وعملات رقمية', '100 STATIONS · CHAIN & CRYPTO') + '</span></span></a>' +
      '<span class="spacer"></span>' +
      '<div class="langswitch">' +
      '<button data-lang="ar" class="' + (LAB.lang === 'ar' ? 'on' : '') + '">عربي</button>' +
      '<button data-lang="en" class="' + (LAB.lang === 'en' ? 'on' : '') + '">EN</button>' +
      '</div></div></header>';
  }

  // حالة الفهرس: نص البحث + التصنيف المختار (فارغ = الكل). تُحفظ في الذاكرة فقط.
  var indexFilter = { q: '', cat: '' };

  function cardHTML(s) {
    var c = LAB.cat(s.category);
    return '<a class="fact-card" href="#/s' + s.num + '" data-cat="' + (s.category || '') + '">' +
      '<div class="fc-top"><span class="fc-num">' + (s.num < 10 ? '0' + s.num : s.num) + '</span>' +
      '<span class="fc-icon" style="color:' + c.color + ';background:' + c.color + '18;border-color:' + c.color + '38">' + (s.icon || ICON.spark) + '</span></div>' +
      '<h3>' + LAB.pick(s.title) + '</h3>' +
      '<p>' + LAB.pick(s.card) + '</p>' +
      '<span class="go"><span class="dot" style="background:' + c.color + '"></span>' + LAB.pick(c) + ' ' + ICON.next + '</span></a>';
  }

  // الفهرس: يُبنى مرة واحدة عند عرض الصفحة الرئيسية، والفلترة تتحكم في إظهار البطاقات
  // عبر سمة data-cat ونص البطاقة — بدون أي رسم أو تهيئة لمحطة غير مفتوحة.
  function applyFilter() {
    var q = (indexFilter.q || '').trim().toLowerCase();
    var cat = indexFilter.cat || '';
    var shown = 0;
    var cards = app.querySelectorAll('.fact-card');
    for (var i = 0; i < cards.length; i++) {
      var el = cards[i];
      var okCat = !cat || el.getAttribute('data-cat') === cat;
      var okQ = !q || el.getAttribute('data-search').indexOf(q) >= 0;
      var vis = okCat && okQ;
      el.style.display = vis ? '' : 'none';
      if (vis) shown++;
    }
    var counter = document.getElementById('idxCount');
    if (counter) counter.textContent = shown + ' / ' + LAB.stations.length;
    var empty = document.getElementById('idxEmpty');
    if (empty) empty.style.display = shown ? 'none' : '';
  }

  function homeHTML() {
    var list = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; });
    var cards = list.map(function (s) {
      var html = cardHTML(s);
      var search = (LAB.pick(s.title) + ' ' + LAB.pick(s.card) + ' ' + (s.title.en || '') + ' ' + (s.card.en || '')).toLowerCase();
      return html.replace('<a class="fact-card"', '<a data-search="' + search.replace(/"/g, '&quot;') + '" class="fact-card"');
    }).join('');

    var chips = '<button class="chip' + (indexFilter.cat ? '' : ' on') + '" data-cat="">' +
      LAB.t('الكل', 'All') + '</button>' +
      LAB.CATS.map(function (c) {
        return '<button class="chip' + (indexFilter.cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '" style="--c:' + c.color + '">' +
          LAB.pick(c) + '</button>';
      }).join('');

    return '<main class="wrap">' +
      '<section class="hero">' +
      '<span class="kicker">' + LAB.t('١٠٠ محطة · كلها بإيدك', '100 STATIONS · ALL HANDS-ON') + '</span>' +
      '<h1>' + LAB.t('مئة محطة… <em>تعدّن وتكسر وتفكّك</em> بنفسك', 'A hundred stations… <em>mine, break and rebuild</em> yourself') + '</h1>' +
      '<p class="lead">' + LAB.t(
        'كل محطة عملية بتعملها بإيدك: تعدّن بلوك وتشوف البحث عن الـnonce، تبني سلسلة هاش وتخرّب فيها، تشغّل عقدًا حقيقيًا على آلة EVM وتحسب الغاز، وتفتح ثغرة إعادة دخول بنفسك. الحسابات حقيقية (SHA-256، secp256k1، غاز إيثريوم) ومكتوب في SOURCES.md إيه الحقيقي وإيه المبسّط.',
        'Every station is something you do: mine a block and watch the nonce search, build a hash chain and tamper with it, run a real contract on an EVM and count the gas, and pull off a reentrancy attack yourself. The numbers are computed for real (SHA-256, secp256k1, Ethereum gas), and SOURCES.md says what is real and what is simplified.') + '</p>' +
      '</section>' +
      '<section class="idxbar">' +
      '<input id="idxSearch" class="search" type="search" placeholder="' + LAB.t('ابحث في المحطات…', 'Search stations…') + '" value="' + (indexFilter.q || '').replace(/"/g, '&quot;') + '">' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="idxcount" id="idxCount">' + LAB.stations.length + ' / ' + LAB.stations.length + '</div>' +
      '</section>' +
      '<section class="grid">' + cards + '</section>' +
      '<p class="idxempty" id="idxEmpty" style="display:none">' + LAB.t('مفيش محطة بالاسم ده. جرّب كلمة تانية.', 'No station matches that. Try another word.') + '</p>' +
      '<footer class="footer"><div class="cols"><span><b>' + LAB.t('مختبر البلوك تشين', 'Blockchain Lab') + '</b> — ' +
      LAB.t('محاكاة تعليمية، مش شبكة حقيقية ولا نصيحة استثمارية.', 'a teaching simulation, not a live network and not investment advice.') + '</span>' +
      '<span>' + LAB.t('الحسابات حقيقية · إيه المبسّط مكتوب في SOURCES.md', 'computation is real · what is simplified is listed in SOURCES.md') + '</span></div></footer>' +
      '</main>';
  }

  function bindIndex() {
    var input = document.getElementById('idxSearch');
    if (input) {
      input.addEventListener('input', function () { indexFilter.q = input.value; applyFilter(); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; indexFilter.q = ''; applyFilter(); } });
    }
    app.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        indexFilter.cat = b.getAttribute('data-cat');
        app.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        applyFilter();
      });
    });
    applyFilter();
  }

  function byNum(n) {
    for (var i = 0; i < LAB.stations.length; i++) if (LAB.stations[i].num === n) return LAB.stations[i];
    return null;
  }

  // بناء صفحة المحطة: الترقيم، العنوان، الجملة العلمية، لوحة الرسم،
  // بطاقات الأرقام، لوحة التحكم، «الخلاصة»، سطر المصدر، وأزرار التنقل.
  // «شرح مبسط»: قسم مطوي تحت سطر الفكرة مباشرة، فيه شرح بالعامية لكل محطة
  // لمن مالهوش خلفية تقنية. المحتوى في خاصية plain بتعريف المحطة:
  // { ar: ['فقرة', ...], en: ['paragraph', ...] }. مطوي افتراضيًا (details
  // من غير open) عشان الرسم واللوحة يفضلوا هم بؤرة الصفحة.
  function plainHTML(s) {
    if (!s.plain) return '';
    var paras = s.plain[LAB.lang] || s.plain.en || [];
    if (!paras.length) return '';
    return '<details class="plain"><summary>' +
      '<span class="psum">' + LAB.t('شرح مبسط', 'Plain explanation') + '</span>' +
      '<span class="pchev" aria-hidden="true">' + ICON.chev + '</span></summary>' +
      '<div class="pbody">' + paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div></details>';
  }

  function stationHTML(num) {
    var s = byNum(num);
    if (!s) return '';
    var total = LAB.stations.length;
    var rail = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; }).map(function (x) {
      return '<a href="#/s' + x.num + '" class="' + (x.num === num ? 'on' : '') + '" title="' + LAB.pick(x.title) + '">' + x.num + '</a>';
    }).join('');

    return '<div class="wrap"><nav class="rail">' + rail + '</nav></div>' +
      '<main class="wrap station">' +
      '<div class="eyebrow"><span>' + LAB.t('المحطة', 'STATION') + ' ' + num + ' / ' + total + '</span>' +
      '<span class="pill" style="background:' + LAB.cat(s.category).color + '18;border-color:' + LAB.cat(s.category).color + '55;color:' + LAB.cat(s.category).color + '">' + LAB.pick(LAB.cat(s.category)) + '</span>' +
      (s.schematic ? '<span class="pill">' + LAB.t('رسم توضيحي', 'schematic') + '</span>' : '') +
      '<span>' + LAB.pick(s.subtitle || { ar: '', en: '' }) + '</span></div>' +
      '<h1>' + LAB.pick(s.title) + '</h1>' +
      '<p class="fact">' + LAB.pick(s.fact) + '</p>' +
      plainHTML(s) +
      '<div class="station-grid">' +
      '<section class="card stage-card"><div class="stage"></div>' +
      '<div class="stage-note"><span>' + LAB.t('حرّك المتحكّمات وشوف الحساب بيتغيّر', 'Move the controls and watch the numbers move') + '</span>' +
      '<span class="badge">' + LAB.t('حساب حقيقي', 'computed for real') + '</span></div>' +
      '<div class="goal" style="display:none"></div>' +
      '<div class="metrics"></div></section>' +
      '<aside class="card controls"><h2>' + LAB.t('لوحة التحكم', 'CONTROLS') + '</h2>' +
      (s.task ? '<div class="task"><b>' + LAB.t('مهمتك', 'YOUR TASK') + '</b> ' + LAB.pick(s.task) + '</div>' : '') +
      '<div class="panel"></div>' +
      '<div class="hint">' + LAB.pick(s.tryThis || { ar: '', en: '' }) + '</div></aside>' +
      '</div>' +
      '<div class="takeaway"><div class="tk">' + ICON.spark + '</div><div class="tx"></div></div>' +
      '<div class="station-foot">' +
      '<span>' + LAB.t('المصدر', 'Source') + ': <a href="' + s.source.url + '" target="_blank" rel="noopener">' + s.source.label + '</a></span>' +
      '<span>' + LAB.t('الحساب حقيقي · إيه المبسّط مكتوب في SOURCES.md', 'computed for real · simplifications listed in SOURCES.md') + '</span>' +
      '</div>' +
      '<div class="navrow">' +
      '<button class="navbtn" id="prevBtn"' + (num <= 1 ? ' disabled' : '') + '>' + ICON.back + LAB.t('المحطة السابقة', 'Previous') + '</button>' +
      '<button class="navbtn" id="allBtn">' + ICON.grid + LAB.t('كل المحطات', 'All stations') + '</button>' +
      '<button class="navbtn" id="nextBtn"' + (num >= total ? ' disabled' : '') + '>' + LAB.t('المحطة التالية', 'Next') + ICON.next + '</button>' +
      '</div></main>';
  }

  // تشغيل المحطة: تجهيز كائن api الذي تستخدمه المحطة للوصول إلى
  // لوحة الرسم والتحكم والبطاقات وحلقة الرسم، ثم نداء s.init(api).
  // أي خطأ داخل محطة لا يُسقط التطبيق كله، بل يظهر مكان اللوحة فقط.
  function initStation(num) {
    var s = byNum(num);
    var stageEl = app.querySelector('.stage');
    var panelEl = app.querySelector('.panel');
    var metricsEl = app.querySelector('.metrics');
    var takeEl = app.querySelector('.takeaway .tx');
    var api = {
      t: LAB.t, pick: LAB.pick, fmt: LAB.fmt, lang: LAB.lang, num: num, station: s, ui: ui,
      panel: panelEl,
      stage: function (o) { return makeStage(stageEl, o); },
      metric: function (o) { return makeMetric(metricsEl, o); },
      setTakeaway: function (html) { takeEl.innerHTML = html; },
      // صندوق الهدف: يعرض للطالب هل أنجز المطلوب في المحطة (مثل: لقى nonce يبدأ بصفرين).
      goal: function (label) {
        var box = app.querySelector('.goal');
        box.style.display = '';
        var h = {
          set: function (ok, text) {
            box.className = 'goal ' + (ok ? 'ok' : 'no');
            box.innerHTML = '<span class="gdot"></span><span>' + (text != null ? text : label) + '</span>';
          }
        };
        h.set(false, label);
        return h;
      },
      anim: function (fn) {
        if (rafId) cancelAnimationFrame(rafId);
        var last = 0;
        // حلقة الرسم: requestAnimationFrame مع حساب فرق الزمن dt بالثواني
        // (محدود بـ 0.05 ثانية حتى لا تقفز الحركة بعد تجميد التبويب).
        // كل محطة تستخدم dt لتحريك فيزياء محاكاتها.
        function step(ts) {
          var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
          last = ts;
          try { fn(dt, ts / 1000); } catch (e) { console.error(e); cancelAnimationFrame(rafId); return; }
          rafId = requestAnimationFrame(step);
        }
        rafId = requestAnimationFrame(step);
      },
      onCleanup: function (fn) { cleanupFns.push(fn); }
    };
    try {
      s.init(api);
    } catch (err) {
      console.error('station init failed', err);
      stageEl.innerHTML = '<div style="padding:32px;color:#ef6472;font-size:14px">' +
        LAB.t('المحطة لم تُحمّل. افتح الـ console.', 'Station failed to load. Check the console.') + '</div>';
    }
  }

  // التوجيه: يقرأ العنوان (#/s3 مثلًا)، يعيد بناء الصفحة، يضبط اتجاه المستند
  // (rtl/ltr)، ويربط أزرار اللغة والتنقل. يُنادى عند كل تغيير في الـ hash.
  function render() {
    stopAll();
    var m = /^#\/s(\d+)$/.exec(location.hash || '');
    var num = m ? Number(m[1]) : 0;
    document.documentElement.lang = LAB.lang;
    document.documentElement.dir = LAB.lang === 'ar' ? 'rtl' : 'ltr';
    app.innerHTML = headerHTML() + (num ? stationHTML(num) : homeHTML());

    app.querySelectorAll('.langswitch button').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-lang');
        if (l === LAB.lang) return;
        LAB.lang = l;
        try { localStorage.setItem(LS_LANG, l); } catch (e) {}
        render();
      });
    });

    if (num) {
      var s = byNum(num);
      document.title = (s ? LAB.pick(s.title) : '') + ' · ' + LAB.t('مختبر الأفكار الصعبة', 'Hard Ideas Lab');
      initStation(num);
      // توسيط شريط المحطات الأفقي على المحطة المفتوحة، عشان مع 100 محطة
      // المحطة الحالية تبان في النص مش بره الشاشة.
      var railEl = app.querySelector('.rail');
      var onEl = app.querySelector('.rail a.on');
      if (railEl && onEl) {
        try { onEl.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {}
      }
      var prev = document.getElementById('prevBtn');
      var next = document.getElementById('nextBtn');
      var all = document.getElementById('allBtn');
      if (prev) prev.addEventListener('click', function () { location.hash = '#/s' + (num - 1); });
      if (next) next.addEventListener('click', function () { location.hash = '#/s' + (num + 1); });
      if (all) all.addEventListener('click', function () { location.hash = '#/'; });
    } else {
      document.title = LAB.t('مختبر الأفكار الصعبة', 'Hard Ideas Lab');
      bindIndex();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  // اختصار لوحة المفاتيح: السهم يمين/شمال للتنقل بين المحطات،
  // مع تجاهل الاختصار أثناء الكتابة داخل حقل إدخال.
  window.addEventListener('keydown', function (e) {
    var m = /^#\/s(\d+)$/.exec(location.hash || '');
    if (!m) return;
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var n = Number(m[1]);
    if (e.key === 'ArrowRight' && n < LAB.stations.length) location.hash = '#/s' + (n + 1);
    if (e.key === 'ArrowLeft' && n > 1) location.hash = '#/s' + (n - 1);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
