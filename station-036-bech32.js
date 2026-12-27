LAB.define({
  id: 'bech32', num: 36, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 12h16"/><circle cx="7" cy="12" r="2"/><circle cx="17" cy="12" r="2"/></svg>',
  title: { ar: 'Bech32: عنوان بيقول إنه عنوان', en: 'Bech32: an address that announces itself' },
  subtitle: { ar: 'العناوين', en: 'Addresses' },
  card: { ar: 'شوف بنية bech32 (بادئة + نسخة + برنامج + تحقق) وليه بتفضل Base58 في الأخطاء.', en: 'See the bech32 structure (prefix, version, program, checksum) and why it beats Base58 for typos.' },
  fact: {
    ar: 'عناوين SegWit (bc1...) بتستخدم Bech32: بادئة مقروءة (bc)، فاصل 1، نسخة الشاهد، ثم البرنامج مُحوّل لـ5 بت لكل رمز، ثم 6 رموز تحقق. الميزة إن التحقق بيضمن إن أي خطأ في مكان واحد بيفشل، وإن الأخطاء المتشابهة (b و6) ما بتتصحّحش غلط. الحساب هنا حقيقي: نفس الترميز المستخدم في BIP-173.',
    en: 'SegWit addresses (bc1...) use Bech32: a human-readable prefix (bc), a separator 1, the witness version, the program re-encoded in 5-bit groups, then a 6-symbol checksum. The checksum guarantees that any single-symbol error fails, and that visually similar characters (b and 6) are never silently corrected. The encoding here is the real BIP-173 one.'
  },
  plain: {
    ar: [
      "عناوين SegWit اللي بتبدأ بـbc1 بتستخدم ترميز اسمه Bech32، وهو مختلف عن Base58 في حاجتين مهمين. الأولى إن الترميز بيبدأ ببادئة مقروءة (bc معناها شبكة بيتكوين الرئيسية، وtb معناها شبكة تجريبية)، فالعنوان نفسه بيقول هو تابع لأنهي شبكة. التانية إن التحقق مصمم بحيث أي خطأ في رمز واحد يفشل، والرموز المتشابهة زي b و6 وq وp ما بتتصحّحش غلط.",
      "تخيّلها زي كود الدولة في أول رقم تليفون دولي: البادئة بتقول البلد قبل ما حد يقرا الباقي، فمفيش لبس بين رقمين في بلدين مختلفين.",
      "في الشاشة العنوان بيتقسم لأجزاء ملوّنة: البادئة bc، الفاصل 1، رقم النسخة (0 لعناوين الشاهد)، البرنامج (20 بايت متحوّلة لمجموعات 5 بت)، وآخر 6 رموز هي التحقق. الطول الكلي 42 رمز، والعدّاد بيأكد الرقم ده. زر «غيّر رمز» بيبدّل رمز واحد في البرنامج، والبرنامج بيعيد حساب الـpolymod (دالة التحقق) ويرفض. الحساب هنا حقيقي بنفس خوارزمية BIP-173، فالتحقق بيكتشف أي تغيير في رمز واحد.",
      "الفايدة خارج الدرس إن الترميز مش شكل: هو خط الدفاع الأول ضد تحويل الأموال لعنوان غلط، وكمان بيمنع خلط عناوين الشبكة الرئيسية بالشبكة التجريبية — غلطة بتكلف فلوس حقيقية في حالات كتير."
    ],
    en: [
      "SegWit addresses starting with bc1 use an encoding called Bech32, and it differs from Base58 in two ways that matter. First, it opens with a readable prefix: bc for Bitcoin's main network and tb for the test network, so the address itself declares which network it belongs to. Second, the checksum is designed so that any single-symbol error fails, and look-alike symbols such as b and 6 or q and p are never silently corrected into something valid.",
      "Think of the country code at the front of an international phone number. The prefix names the country before anyone reads the rest, so two similar numbers in different countries are never confused.",
      "On screen the address is split into coloured parts: the bc prefix, the separator 1, the witness version (0 for witness addresses), the program (20 bytes re-encoded in 5-bit groups), and a final six symbols of checksum. The total length is 42 characters and the counter confirms it. The \"change a symbol\" button swaps one character in the program, and the program recomputes the polymod, the checksum function, and rejects it. The computation here is the real BIP-173 one, so any single-character change is caught.",
      "Outside the classroom the encoding is not decoration: it is the first line of defence against sending funds to a mistyped address, and it also stops mainnet and testnet addresses from being mixed up, a mistake that has cost people real money more than once."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر رمز واحد في النهاية: العنوان بيترفض فورًا.',
    en: '<b>Try this:</b> change one character near the end: it is rejected immediately.'
  },
  schematic: false,
  source: { label: 'BIP-173 — Base32 address format for native v0-16 witness outputs', url: 'https://github.com/bitcoin/bips/blob/master/bip-0173.mediawiki' },

  init: function (api) {
    var st = api.stage({ ratio: 0.38 });
    var B = window.BCL;
    var priv = B.bytesToHex(B.sha256('bech32 demo'));
    var tampered = null;
    var mAddr = api.metric({ label: { ar: 'العنوان', en: 'Address' } });
    var mLen = api.metric({ label: { ar: 'الطول', en: 'Length' } });
    var mOk = api.metric({ label: { ar: 'التحقق', en: 'Checksum' } });

    api.ui.button(api.panel, { label: { ar: 'مفتاح جديد', en: 'New key' }, onclick: function () {
      priv = B.bytesToHex(B.sha256('bech ' + Math.random())); tampered = null; render();
    } });
    api.ui.button(api.panel, { label: { ar: 'غيّر رمز', en: 'Change a symbol' }, onclick: function () {
      var a = B.btcAddressP2WPKH(priv);
      var i = 6 + Math.floor(Math.random() * (a.length - 12));
      tampered = a.slice(0, i) + (a[i] === 'q' ? 'p' : 'q') + a.slice(i + 1); render();
    } });

    var CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
    function polymod(values) {
      var GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3], chk = 1;
      values.forEach(function (v) {
        var top = chk >> 25;
        chk = ((chk & 0x1ffffff) << 5) ^ v;
        for (var i = 0; i < 5; i++) if ((top >> i) & 1) chk ^= GEN[i];
      });
      return chk;
    }
    function hrpExpand(hrp) {
      var out = [];
      for (var i = 0; i < hrp.length; i++) out.push(hrp.charCodeAt(i) >> 5);
      out.push(0);
      for (var j = 0; j < hrp.length; j++) out.push(hrp.charCodeAt(j) & 31);
      return out;
    }
    function verify(addr) {
      if (!addr || addr.toLowerCase() !== addr) return false;
      var pos = addr.lastIndexOf('1');
      if (pos < 1 || pos + 7 > addr.length) return false;
      var hrp = addr.slice(0, pos), data = [];
      for (var i = pos + 1; i < addr.length; i++) {
        var v = CHARSET.indexOf(addr[i]);
        if (v < 0) return false;
        data.push(v);
      }
      return polymod(hrpExpand(hrp).concat(data)) === 1;
    }

    function render() {
      var addr = tampered || B.btcAddressP2WPKH(priv);
      var ok = verify(addr);
      mAddr.set(addr.slice(0, 12) + '…' + addr.slice(-4));
      mLen.set(String(addr.length));
      mOk.set(ok ? api.t('صحيح', 'valid') : api.t('فاشل', 'invalid'));
      mOk.tone(ok ? '#5bd97a' : '#ef6472');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 24, y = 46;
      // تقسيم العنوان لأجزاء ملونة
      var parts = [
        { t: addr.slice(0, 2), n: api.t('بادئة', 'prefix'), c: '#37d6c2' },
        { t: addr.slice(2, 3), n: '1', c: '#93a6c0' },
        { t: addr.slice(3, 4), n: api.t('نسخة', 'version'), c: '#f7b23f' },
        { t: addr.slice(4, -6), n: api.t('البرنامج', 'program'), c: '#9a8cf8' },
        { t: addr.slice(-6), n: api.t('تحقق', 'checksum'), c: ok ? '#5bd97a' : '#ef6472' }
      ];
      var x = padX;
      parts.forEach(function (p) {
        var tw = Math.max(34, p.t.length * 7.2 + 12);
        ctx.fillStyle = p.c + '22';
        ctx.strokeStyle = p.c;
        ctx.fillRect(x, y, tw, 30);
        ctx.strokeRect(x, y, tw, 30);
        ctx.textAlign = 'center';
        ctx.font = '600 9.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = p.c;
        ctx.fillText(p.t.length > 16 ? p.t.slice(0, 14) + '…' : p.t, x + tw / 2, y + 19);
        ctx.font = '500 8.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(150,175,205,0.85)';
        ctx.fillText(p.n, x + tw / 2, y - 8);
        x += tw + 4;
      });
      ctx.textAlign = 'left';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('التحقق في bech32 بيضمن رفض أي خطأ رمز واحد، وبيقلل الالتباس بين الحروف المتشابهة.',
        'The bech32 checksum rejects any single-symbol error and reduces confusion between look-alike characters.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ترميز العناوين مش تفصيلة شكلية: هو اللي بيمنع تحويل الأموال لعنوان غلط. bech32 كمان بيقول نوع الشبكة في البادئة.',
      '<b>Takeaway:</b> Address encoding is not cosmetic: it is what stops money going to a mistyped address. Bech32 also names the network in its prefix.'));

    render();
    st.onDraw(function () { render(); });
  }
});
