LAB.define({
  id: 'block-header', num: 5, category: 'foundations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 14h8"/></svg>',
  title: { ar: 'رأس البلوك: 80 بايت بتحكم في كل حاجة', en: 'The block header: 80 bytes that decide everything' },
  subtitle: { ar: 'بنية البلوك', en: 'Block structure' },
  card: { ar: 'ستة حقول بـ 80 بايت، وبصمتها المزدوجة هي هوية البلوك. عدّل أي حقل وشوف البصمة.', en: 'Six fields in 80 bytes, and their double hash is the block identity. Edit any field and watch the hash move.' },
  fact: {
    ar: 'رأس بلوك البيتكوين 80 بايت بالظبط: النسخة (4) + بصمة البلوك السابق (32) + جذر ميركل (32) + الوقت (4) + البتس (4 = الهدف) + الـnonce (4). البصمة = SHA-256 مرتين على الـ80 بايت. كل حقل له وظيفة: الهدف بيحدد صعوبة التعدين، والـnonce هو المتغيّر الوحيد اللي المعدّن بيحرّكه، وجذر ميركل بيلخّص المعاملات.',
    en: 'A Bitcoin block header is exactly 80 bytes: version (4) + previous block hash (32) + Merkle root (32) + timestamp (4) + bits (4, the target) + nonce (4). Its identity is SHA-256 applied twice to those 80 bytes. Each field has a job: bits sets mining difficulty, the nonce is the only value a miner varies, and the Merkle root summarises the transactions.'
  },
  plain: {
    ar: [
      "البلوك في البيتكوين بيتقسّم لحاجتين: «رأس» صغير ثابت الحجم، وقائمة معاملات. الرأس ده 80 بايت بالظبط، وفيه 6 حقول: رقم نسخة البروتوكول (4 بايت)، بصمة البلوك اللي قبله (32 بايت)، جذر ميركل اللي بيلخّص المعاملات (32 بايت)، وقت البلوك (4 بايت)، حقل «بتس» اللي جواه الهدف اللي لازم البصمة تبقى أقل منه (4 بايت)، وأخيرًا الـnonce (4 بايت). الـnonce ده مجرد عدّاد، وهو الحقل الوحيد اللي المعدّن بيغيّره بسرعة وهو بيحاول. هوية البلوك = SHA-256 مرتين على الـ80 بايت دي.",
      "تخيّل الرأس ده زي لافتة الشحنة اللي بتتلزق على طبليات في مخزن: اللافتة نفسها مش فيها البضاعة، فيها رقم الشحنة، ورقم الشحنة اللي قبلها، وكود مختصر لمحتوى الطبليّة، والتاريخ، ورقم تسلسلي تقدر تغيّره. كل اللي بيتنقل وبيتّشحن بيتعرّف من اللافتة، مش من البضاعة.",
      "في الشاشة شريط بيتقسم بنسب الأحجام الحقيقية: الحقل 4 بايت بياخد خُمس عرض الحقل 32 بايت تقريبًا، ومجموعهم 80 بايت، والعدّاد بيأكد الرقم ده. لما تحرّك الـnonce خطوة واحدة، البايتات الأربعة بتتغيّر، والبصمة اللي تحت الشريط بتتغيّر بالكامل — مش شبه اللي قبلها في حاجة. ولمّا تحرّك الوقت بساعة، نفس الحكاية: بصمة مختلفة تمامًا مع إن البلوك لسه صالح، لأن الوقت لسه في المدى المسموح. عدّاد «أصفار بادئة» بيعدّ كام خانة صفر في أول البصمة، وده اللي المعدّنين بيدوروا عليه: البلوك المقبول لازم بصمته تبدأ بأصفار كفاية.",
      "الفايدة خارج الدرس إن الـ80 بايت دي هي اللي بتتحفظ في السلسلة وبتتعدّن، مش المعاملات نفسها، وده سبب إن أي حد يقدر يشغّل عقدة خفيفة ويحمل ملايين البلوكات: البيانات الضخمة بتفضل بره، والرأس الصغير هو اللي بيتنقل."
    ],
    en: [
      "A Bitcoin block splits into two parts: a small header of fixed size, and a list of transactions. The header is exactly 80 bytes and holds six fields: the protocol version (4 bytes), the digest of the previous block (32 bytes), the Merkle root that summarises the transactions (32 bytes), the block's timestamp (4 bytes), the \"bits\" field carrying the target the digest must fall below (4 bytes), and finally the nonce (4 bytes). The nonce is just a counter, and it is the one field a miner can change quickly while trying. The block's identity is SHA-256 applied twice to those 80 bytes.",
      "Think of the header as the shipping label stuck on a pallet in a warehouse. The label does not contain the goods. It carries the shipment number, the shipment number before it, a short code summarising the pallet's contents, the date, and a serial number you are free to change. Everything that moves and gets loaded is identified by the label, not by the cargo.",
      "On screen a bar is divided in proportion to the real field sizes: a 4-byte field takes roughly a fifth of the width of a 32-byte field, the total is 80 bytes, and the counter confirms that number. Move the nonce by one step and those four bytes change, and the digest printed below the bar changes completely, sharing nothing with the previous one. Move the timestamp by an hour and the same happens, a totally different digest, while the block stays valid because the time is still inside the allowed window. The \"leading zeros\" counter counts how many zero characters start the digest, which is exactly what miners hunt for: an acceptable block needs enough of them.",
      "What carries beyond the lesson is that these 80 bytes are what the chain stores and what gets mined, not the transactions themselves. That is why a modest machine can run a node and hold millions of blocks: the bulk stays outside, and the small header is what travels."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الـnonce بـ1 وشوف البصمة بتتغيّر تمامًا. بعدين غيّر الوقت بساعة — البصمة تتغيّر برضه، والبلوك نفسه لسه صالح.',
    en: '<b>Try this:</b> change the nonce by one and watch the whole hash move. Then change the timestamp by an hour: the hash changes too, while the block stays valid.'
  },
  schematic: false,
  source: { label: 'Bitcoin block header format (developer reference)', url: 'https://developer.bitcoin.org/reference/block_chain.html' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var B = window.BCL;
    var hdr = {
      version: 0x20000000,
      prev: '00000000000000000001b3d4b7f0e1c9a8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2',
      merkle: '4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b',
      time: 1700000000,
      bits: 0x1d00ffff,
      nonce: 0
    };
    var mHash = api.metric({ label: { ar: 'بصمة الرأس', en: 'Header hash' } });
    var mSize = api.metric({ label: { ar: 'حجم الرأس', en: 'Header size' }, unit: 'bytes' });
    var mLead = api.metric({ label: { ar: 'أصفار بادئة', en: 'Leading zeros' } });

    function hex32(n) { return ('00000000' + (n >>> 0).toString(16)).slice(-8); }
    function headerBytes() {
      var v = hex32(hdr.version), t = hex32(hdr.time), b = hex32(hdr.bits), n = hex32(hdr.nonce);
      return B.hexToBytes(v + hdr.prev + hdr.merkle + t + b + n);
    }
    function hash() { return B.bytesToHex(B.sha256d(headerBytes())); }

    var nonceIn = api.ui.slider(api.panel, {
      label: { ar: 'الـnonce', en: 'Nonce' }, min: 0, max: 1000, step: 1, value: 0,
      format: function (v) { return String(v); }, oninput: function (v) { hdr.nonce = v; render(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الوقت (ساعة من 2023-11-14)', en: 'Timestamp (hours after 2023-11-14)' }, min: 0, max: 720, step: 1, value: 0,
      format: function (v) { return '+' + v + 'h'; }, oninput: function (v) { hdr.time = 1700000000 + v * 3600; render(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'غيّر جذر ميركل', en: 'Change the Merkle root' },
      onclick: function () {
        hdr.merkle = B.bytesToHex(B.sha256d(B.utf8('txs:' + Math.random())));
        render();
      }
    });

    function render() {
      var h = hash();
      var lead = 0;
      while (lead < 64 && h[lead] === '0') lead++;
      mHash.set(h.slice(0, 12) + '…');
      mSize.set('80');
      mLead.set(String(lead));
      mLead.tone(lead >= 8 ? '#5bd97a' : '#f7b23f');

      var ctx = st.ctx, w = st.w, hh = st.h;
      ctx.clearRect(0, 0, w, hh);
      var bg = ctx.createLinearGradient(0, 0, 0, hh);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, hh);
      // شريط الحقول بنسب أحجامها الحقيقية (4/32/32/4/4/4 بايت)
      var fields = [
        { name: 'version', size: 4, val: hex32(hdr.version), color: '#37d6c2' },
        { name: 'prev', size: 32, val: hdr.prev.slice(0, 12) + '…', color: '#9a8cf8' },
        { name: 'merkle', size: 32, val: hdr.merkle.slice(0, 12) + '…', color: '#f7b23f' },
        { name: 'time', size: 4, val: hex32(hdr.time), color: '#4aa8e0' },
        { name: 'bits', size: 4, val: hex32(hdr.bits), color: '#ef6472' },
        { name: 'nonce', size: 4, val: hex32(hdr.nonce), color: '#5bd97a' }
      ];
      var padX = 26, total = 80;
      var y = 54, bh = Math.min(92, hh * 0.32);
      var x = padX;
      var avail = w - padX * 2;
      fields.forEach(function (f) {
        var bw = avail * f.size / total;
        ctx.fillStyle = f.color + '22';
        ctx.strokeStyle = f.color;
        ctx.lineWidth = 1.2;
        ctx.fillRect(x, y, bw, bh);
        ctx.strokeRect(x, y, bw, bh);
        ctx.textAlign = 'center';
        ctx.font = '700 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = f.color;
        ctx.fillText(f.name, x + bw / 2, y - 8);
        ctx.font = '500 9px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(200,215,235,0.85)';
        var label = f.size <= 4 ? f.val : f.val.slice(0, 6);
        if (bw > 60) ctx.fillText(label, x + bw / 2, y + bh / 2);
        else if (bw > 26) { ctx.save(); ctx.translate(x + bw / 2, y + bh / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(label, 0, 0); ctx.restore(); }
        ctx.font = '500 9px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(150,175,205,0.75)';
        ctx.fillText(f.size + 'B', x + bw / 2, y + bh + 13);
        x += bw;
      });
      // سهم من الرأس للبصمة
      ctx.strokeStyle = 'rgba(120,160,200,0.4)';
      ctx.beginPath(); ctx.moveTo(w / 2, y + bh + 26); ctx.lineTo(w / 2, y + bh + 56); ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('SHA-256 مرتين على الـ80 بايت', 'SHA-256 twice over the 80 bytes'), w / 2, y + bh + 74);
      ctx.font = '700 12px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = '#37d6c2';
      ctx.fillText(h.slice(0, 32), w / 2, y + bh + 96);
      ctx.fillText(h.slice(32), w / 2, y + bh + 114);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> البلوك في البيتكوين مش بيانات ضخمة: رأس 80 بايت هو اللي بيتعدّن وبيتحمل البصمة. المعاملات نفسها بتيجي من جذر ميركل، والـnonce هو الحقل الوحيد اللي المعدّن بيغيّره بسرعة.',
      '<b>Takeaway:</b> A Bitcoin block is not a big blob: the 80-byte header is what gets mined and carries the identity. The transactions come in through the Merkle root, and the nonce is the one field a miner can vary fast.'));

    render();
    st.onDraw(function () { render(); });
  }
});
