LAB.define({
  id: 'partition', num: 73, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3v6M12 15v6"/><path d="M3 12h6M15 12h6" stroke-dasharray="3 3"/></svg>',
  title: { ar: 'انقسام الشبكة: مين بيخسر إيه', en: 'Network partition: who loses what' },
  subtitle: { ar: 'الإجماع', en: 'Consensus' },
  card: { ar: 'اقسم الشبكة نصين: شوف إزاي إثبات الشغل بيفضّل آمن وبيقف، وإزاي الإجماع الوزني بيقف قبل ما يغلط.', en: 'Split the network in half: see how proof of work stays safe but stalls, and how weighted consensus stalls before it lies.' },
  fact: {
    ar: 'الانقسام معناها إن مجموعتين مش شايفين بعض. في إثبات الشغل، كل جانب بيكمّل على سلسلته، ولما الاتصال يرجع، السلسلة الأطول بتفوز: مفيش معاملتين متناقضتين مؤكدتين، لكن الجانب الأصغر بيلغي معاملاته. في الإجماع الوزني (BFT)، الجانب اللي أقل من ثلثين مش بيقفل بلوكات، فبيوقف بدل ما يقرر حاجة ممكن تتلغي. الحساب هنا حقيقي: نسب الهاش والقوة، وعدد البلوكات المتوقع كل ساعة.',
    en: 'A partition means two groups cannot see each other. In proof of work each side extends its own chain, and when connectivity returns the longer chain wins: no two conflicting transactions stay confirmed, but the smaller side loses its transactions. In weighted BFT consensus, a side below two thirds cannot finalise blocks, so it stalls instead of deciding something that may be reverted. The computation here is real: hash and voting power shares, and the expected blocks per hour.'
  },
  plain: {
    ar: [
      "الانقسام (partition) معناه إن مجموعتين من العقد مش قادرين يتواصلوا، مثلًا بسبب انقطاع شبكة أو هجوم. اللي بيحصل بعد كده بيفرق تمامًا حسب البروتوكول. في إثبات الشغل، كل جانب بيكمّل على سلسلته، وكل جانب بيعتقد إنه الصح؛ ولما الاتصال يرجع، السلسلة الأكثر شغلًا بتفوز، وبلوكات الجانب التاني بتتشال ومعاملاتها بترجع للطابور. في الإجماع الوزني، الجانب اللي أقل من ثلثين القوة مش بيقفل بلوكات خالص، فبيوقف ويستنى الاتصال.",
      "تخيّلها زي فرعين لشركة انقطع التليفون بينهم: كل فرع بيكمّل شغله، ولما الخط يرجع، الأوراق اللي على الفرع الأصغر بتتلغي وبتتكتب من جديد. الشركة ما انهارتش، بس شغل اترمى.",
      "في الشاشة منزلق بيحدد نسبة الجانب الأكبر (من 51 لـ95%)، ومفتاح بيختار البروتوكول. البرنامج بيحسب البلوكات المتوقعة في الساعة لكل جانب: في إثبات الشغل، 6 بلوكات في الساعة بتتوزّع بنسبة الهاش، فالطرفين بيكمّلوا (واحد أسرع من التاني). في BFT، أي جانب تحت 66.7% بيطلع صفر بلوكات مقفولة. العدّادان بيوروا الرقمين، والحالة بتقول «الطرفين واقفين» أو «جانب واحد بس بيقفل».",
      "الفايدة خارج الدرس إنها بتوريك المقايضة بوضوح: مفيش بروتوكول بيكسب في الحالتين. إثبات الشغل بيحافظ على استمرارية الشبكة وبيقبل إلغاء معاملات، وBFT بيحافظ على نهائية القرار وبيقبل التوقف. اختيار البروتوكول اختيار لأي نوع من الأخطاء إنت مستعد تتحمله."
    ],
    en: [
      "A partition means two groups of nodes cannot reach each other, perhaps through a network cut or an attack. What happens next depends entirely on the protocol. Under proof of work each side extends its own chain and each believes itself correct; when connectivity returns the chain with more work wins, the other side's blocks are dropped and their transactions return to the queue. Under weighted consensus, a side holding less than two thirds of the power finalises nothing at all, so it stalls and waits for the link.",
      "Think of two branches of a company whose phone line is cut. Each keeps working, and when the line returns the paperwork from the smaller branch is scrapped and redone. The company did not collapse, but work was thrown away.",
      "On screen a slider sets the bigger side's share from 51 to 95 percent, and a switch picks the protocol. The program computes expected blocks per hour for each side: under proof of work six blocks an hour split by hash share, so both sides extend, one faster than the other. Under BFT any side below 66.7 percent finalises zero blocks. The two counters show those figures and the state reads both sides stalled, or only one side finalises.",
      "Beyond the lesson it makes the trade visible. No protocol wins in both cases. Proof of work keeps the network live and accepts reverted transactions; BFT keeps finality and accepts halting. Choosing a protocol is choosing which kind of failure you are willing to live with."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك نسبة الانقسام وشوف الجانب الأصغر بيخسر كام بلوك في كل بروتوكول.',
    en: 'Move the split and see how many blocks the smaller side loses in each protocol.'
  },
  task: { ar: 'شوف الفرق بين البروتوكولين تحت نفس الانقسام.', en: 'Compare the two protocols under the same split.' },
  schematic: false,
  source: { label: 'Bitcoin whitepaper §8 (SPV) and Tendermint consensus docs on partitions', url: 'https://docs.cometbft.com/main/spec/consensus/consensus' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var split = 55; // نسبة الجانب الأكبر
    var bft = false;
    var mBlocks = api.metric({ label: { ar: 'بلوكات/ساعة (الجانب الأكبر)', en: 'Blocks/h (bigger side)' } });
    var mSmall = api.metric({ label: { ar: 'بلوكات/ساعة (الأصغر)', en: 'Blocks/h (smaller side)' } });
    var mVerdict = api.metric({ label: { ar: 'الحالة', en: 'State' } });
    var goal = api.goal(api.t('شوف الفرق.', 'Compare.'));

    api.ui.slider(api.panel, { label: { ar: 'نسبة الجانب الأكبر', en: 'Bigger side share' }, min: 51, max: 95, step: 1, value: 55, format: function (v) { return v + '%'; }, oninput: function (v) { split = v; calc(); } });
    api.ui.toggle(api.panel, { label: { ar: 'بروتوكول الإجماع', en: 'Consensus protocol' }, value: false, onLabel: { ar: 'BFT وزني', en: 'weighted BFT' }, offLabel: { ar: 'إثبات شغل', en: 'proof of work' }, onchange: function (v) { bft = v; calc(); } });

    function calc() {
      var big = split, small = 100 - split;
      // إثبات الشغل: 6 بلوكات/ساعة إجمالًا موزّعة على الهاش
      var blocksBig = 6 * big / 100, blocksSmall = 6 * small / 100;
      // BFT: الجانب اللي تحت 66.7% مش بيقفل حاجة
      var finalBig = big > 66.67 ? 6 : 0;
      var finalSmall = small > 66.67 ? 6 : 0;
      mBlocks.set(bft ? String(finalBig) : blocksBig.toFixed(1));
      mSmall.set(bft ? String(finalSmall) : blocksSmall.toFixed(1));
      var state = bft
        ? (finalBig === 0 && finalSmall === 0 ? api.t('الطرفين واقفين', 'both sides stalled') : api.t('جانب واحد بس بيقفل', 'only one side finalises'))
        : api.t('الطرفين بيكمّلوا', 'both sides extend');
      mVerdict.set(state);
      goal.set(true, bft
        ? api.t('BFT: مفيش بلوكات مقفولة في الانقسام، فالسلامة محفوظة والحياة واقفة.', 'BFT: no blocks finalise during the split, so safety holds and liveness stops.')
        : api.t('إثبات الشغل: الطرفين بيكمّلوا، والأطول بيفوز لما الاتصال يرجع.', 'Proof of work: both sides extend, and the longer chain wins when the link returns.'));
      draw(blocksBig, blocksSmall, finalBig, finalSmall);
    }

    function draw(blocksBig, blocksSmall, finalBig, finalSmall) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, midX = w / 2;
      ctx.textAlign = 'center';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الجانب A (' + split + '%)', 'Side A (' + split + '%)'), padX + (midX - padX) / 2, 26);
      ctx.fillText(api.t('الجانب B (' + (100 - split) + '%)', 'Side B (' + (100 - split) + '%)'), midX + (midX - padX) / 2, 26);
      ctx.strokeStyle = 'rgba(239,100,114,0.6)';
      ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(midX, 36); ctx.lineTo(midX, h - 40); ctx.stroke();
      ctx.setLineDash([]);
      // سلاسل
      var chainY = 70;
      function chain(x0, count, color) {
        var cw = Math.min(34, (midX - padX * 2) / Math.max(6, count));
        for (var i = 0; i < Math.min(count, 6); i++) {
          var x = x0 + i * (cw + 6);
          ctx.fillStyle = color;
          ctx.globalAlpha = 0.8;
          ctx.fillRect(x, chainY, cw, cw);
          ctx.globalAlpha = 1;
        }
      }
      chain(padX + 10, bft ? (finalBig ? 6 : 0) : 6, bft ? (finalBig ? 'rgba(91,217,122,0.8)' : 'rgba(120,140,165,0.4)') : 'rgba(120,190,255,0.8)');
      chain(midX + 20, bft ? (finalSmall ? 6 : 0) : 6, bft ? (finalSmall ? 'rgba(91,217,122,0.8)' : 'rgba(120,140,165,0.4)') : 'rgba(255,206,120,0.8)');
      ctx.textAlign = 'left';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(190,210,235,0.92)';
      ctx.fillText(bft ? api.t('BFT: الجانب اللي تحت 66.7% مش بيقفل بلوكات خالص.', 'BFT: a side below 66.7% finalises nothing.') : api.t('إثبات الشغل: الطرفين بيكمّلوا، والأطول بيفوز بعد الرجوع.', 'Proof of work: both extend, the longer wins after reconnection.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الانقسام بيوضّح المقايضة: إثبات الشغل بيحافظ على الحياة ويقبل إلغاء معاملات، وBFT بيحافظ على السلامة ويقبل الوقوف.',
      '<b>Takeaway:</b> A partition makes the trade explicit: proof of work keeps liveness and accepts reverted transactions, BFT keeps safety and accepts stalling.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
