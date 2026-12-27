LAB.define({
  id: 'merkle-tree', num: 3, category: 'foundations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 3v4M6 11V7h12v4M6 11v3M12 11v3M18 11v3"/><rect x="3" y="14" width="6" height="4" rx="1"/><rect x="9" y="14" width="6" height="4" rx="1"/><rect x="15" y="14" width="6" height="4" rx="1"/></svg>',
  title: { ar: 'شجرة ميركل: إثبات ورقة واحدة', en: 'A Merkle tree: prove one leaf' },
  subtitle: { ar: 'ميركل', en: 'Merkle' },
  card: { ar: '8 معاملات في شجرة. غيّر ورقة، واعمل إثبات للورقة، وشوف البصمة الجذر بتتغيّر والإثبات بيفشل.', en: 'Eight transactions in a tree. Edit a leaf, build its proof, and watch the root change and the proof fail.' },
  fact: {
    ar: 'شجرة ميركل بتجمّع البصمات في طبقات: كل ورقة = بصمة معاملة، وكل عقدة = بصمة ابنها الشمال + الابن اليمين. الجذر واحد بيمثّل كل المعاملات. عشان تثبت إن معاملة ضمن البلوك، مش محتاج تبعت كل المعاملات: محتاج بس البصمات الشقيقة على مسار الورقة للجذر — 3 بصمات بس لـ 8 أوراق. الحساب هنا حقيقي بـ SHA-256 المزدوج (زي البيتكوين).',
    en: 'A Merkle tree folds digests level by level: each leaf is a transaction digest, each parent is the digest of its two children. One root stands for all transactions. To prove a transaction is in the block you do not need every transaction, only the sibling digests along its path to the root: three hashes for eight leaves. The hashing here is real double SHA-256, as in Bitcoin.'
  },
  plain: {
    ar: [
      "المشكلة اللي بيحلها الشجرة دي بسيطة: البلوك فيه مئات المعاملات، وإنت عايز تثبت لواحد إن معاملة معيّنة جواه من غير ما تبعتله البلوك كله. الحل إنك تجمّع البصمات على شكل شجرة: كل معاملة ليها بصمة (رقم بطول ثابت بيتحسب من نصها)، وكل اتنين بصمات جنب بعض بيتجمعوا في بصمة أب واحدة، وكل اتنين أب بيتجمعوا في جد، لحد ما توصل لبصمة واحدة فوق الكل اسمها «الجذر». الجذر ده بيتحط في رأس البلوك، فبيبقى بيمثّل كل المعاملات اللي جواه في 32 بايت.",
      "تخيّلها زي جدول كأس خروج المغلوب: عشان تثبت إن فريق معيّن وصل للنهائي، مش محتاج نتايج كل الماتشات اللي اتلعبت في البطولة، محتاج بس نتايج الفرق اللي قابلها في طريقه. عدد النتايج اللي محتاجها بيزيد خطوة واحدة كل ما عدد الفرق يتضاعف.",
      "في الشاشة 8 أوراق (8 معاملات)، فالشجرة 3 طبقات فوقهم. لما تختار ورقة، بيسيبلك 3 بصمات بس على المسار: الأخ بتاعها في الطبقة الأولى، وبعدين ابن عمهم في الطبقة التانية، وأخيرًا النص التاني للجذر. الإثبات بيتحقق بإعادة الحساب: تبدأ ببصمة الورقة، وتدمجها مع البصمة الأولى، وتطلع أب، وتكمّل لحد ما توصل لبصمة تقارنها بالجذر. لو نفس البصمة، يبقى الورقة جوه الشجرة أكيد. ولو عدّلت نص الورقة، بصمتها بتتغيّر، فكل الدمج اللي بعده بيطلع رقم مختلف، والجذر ما بيتطابقش — والإثبات القديم اللي ثبّتته بيفشل.",
      "الفايدة خارج الدرس إن أي محفظة على موبايل بتقدر تطمنك إن معاملتك اتسجلت في بلوك من غير ما تنزّل البلوك كله: 32 بايت جذر في الرأس، وشوية بصمات على المسار، وده كل اللي محتاجاه."
    ],
    en: [
      "The problem this structure solves is simple. A block holds hundreds of transactions, and you want to prove to someone that one particular transaction is inside it without sending the whole block. The answer is to fold the digests into a tree: every transaction has a digest, a fixed-length number computed from its text, and each pair of neighbouring digests is combined into one parent digest, each pair of parents into a grandparent, until a single digest sits on top. That top digest is the root, and the root travels in the block header, so 32 bytes stand for every transaction in the block.",
      "Picture a knockout cup bracket. To prove that a team reached the final you do not need the result of every match in the tournament, only the results of the teams it met on the way. The number of results you need grows by one each time the number of teams doubles.",
      "The screen has eight leaves, so eight transactions, and therefore three levels above them. When you pick a leaf it hands you three digests along the path: its partner in the bottom level, that pair's counterpart one level up, and finally the other half of the root. Verification is recomputation: start from the leaf digest, combine it with the first proof digest to get a parent, keep going until you have a digest to compare with the root. If the two match, the leaf is certainly inside the tree. Edit the leaf's text and its digest changes, so every combination after it produces a different number, the root no longer matches, and the proof you froze a moment ago stops verifying.",
      "The payoff outside the lesson is that a wallet on a phone can reassure you your transaction made it into a block without downloading the block: one 32-byte root in the header plus a handful of digests along the path is all it needs."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اختار ورقة، بص على الإثبات (3 بصمات)، بعدين عدّل الورقة وشوف الإثبات القديم بقى يفشل.',
    en: '<b>Try this:</b> pick a leaf, look at its proof (three hashes), then edit the leaf and watch the old proof stop verifying.'
  },
  task: { ar: 'اعمل إثبات لورقة، بعدين عدّلها وشوف الإثبات بيفشل.', en: 'Build a proof for one leaf, then edit that leaf and watch the proof fail.' },
  schematic: false,
  source: { label: 'R. Merkle, A Digital Signature Based on a Conventional Encryption Function (CRYPTO 87)', url: 'https://link.springer.com/chapter/10.1007/3-540-48184-2_32' },

  init: function (api) {
    var st = api.stage({ ratio: 0.55 });
    st.onDraw(function () { render(); });
    var B = window.BCL;
    var txs = ['tx1 Ali->Mona 10', 'tx2 Mona->Sami 3', 'tx3 Sami->Nour 7', 'tx4 Nour->Ali 1',
      'tx5 Ali->Sami 4', 'tx6 Mona->Nour 2', 'tx7 Sami->Ali 9', 'tx8 Nour->Mona 5'];
    var leafIdx = 2;
    var frozenProof = null, frozenRoot = null;
    var goal = api.goal(api.t('اختار ورقة واعمل إثبات.', 'Pick a leaf and build its proof.'));

    var mRoot = api.metric({ label: { ar: 'الجذر', en: 'Root' } });
    var mProof = api.metric({ label: { ar: 'طول الإثبات', en: 'Proof length' }, unit: 'hashes' });
    var mVerify = api.metric({ label: { ar: 'الإثبات صالح؟', en: 'Proof valid?' } });

    function leafHash(i) { return B.bytesToHex(B.sha256d(B.utf8(txs[i]))); }
    function build() {
      var levels = [[]];
      for (var i = 0; i < txs.length; i++) levels[0].push(leafHash(i));
      while (levels[levels.length - 1].length > 1) {
        var cur = levels[levels.length - 1], next = [];
        for (var j = 0; j < cur.length; j += 2) {
          var a = cur[j], b = cur[j + 1] != null ? cur[j + 1] : cur[j];
          next.push(B.bytesToHex(B.sha256d(B.concat(B.hexToBytes(a), B.hexToBytes(b)))));
        }
        levels.push(next);
      }
      return levels;
    }
    function proofFor(levels, idx) {
      var proof = [], i = idx;
      for (var l = 0; l < levels.length - 1; l++) {
        var sib = i % 2 === 0 ? i + 1 : i - 1;
        if (sib >= levels[l].length) sib = i;
        proof.push({ hash: levels[l][sib], left: sib < i });
        i = Math.floor(i / 2);
      }
      return proof;
    }
    function verify(leaf, proof, root) {
      var h = leaf;
      for (var i = 0; i < proof.length; i++) {
        var pair = proof[i].left ? B.concat(B.hexToBytes(proof[i].hash), B.hexToBytes(h)) : B.concat(B.hexToBytes(h), B.hexToBytes(proof[i].hash));
        h = B.bytesToHex(B.sha256d(pair));
      }
      return h === root;
    }

    var input = api.ui.text(api.panel, {
      label: { ar: 'نص الورقة رقم ' + (leafIdx + 1), en: 'Leaf text #' + (leafIdx + 1) },
      value: txs[leafIdx], maxLength: 30,
      oninput: function (v) { txs[leafIdx] = v; render(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'اختار الورقة', en: 'Pick a leaf' }, min: 1, max: 8, step: 1, value: leafIdx + 1,
      format: function (v) { return '#' + v; },
      oninput: function (v) { leafIdx = v - 1; input.set(txs[leafIdx]); render(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'ثبّت الإثبات الحالي', en: 'Freeze this proof' },
      onclick: function () {
        var lv = build();
        frozenProof = proofFor(lv, leafIdx);
        frozenRoot = lv[lv.length - 1][0];
        render();
      }
    });

    function render() {
      var lv = build();
      var root = lv[lv.length - 1][0];
      var proof = proofFor(lv, leafIdx);
      var okNow = verify(leafHash(leafIdx), proof, root);
      mRoot.set(root.slice(0, 10) + '…');
      mProof.set(String(proof.length));
      mVerify.set(okNow ? api.t('نعم', 'yes') : api.t('لا', 'no'));
      mVerify.tone(okNow ? '#5bd97a' : '#ef6472');

      if (frozenProof) {
        var okFrozen = verify(leafHash(leafIdx), frozenProof, frozenRoot);
        if (!okFrozen) goal.set(true, api.t('الإثبات القديم فشل بعد تعديل الورقة — ده بالظبط اللي العقدة بتكتشفه.',
          'The old proof fails after editing the leaf — exactly what a node detects.'));
        else goal.set(false, api.t('الإثبات القديم لسه صالح — عدّل الورقة اللي إثباتها متثبّت.', 'The frozen proof still verifies — edit the leaf it was built for.'));
      } else goal.set(false, api.t('اضغط «ثبّت الإثبات الحالي» الأول.', 'Press "Freeze this proof" first.'));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var levels = lv.length;
      var padX = 26, padY = 18;
      var nodeW = Math.min(120, (w - padX * 2) / 8 - 6);
      var rowH = (h - padY * 2) / levels;
      var pathSet = {};
      var i2 = leafIdx;
      for (var l = 0; l < levels - 1; l++) {
        pathSet[l + ':' + i2] = true;
        i2 = Math.floor(i2 / 2);
      }
      pathSet[(levels - 1) + ':0'] = true;
      for (var lvl = 0; lvl < levels; lvl++) {
        var arr = lv[lvl];
        var y = h - padY - (lvl + 1) * rowH + rowH / 2;
        for (var k = 0; k < arr.length; k++) {
          var x = padX + (w - padX * 2) * (k + 0.5) / arr.length;
          var onPath = pathSet[lvl + ':' + k];
          var isLeaf = lvl === 0;
          var isPicked = isLeaf && k === leafIdx;
          ctx.fillStyle = isPicked ? 'rgba(240,180,41,0.22)' : onPath ? 'rgba(55,214,194,0.14)' : 'rgba(12,20,33,0.9)';
          ctx.strokeStyle = isPicked ? '#f0b429' : onPath ? '#37d6c2' : '#24374f';
          ctx.lineWidth = isPicked ? 1.8 : 1;
          if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x - nodeW / 2, y - 11, nodeW, 22, 6); ctx.fill(); ctx.stroke(); }
          else { ctx.fillRect(x - nodeW / 2, y - 11, nodeW, 22); ctx.strokeRect(x - nodeW / 2, y - 11, nodeW, 22); }
          ctx.textAlign = 'center';
          ctx.font = '500 9.5px ui-monospace,Menlo,Consolas,monospace';
          ctx.fillStyle = onPath ? '#d8f7f2' : 'rgba(150,175,205,0.8)';
          ctx.fillText(arr[k].slice(0, 8), x, y + 3.5);
          if (isLeaf) {
            ctx.font = '500 8.5px "Noto Kufi Arabic",system-ui,sans-serif';
            ctx.fillStyle = 'rgba(140,165,195,0.8)';
            ctx.fillText('#' + (k + 1), x, y + 22);
          }
        }
      }
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#37d6c2';
      ctx.fillText(api.t('المسار الأخضر = بصمات الإثبات (' + proof.length + ' فقط)', 'Green path = the proof digests (' + proof.length + ' only)'), padX, 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> جذر واحد بيمثّل كل المعاملات، وإثبات ورقة واحدة محتاج log₂(n) بصمة. تعديل أي ورقة بيغيّر الجذر، فأي إثبات قديم يفشل.',
      '<b>Takeaway:</b> One root stands for every transaction, and proving one leaf costs log₂(n) hashes. Editing any leaf changes the root, so every older proof fails.'));

    render();
  }
});
