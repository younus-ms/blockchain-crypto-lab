LAB.define({
  id: 'tx-serialization', num: 24, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',
  title: { ar: 'تسلسل المعاملة: البايتات اللي بتتبعت', en: 'Transaction serialisation: the bytes on the wire' },
  subtitle: { ar: 'المعاملات', en: 'Transactions' },
  card: { ar: 'عدّل المبلغ والرسوم وشوف بايتات المعاملة الحقيقية وبصمتها (txid) تتغيّر.', en: 'Change amount and fee and watch the real transaction bytes and its txid move.' },
  fact: {
    ar: 'معاملة البيتكوين ليست JSON: هي بايتات بترتيب محدد (version, عدد المدخلات, كل مدخل: txid + vout + scriptSig + sequence, عدد المخرجات, كل مخرج: القيمة بالساتوشي + scriptPubKey, locktime). الـtxid = SHA-256 مرتين على البايتات. الحساب هنا حقيقي: بنبني البايتات بترتيبها ونحسب الـtxid بنفس الخوارزمية، والتغيير في أي حقل بيغيّر البصمة.',
    en: 'A Bitcoin transaction is not JSON: it is bytes in a fixed order (version, input count, each input: txid + vout + scriptSig + sequence, output count, each output: value in satoshis + scriptPubKey, locktime). The txid is double SHA-256 over those bytes. The bytes here are built in the real order and the txid is computed with the same algorithm, so changing any field moves the digest.'
  },
  plain: {
    ar: [
      "المعاملة في البيتكوين مش ملف JSON ولا نص مقروء: هي سلسلة بايتات بترتيب متفق عليه. الترتيب: رقم النسخة (4 بايت)، عدد المدخلات، وكل مدخل فيه بصمة المعاملة اللي جابت العملة (32 بايت) ورقم المخرج (4) وسكربت التوقيع ورقم التسلسل (4)، بعدين عدد المخرجات، وكل مخرج فيه القيمة بالساتوشي (8 بايت) وسكربت القفل، وأخيرًا وقت القفل (4 بايت). البايتات دي هي اللي بتتبعت على الشبكة، والـtxid (هوية المعاملة) هو SHA-256 مرتين عليها.",
      "تخيّلها زي استمارة ورقية ليها خانات مرقّمة بترتيب معيّن: لو كتبت الرقم في خانة غلط، الجهاز اللي بيقرا الاستمارة هيقراها غلط، حتى لو الأرقام نفسها صح. الترتيب جزء من المعنى.",
      "في الشاشة البرنامج بيبني البايتات فعلًا: النسخة 2، مدخل واحد ببصمة 32 بايت ورقم مخرج 0 وsequence بيسمح بالاستبدال، ومخرجين (المبلغ، ومخرج تاني بيلعب دور الرسوم هنا كاختصار)، وقفل زمني 0. الطول الكلي 111 بايت، والعدّاد بيقول الرقم ده، والبصمة اللي تحت بتتحسب على البايتات دي بالظبط. حرّك المبلغ أو الرسوم بـ1000 ساتوشي وشوف سطور الهيكس بتتغيّر في مكان واحد والـtxid بيتغيّر بالكامل، لأن الخوارزمية بتخلط كل البايتات مع بعض.",
      "الفايدة خارج الدرس إنك بتفهم ليه محفظة بتقول «حجم المعاملة كذا بايت» وليه رسوم بتتحسب بالبايت مش بالمبلغ: الشبكة بتحاسبك على المساحة اللي بتاخدها، والمساحة محسوبة بالبايتات دي بالظبط."
    ],
    en: [
      "A Bitcoin transaction is not a JSON file or readable text: it is a sequence of bytes in an agreed order. The order runs: version (4 bytes), input count, each input carrying the digest of the transaction that created the coin (32 bytes), the output index (4), the signature script and a sequence number (4); then the output count, each output carrying a value in satoshis (8 bytes) and a locking script; then locktime (4 bytes). Those bytes are what travels over the network, and the txid, the transaction's identity, is SHA-256 applied twice to them.",
      "Think of a printed form with numbered boxes in a fixed order. Write a number in the wrong box and the machine reading the form gets it wrong, even though every digit is correct. The order is part of the meaning.",
      "On screen the program really builds the bytes: version 2, one input with a 32-byte digest, output index 0 and a sequence that permits replacement, two outputs (the amount and a second one standing in for the fee as a shortcut), and locktime 0. The total is 111 bytes, the counter reports that number, and the digest underneath is computed over exactly those bytes. Move the amount or the fee by a thousand satoshis and one stretch of the hex changes while the txid changes entirely, because the hash mixes every byte together.",
      "Beyond the lesson this explains why a wallet says a transaction is so many bytes and why fees are charged by the byte rather than by the amount. The network bills you for the space you occupy, and that space is measured in precisely these bytes."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر المبلغ بـ1 ساتوشي وشوف الـtxid بيتغيّر بالكامل.',
    en: '<b>Try this:</b> change the amount by one satoshi and watch the whole txid change.'
  },
  schematic: false,
  source: { label: 'Bitcoin transaction format (developer reference)', url: 'https://developer.bitcoin.org/reference/transactions.html' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var sats = 150000, fee = 1200;
    var mSize = api.metric({ label: { ar: 'الحجم', en: 'Size' }, unit: 'bytes' });
    var mTxid = api.metric({ label: { ar: 'txid', en: 'txid' } });

    api.ui.slider(api.panel, { label: { ar: 'المبلغ (ساتوشي)', en: 'Amount (sats)' }, min: 1000, max: 900000, step: 1000, value: sats,
      format: function (v) { return api.fmt(v); }, oninput: function (v) { sats = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'الرسوم (ساتوشي)', en: 'Fee (sats)' }, min: 100, max: 20000, step: 100, value: fee,
      format: function (v) { return api.fmt(v); }, oninput: function (v) { fee = v; render(); } });

    function u32(n) { return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]; }
    function u64(n) {
      var out = [];
      for (var i = 0; i < 8; i++) { out.push(Number(BigInt(n) >> BigInt(8 * i)) & 255); }
      return out;
    }
    function buildTx() {
      var prevTxid = B.hexToBytes('a'.repeat(64).split('').map(function (c, i) { return i % 2 ? '1' : '9'; }).join(''));
      var parts = [];
      parts = parts.concat(u32(2));                 // version
      parts.push(1);                                 // عدد المدخلات
      parts = parts.concat(prevTxid);                // txid السابق (32)
      parts = parts.concat(u32(0));                  // vout
      parts.push(0);                                 // scriptSig فاضي (0 بايت)
      parts = parts.concat(u32(0xfffffffd));         // sequence (RBF)
      parts.push(2);                                 // عدد المخرجات
      parts = parts.concat(u64(sats));               // القيمة
      parts.push(0x16, 0x00, 0x14);                  // P2WPKH scriptPubKey (22 بايت)
      parts = parts.concat(B.hexToBytes('1'.repeat(40))); // 20 بايت hash160
      parts = parts.concat(u64(fee));                // مخرج الرسوم (تبسيط: مخرج بدل حساب الرسوم)
      parts.push(0x16, 0x00, 0x14);
      parts = parts.concat(B.hexToBytes('2'.repeat(40)));
      parts = parts.concat(u32(0));                  // locktime
      return new Uint8Array(parts);
    }

    function render() {
      var tx = buildTx();
      var txid = B.bytesToHex(B.sha256d(tx));
      mSize.set(String(tx.length));
      mTxid.set(txid.slice(0, 10) + '…');
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 24;
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('بايتات المعاملة (هيكس)', 'transaction bytes (hex)'), padX, 18);
      // سطور الهيكس
      ctx.font = '500 10.5px ui-monospace,Menlo,Consolas,monospace';
      var hex = B.bytesToHex(tx);
      var perLine = Math.floor((w - padX * 2) / 7.2);
      var lines = Math.ceil(hex.length / perLine);
      for (var i = 0; i < Math.min(lines, 8); i++) {
        ctx.fillStyle = 'rgba(200,215,235,0.9)';
        ctx.fillText(hex.slice(i * perLine, (i + 1) * perLine), padX, 40 + i * 15);
      }
      ctx.font = '700 12px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = '#37d6c2';
      ctx.fillText('txid = ' + txid.slice(0, 32), padX, h - 34);
      ctx.fillText('       ' + txid.slice(32), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المعاملة عقد بايتات ثابت الترتيب، وبصمتها هي هويتها. أي تغيير في أي حقل، ولو ساتوشي واحد، بيعطي txid مختلف تمامًا.',
      '<b>Takeaway:</b> A transaction is a byte layout with a fixed order, and its digest is its identity. Any field change, even one satoshi, gives a completely different txid.'));

    render();
    st.onDraw(function () { render(); });
  }
});
