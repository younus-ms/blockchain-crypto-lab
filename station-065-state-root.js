LAB.define({
  id: 'state-root', num: 65, category: 'scaling',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3v6M6 21v-6M18 21v-6M12 9l-6 6M12 9l6 6"/></svg>',
  title: { ar: 'جذر الحالة: إزاي L1 بيتأكد من رصيدك على L2', en: 'State root: how L1 checks your L2 balance' },
  subtitle: { ar: 'التوسّع', en: 'Scaling' },
  card: { ar: 'شجرة هاش حقيقية على 8 حسابات: شوف إزاي إثبات واحد يوصّل L1 لرصيدك، وإزاي تغيير حساب بيغيّر الجذر.', en: 'A real hash tree over 8 accounts: see how one proof reaches your balance, and how changing one account changes the root.' },
  fact: {
    ar: 'الرول أب بينشر جذر حالة (root) على L1: هاش واحد بيلخّص كل الحسابات. عشان تسحب، بتقدم مسار من حسابك للجذر، وL1 بيحسب الهاشات بنفسه ويقارن بالجذر المنشور. لو أي حساب اتغيّر، الجذر بيتغيّر. الحساب هنا حقيقي: SHA-256 على أوراق حقيقية، ومسار ميركل بيتحقق فعليًا في المتصفح.',
    en: 'A rollup publishes a state root on L1: one hash summarizing all accounts. To withdraw, you present a path from your account to the root, and L1 recomputes the hashes and compares with the published root. If any account changes, the root changes. The computation here is real: SHA-256 over actual leaves, and the Merkle path is verified in the browser.'
  },
  plain: {
    ar: [
      "عشان L1 يتأكد من حالة L2 من غير ما يعيد تنفيذ كل حاجة، الرول أب بينشر رقم واحد اسمه «جذر الحالة»: بصمة بتلخّص كل الحسابات وأرصدتها. الرقم ده بيتحسب بشجرة هاش: كل حساب بيتحوّل لبصمة (ورقة)، وكل ورقتين بيتجمعوا في بصمة أب، لحد ما توصل لبصمة واحدة فوق الكل. عشان تثبت رصيدك، بتقدم «مسار»: بصمات الإخوة على الطريق من ورقتك للجذر.",
      "تخيّلها زي ظرف مقفول فيه أوراق كتير ومكتوب عليه رقم: الرقم بيتغيّر لو أي ورقة جواه اتغيّرت، وإنت مش محتاج تفتح الظرف عشان تعرف إن المحتوى اتغيّر.",
      "في الشاشة 8 حسابات بأرصدتها، والشجرة 3 طبقات فوقهم. بتختار حساب، والبرنامج بيبني الشجرة بـSHA-256 حقيقي، ويحسب المسار (3 بصمات)، ويتحقق: يبدأ ببصمة الورقة، يدمج مع الأخ، ويطلع لحد ما يوصل لبصمة يقارنها بالجذر. النتيجة «صحيح». فعّل «غش: عدّل الرصيد بعد نشر الجذر»: بغيّر رصيد حساب تاني (رقم 6)، فالجذر المنشور ما بيتغيّرش، لكن الورقة اللي إنت بتقدمها بقت مختلفة، فالمسار ما بقاش يوصل لنفس الجذر والتحقق بيرفض.",
      "الفايدة خارج الدرس إن ده اللي بيخلي التحقق رخيص: L1 مش بيعيد حساب L2، هو بيتحقق من مسار صغير. وده كمان أساس إثباتات ميركل في الإيردروب وأشجار الحالة في كل rollup."
    ],
    en: [
      "So that L1 can check L2's state without re-executing everything, a rollup publishes one number called the state root: a fingerprint summarising every account and balance. That number is computed as a hash tree: each account becomes a digest, a leaf; each pair of leaves is combined into a parent digest, up to a single digest at the top. To prove your balance you present a path: the sibling digests along the way from your leaf to the root.",
      "Think of a sealed envelope full of papers with a number written on the outside. The number changes if any paper inside changes, and you need not open the envelope to know the contents moved.",
      "On screen eight accounts sit under three levels of tree. You pick an account and the program builds the tree with real SHA-256, computes the path of three digests, and verifies it: start from the leaf digest, combine with its sibling, keep going until you have a digest to compare with the root. The verdict reads valid. Now switch on \"cheat: edit a balance after publishing\": the program changes a different account, number six, so the published root stays as it was but the leaf you present is different, the path no longer reaches that root, and verification rejects.",
      "Beyond the lesson this is what makes checking cheap. L1 does not recompute L2, it checks a small path. The same structure underlies airdrop eligibility proofs and the state commitments of every rollup."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر رصيد حساب وشوف الجذر بيتغيّر والمسار القديم بيبقى مرفوض.',
    en: 'Change one account balance and watch the root change and the old path get rejected.'
  },
  task: { ar: 'تحقق من رصيد حساب داخل الشجرة بالجذر بس.', en: 'Verify one account\u2019s balance using only the root.' },
  schematic: false,
  source: { label: 'Ethereum.org — Merkle Patricia trees and rollup state roots', url: 'https://ethereum.org/en/developers/docs/data-structures-and-encoding/patricia-merkle-trie/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var accounts = [
      ['0xa1', 120], ['0xb2', 75], ['0xc3', 300], ['0xd4', 12],
      ['0xe5', 900], ['0xf6', 44], ['0x17', 5], ['0x28', 610]
    ];
    var pick = 2;
    var mRoot = api.metric({ label: { ar: 'جذر الحالة', en: 'State root' } });
    var mVerdict = api.metric({ label: { ar: 'الإثبات', en: 'Proof' } });
    var mDepth = api.metric({ label: { ar: 'عمق المسار', en: 'Path depth' } });

    api.ui.slider(api.panel, { label: { ar: 'الحساب', en: 'Account' }, min: 0, max: 7, step: 1, value: 2, oninput: function (v) { pick = v; calc(); } });
    api.ui.toggle(api.panel, { label: { ar: 'غش: عدّل الرصيد بعد نشر الجذر', en: 'Cheat: edit a balance after publishing' }, value: false, onLabel: { ar: 'معدّل', en: 'tampered' }, offLabel: { ar: 'سليم', en: 'clean' }, onchange: function (v) { tamper = v; calc(); } });
    var tamper = false;

    function hex(d) { var s = ''; for (var i = 0; i < d.length; i++) s += ('0' + d[i].toString(16)).slice(-2); return s; }
    function leafHash(a) { return B.sha256(new TextEncoder().encode(a[0] + ':' + a[1])); }
    function pairHash(x, y) { var b = new Uint8Array(64); b.set(x, 0); b.set(y, 32); return B.sha256(b); }
    function buildTree(list) {
      var level = list.map(leafHash);
      var levels = [level];
      while (level.length > 1) {
        var next = [];
        for (var i = 0; i < level.length; i += 2) next.push(pairHash(level[i], level[i + 1]));
        levels.push(next); level = next;
      }
      return levels;
    }
    function proofFor(levels, idx) {
      var path = [], i = idx;
      for (var l = 0; l < levels.length - 1; l++) {
        var sib = i ^ 1;
        path.push({ hash: levels[l][sib], left: sib < i });
        i = i >> 1;
      }
      return path;
    }
    function verify(root, leaf, path) {
      var h = leaf;
      path.forEach(function (p) { h = p.left ? pairHash(p.hash, h) : pairHash(h, p.hash); });
      return hex(h) === hex(root);
    }

    function calc() {
      var clean = buildTree(accounts);
      var root = clean[clean.length - 1][0];
      var used = accounts.map(function (a, i) { return (tamper && i === 5) ? [a[0], a[1] + 1000] : a; });
      var leaf = leafHash(used[pick]);
      var path = proofFor(clean, pick);
      var ok = verify(root, leaf, path);
      mRoot.set(hex(root).slice(0, 10) + '…' + hex(root).slice(-6));
      mVerdict.set(ok ? api.t('صحيح', 'valid') : api.t('مرفوض', 'invalid'));
      mDepth.set(String(path.length));
      draw(clean, root, path, ok, leaf);
    }

    function draw(levels, root, path, ok, leaf) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      // ارسم الشجرة من تحت لفوق
      var levelsArr = levels.slice().reverse(); // root first
      var levelH = (h - 70) / levelsArr.length;
      levelsArr.forEach(function (lv, li) {
        var y = 30 + li * levelH;
        var gap = (w - padX * 2) / lv.length;
        lv.forEach(function (node, ni) {
          var x = padX + gap * ni + gap / 2;
          var inPath = li === levelsArr.length - 1 ? ni === pick : (function () {
            var i = pick >> (levelsArr.length - 1 - li);
            return i === ni;
          })();
          ctx.beginPath();
          ctx.arc(x, y, li === 0 ? 9 : 5, 0, Math.PI * 2);
          ctx.fillStyle = li === 0 ? '#ffce78' : (inPath ? '#78beff' : 'rgba(120,150,185,0.55)');
          ctx.fill();
        });
      });
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الجذر في الأعلى، 8 حسابات تحت', 'Root on top, 8 accounts below'), padX, 18);
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('المسار المضيء = إثبات الحساب رقم ' + pick + ' · الحسابات: ' + accounts.length + ' · عمق ' + path.length, 'Lit path = proof for account ' + pick + ' · leaves: ' + accounts.length + ' · depth ' + path.length), padX, h - 14);
      ctx.font = '600 11px ui-monospace,monospace';
      ctx.fillStyle = ok ? '#5bd97a' : '#ef6472';
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.fillText(ok ? 'verify(root, leaf, path) = true' : 'verify(root, leaf, path) = false', w - padX - 240, 18);
      ctx.restore();
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الجذر بيلخّص كل الحالة في 32 بايت. أي تغيير في أي حساب بيكسر المسار، وده اللي بيخلي L1 يقدر يتحقق من L2 من غير ما يعيد تنفيذ كل حاجة.',
      '<b>Takeaway:</b> The root summarizes the whole state in 32 bytes. Any change to any account breaks the path, which is what lets L1 verify L2 without re-executing everything.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
