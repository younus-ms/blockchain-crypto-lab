LAB.define({
  id: 'multisig', num: 39, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="7" cy="8" r="2.5"/><circle cx="17" cy="8" r="2.5"/><circle cx="12" cy="17" r="2.5"/><path d="M9 9.5l2 5M15 9.5l-2 5M9.5 8h5"/></svg>',
  title: { ar: 'التوقيع المتعدد: 2 من 3', en: 'Multisignature: two of three' },
  subtitle: { ar: 'السيطرة', en: 'Control' },
  card: { ar: 'ثلاثة مفاتيح، ومعاملة محتاجة توقيعين. وقّع بواحد وشوف الرفض، وبعدين بالثاني.', en: 'Three keys and a transaction needing two signatures. Sign with one and watch the refusal, then add the second.' },
  fact: {
    ar: 'في التوقيع المتعدد (multisig) العقد أو السكريبت بيطلب عددًا معينًا من التوقيعات من مجموعة مفاتيح. 2-of-3 معناه: أي اتنين من التلاتة يقدروا يحرّكوا الأموال، وفقدان مفتاح واحد مش كارثة. الحساب هنا حقيقي: كل توقيع ECDSA على نفس الرسالة، والتحقق بيعدّ التوقيعات الصالحة.',
    en: 'In multisignature setups the script or contract requires a threshold of signatures from a key set. 2-of-3 means any two of three can move the funds, and losing one key is not a disaster. The computation here is real: each signature is ECDSA over the same message and verification counts valid ones.'
  },
  plain: {
    ar: [
      "في التوقيع المتعدد، العنوان أو العقد مش مربوط بمفتاح واحد: مربوط بمجموعة مفاتيح وقاعدة عدد. القاعدة «2 من 3» معناها إن أي توقيعين من التلاتة كفاية لتحريك الأموال، والتالت مش محتاج. الفايدة إن مفيش نقطة فشل واحدة: مفتاح على جهازك، ومفتاح على جهاز تاني، ومفتاح مع طرف تالت أو في مكان آمن. لو واحد ضاع، لسه عندك اتنين.",
      "تخيّلها زي خزنة بنك بيفتحها اتنين موظفين مع بعض: واحد لوحده مش كفاية، ومحدش عنده السيطرة الكاملة. القرار جماعي، بس مش محتاج كل الموظفين.",
      "في الشاشة تلات مفاتيح A وB وC، وكل واحد ليه مفتاح تشغيل. البرنامج بيوقّع فعلًا بـECDSA على نفس الرسالة لكل مفتاح مفعّل، وبيتحقق من كل توقيع، وبيعدّ الصالح. العدّاد بيقول كام توقيع صالح من 2، والحكم بيقول «مقبولة» لو اتنين أو أكتر، و«مرفوضة» لو واحد أو صفر. الرسم بيوري التلات مفاتيح حوالين مركز بيعرض العدد، والخطوط بتتلوّن لما المفتاح يوقّع.",
      "الفايدة خارج الدرس إن ده الشكل اللي بتستخدمه الشركات والخزائن: توزيع الصلاحية على أكتر من شخص أو جهاز، بحيث ما يبقاش فيه فرد واحد يقدر يحرّك كل حاجة. المقابل إن المعاملة بتكبر (توقيعات أكتر = بايتات أكتر = رسوم أعلى)، والسيطرة بتبقى أبطأ لأنك محتاج تنسّق."
    ],
    en: [
      "In a multisignature arrangement the address or contract is not tied to one key: it is tied to a set of keys and a count. A \"2 of 3\" rule means any two of three signatures are enough to move the funds and the third is not needed. The gain is that there is no single point of failure: one key on your machine, one on another device, one with a third party or in a safe. Lose one and you still hold two.",
      "Think of a bank vault that two officers open together. One alone is not enough, and nobody holds total control. The decision is collective, yet it does not need everyone.",
      "On screen there are three keys, A, B and C, each with a switch. The program really signs with ECDSA over the same message for every enabled key, verifies each signature and counts the valid ones. The counter reports how many valid signatures out of two, and the verdict reads accepted at two or more and rejected at one or none. The drawing places the three keys around a centre that displays the count, and the connecting lines light up as keys sign.",
      "Beyond the lesson this is the shape companies and vaults use: authority spread across more than one person or device so that no single individual can move everything. The price is that transactions get bigger, since more signatures mean more bytes and higher fees, and that control gets slower because it needs coordination."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> وقّع بمفتاح واحد: مرفوض. أضف التاني: مقبول. التالت مش محتاج.',
    en: '<b>Try this:</b> sign with one key: rejected. Add the second: accepted. The third is not needed.'
  },
  schematic: false,
  source: { label: 'Bitcoin multisig (bare/P2SH) — m-of-n threshold', url: 'https://developer.bitcoin.org/devguide/transactions.html#multisignature' },

  init: function (api) {
    var st = api.stage({ ratio: 0.4 });
    var B = window.BCL;
    var keys = ['alice key', 'bob key', 'carol key'].map(function (s) { return B.bytesToHex(B.sha256(s)); });
    var msg = 'pay 2 BTC to vendor';
    var sigs = [false, false, false];
    var mCount = api.metric({ label: { ar: 'توقيعات صالحة', en: 'Valid sigs' }, unit: '/ 2' });
    var mVerdict = api.metric({ label: { ar: 'المعاملة', en: 'Transaction' } });

    keys.forEach(function (k, i) {
      api.ui.toggle(api.panel, {
        label: { ar: 'توقيع ' + ['A', 'B', 'C'][i], en: 'Signature ' + ['A', 'B', 'C'][i] }, value: false,
        onLabel: { ar: 'موقّع', en: 'signed' }, offLabel: { ar: 'غير موقّع', en: 'unsigned' },
        onchange: function (v) { sigs[i] = v; render(); }
      });
    });

    function render() {
      var hash = B.sha256(B.utf8(msg));
      var valid = 0;
      sigs.forEach(function (s, i) {
        if (!s) return;
        var sig = B.secp.sign(keys[i], hash);
        if (B.secp.verify(B.secp.pubCompressed(keys[i]), hash, sig)) valid++;
      });
      mCount.set(String(Math.min(valid, 2)));
      var ok = valid >= 2;
      mVerdict.set(ok ? api.t('مقبولة', 'accepted') : api.t('مرفوضة', 'rejected'));
      mVerdict.tone(ok ? '#5bd97a' : '#ef6472');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var cx = w / 2, cy = h * 0.52;
      // المفاتيح حول المركز
      for (var i = 0; i < 3; i++) {
        var ang = -Math.PI / 2 + i * (2 * Math.PI / 3);
        var x = cx + Math.cos(ang) * Math.min(w * 0.28, 200);
        var y = cy + Math.sin(ang) * Math.min(h * 0.32, 90);
        var on = sigs[i];
        ctx.fillStyle = on ? 'rgba(91,217,122,0.2)' : 'rgba(12,20,33,0.9)';
        ctx.strokeStyle = on ? '#5bd97a' : '#24374f';
        ctx.lineWidth = on ? 1.8 : 1.1;
        ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'center';
        ctx.font = '700 12px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = on ? '#9ef0b4' : 'rgba(160,185,215,0.9)';
        ctx.fillText(['A', 'B', 'C'][i], x, y + 4);
        ctx.strokeStyle = on ? 'rgba(91,217,122,0.5)' : 'rgba(60,80,105,0.5)';
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(cx, cy); ctx.stroke();
      }
      ctx.fillStyle = ok ? 'rgba(91,217,122,0.18)' : 'rgba(239,100,114,0.16)';
      ctx.strokeStyle = ok ? '#5bd97a' : '#ef6472';
      ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '700 13px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = ok ? '#9ef0b4' : '#ffb3bc';
      ctx.fillText(valid + '/2', cx, cy + 5);
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('العتبة 2 من 3 — التوقيعات على نفس الرسالة', 'Threshold 2 of 3 — signatures over the same message'), cx, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> العتبة بتوزّع المخاطر: مش لازم كل المفاتيح في مكان واحد، ومفتاح ضايع ما بيوقفش الشغل. المقابل: تعقيد ورسوم أعلى.',
      '<b>Takeaway:</b> A threshold spreads risk: not every key must sit in one place, and one lost key does not stop the work. The trade-off is complexity and higher fees.'));

    render();
    st.onDraw(function () { render(); });
  }
});
