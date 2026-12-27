LAB.define({
  id: 'account-nonce', num: 23, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="6.5" width="17" height="12" rx="2"/><path d="M3.5 11h17"/><path d="M7 15h4"/></svg>',
  title: { ar: 'نموذج الحساب: nonce يمنع التكرار', en: 'The account model: a nonce stops replay' },
  subtitle: { ar: 'إيثريوم', en: 'Ethereum' },
  card: { ar: 'ابعت معاملات بنفس الـnonce أو بترتيب مقلوب وشوف الشبكة بترفض إيه وليه.', en: 'Send transactions with the same nonce or out of order and see what the network rejects, and why.' },
  fact: {
    ar: 'في نموذج الحساب (إيثريوم) كل حساب له nonce: عدد المعاملات اللي بعتها. المعاملة مقبولة بس لو الـnonce بتاعها = الـnonce الحالي للحساب. لو بعت نفس الـnonce مرتين، التانية بترفض (replay protection). ولو بعت nonce أعلى، بتستنى في الميمبول لحد ما الفجوة تتقفل. ده بيحمي من إعادة بث معاملة قديمة على الشبكة.',
    en: 'In the account model (Ethereum) each account has a nonce: how many transactions it has sent. A transaction is accepted only if its nonce equals the account\'s current nonce. Sending the same nonce twice means the second is rejected (replay protection). Sending a higher nonce leaves it waiting in the mempool until the gap closes. That is what stops an old signed transaction from being replayed on the network.'
  },
  plain: {
    ar: [
      "إيثريوم فيها حسابات فعلية: كل حساب (عنوان) عنده رصيد، وعنده عدّاد اسمه nonce بيزيد واحد مع كل معاملة بيبعتها. القاعدة صارمة: المعاملة بتتقبل بس لو الـnonce بتاعها يساوي الـnonce الحالي للحساب. يعني لو الـnonce الحالي 5، المعاملة اللي فيه 5 بس هي اللي بتتنفّذ، وبعدها الـnonce بيبقى 6. لو حد بعت معاملة قديمة اتعملت قبل كده، الـnonce بتاعها بقى أقل من الحالي، فبترفض. ده اللي بيمنع إعادة بث معاملة موقّعة قديمة (replay).",
      "تخيّلها زي أرقام فواتير في دفتر متسلسل: لو الفاتورة رقم 3 ضاعت، الفاتورة رقم 4 مش بتتحسب لحد ما 3 تتسجل. الترتيب مش رفاهية، هو اللي بيمنع حد يزوّد ورقة في النص.",
      "في الشاشة: منزلق بيحدد الـnonce اللي هتبعته، وزر بيبعت. لو بعت الـnonce الصح، الحساب بيتقدم وبيتنفّذ أي معاملة كانت مستنية في الفجوة. لو بعت nonce أقل، بترفض فورًا بسبب التكرار. لو بعت nonce أعلى، بتستنى في الطابور لحد ما الفجوة تتقفل — والعدّاد «في الانتظار» بيزيد، والسجل تحت بيسجّل كل قرار بالسبب. لو صفّرت الحساب، الـnonce بيرجع صفر والطابور بيتفضّى.",
      "الفايدة خارج الدرس إن ده الفرق بين «معاملة موقّعة» و«معاملة اتنفّذت»: التوقيع لوحده مش كفاية، لازم رقم يضمن إنها مرة واحدة وبالترتيب. وده بيفسّر مشكلة مشهورة: لو معاملة عالقة بـnonce معيّن، كل اللي بعدها مستني، والحل تبعتها تاني بنفس الرقم برسوم أعلى."
    ],
    en: [
      "Ethereum has real accounts. Every account, meaning every address, holds a balance and a counter called a nonce that rises by one with each transaction it sends. The rule is strict: a transaction is accepted only when its nonce equals the account's current nonce. If the account sits at five, only a transaction carrying five executes, and afterwards the account is at six. An old transaction sent earlier now carries a nonce below the current one and is rejected, which is what prevents a signed transaction from being replayed.",
      "Think of invoice numbers in a bound book. If invoice three goes missing, invoice four cannot be counted until three is recorded. The order is not a nicety; it is what stops someone slipping an extra page into the middle.",
      "On screen a slider sets the nonce you send and a button sends it. Send the right nonce and the account advances and any transaction waiting in the gap executes. Send a lower one and it is rejected immediately as a replay. Send a higher one and it waits in the queue until the gap closes, with the pending counter rising and the log recording each verdict and its reason. Resetting the account returns the nonce to zero and empties the queue.",
      "What carries outside the classroom is the difference between a signed transaction and an executed one. A signature alone is not enough; a number has to guarantee it runs once and in order. That also explains a familiar headache: one stuck transaction at a given nonce holds up everything behind it, and the cure is resending that same nonce with a higher fee."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> ابعت nonce = 0 مرتين، بعدين ابعت 2 قبل 1 وشوف الطابور.',
    en: '<b>Try this:</b> send nonce 0 twice, then send 2 before 1 and watch the queue.'
  },
  schematic: false,
  source: { label: 'Ethereum Yellow Paper — account nonce and transaction validity', url: 'https://ethereum.github.io/yellowpaper/paper.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var acctNonce = 0, pending = [], log = [];
    var mNonce = api.metric({ label: { ar: 'nonce الحساب', en: 'Account nonce' } });
    var mPending = api.metric({ label: { ar: 'في الانتظار', en: 'Pending' } });
    var mLast = api.metric({ label: { ar: 'آخر قرار', en: 'Last verdict' } });
    var goal = api.goal(api.t('ابعت معاملة صالحة الأول.', 'Send a valid transaction first.'));

    var nonceInput = 0;
    api.ui.slider(api.panel, { label: { ar: 'الـnonce في المعاملة', en: 'Transaction nonce' }, min: 0, max: 6, step: 1, value: 0,
      format: function (v) { return String(v); }, oninput: function (v) { nonceInput = v; } });
    api.ui.button(api.panel, { label: { ar: 'ابعت المعاملة', en: 'Send transaction' }, onclick: function () { send(nonceInput); } });
    api.ui.button(api.panel, { label: { ar: 'صفّر الحساب', en: 'Reset account' }, onclick: function () { acctNonce = 0; pending = []; log = []; render(); } });

    function send(n) {
      if (n < acctNonce) { log.unshift({ n: n, ok: false, why: api.t('مرفوضة: nonce قديم (تكرار)', 'rejected: stale nonce (replay)') }); }
      else if (n === acctNonce) {
        acctNonce++;
        log.unshift({ n: n, ok: true, why: api.t('مقبولة ونُفّذت', 'accepted and executed') });
        // تنفيذ أي معاملات كانت مستنية
        var moved = true;
        while (moved) {
          moved = false;
          for (var i = 0; i < pending.length; i++) if (pending[i].n === acctNonce) {
            log.unshift({ n: pending[i].n, ok: true, why: api.t('كانت مستنية — نُفّذت الآن', 'was queued — executed now') });
            pending.splice(i, 1); acctNonce++; moved = true; break;
          }
        }
      } else {
        pending.push({ n: n });
        log.unshift({ n: n, ok: null, why: api.t('في الانتظار: فجوة في الـnonce', 'queued: nonce gap') });
      }
      if (log.length > 6) log.pop();
      render();
    }

    function render() {
      mNonce.set(String(acctNonce));
      mPending.set(String(pending.length));
      var last = log[0];
      mLast.set(last ? (last.ok === true ? api.t('مقبولة', 'accepted') : last.ok === false ? api.t('مرفوضة', 'rejected') : api.t('في الانتظار', 'queued')) : '—');
      mLast.tone(last && last.ok === true ? '#5bd97a' : last && last.ok === false ? '#ef6472' : '#f7b23f');
      if (log.some(function (l) { return l.ok === true; })) goal.set(true, api.t('الحساب بيتقدّم بـnonce متسلسل — الفجوات بتوقف التنفيذ.', 'The account advances on sequential nonces — gaps halt execution.'));
      else goal.set(false, api.t('ابعت معاملة صالحة الأول.', 'Send a valid transaction first.'));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('حالة الحساب: nonce = ' + acctNonce, 'Account state: nonce = ' + acctNonce), padX, 18);
      // صف المعاملات
      for (var i = 0; i < 7; i++) {
        var x = padX + i * ((w - padX * 2) / 7);
        var done = i < acctNonce;
        var queued = pending.some(function (p) { return p.n === i; });
        ctx.fillStyle = done ? 'rgba(91,217,122,0.2)' : queued ? 'rgba(247,178,63,0.18)' : 'rgba(12,20,33,0.9)';
        ctx.strokeStyle = done ? '#5bd97a' : queued ? '#f7b23f' : '#24374f';
        ctx.fillRect(x + 2, 32, (w - padX * 2) / 7 - 6, 40);
        ctx.strokeRect(x + 2, 32, (w - padX * 2) / 7 - 6, 40);
        ctx.textAlign = 'center';
        ctx.font = '600 11px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = done ? '#9ef0b4' : queued ? '#ffd88a' : 'rgba(140,165,195,0.8)';
        ctx.fillText('n=' + i, x + (w - padX * 2) / 14, 56);
      }
      // سجل القرارات
      log.forEach(function (l, i) {
        var y = 96 + i * 22;
        ctx.textAlign = 'left';
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = l.ok === true ? '#9ef0b4' : l.ok === false ? '#ffb3bc' : '#ffd88a';
        ctx.fillText('nonce ' + l.n + ' — ' + l.why, padX, y);
      });
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الـnonce بيحوّل «معاملة موقّعة» لمعاملة تنفّذ مرة واحدة وبالترتيب. من غيره، أي حد بيمسك معاملة قديمة يقدر يعيد بثها.',
      '<b>Takeaway:</b> The nonce turns a signed transaction into one that runs exactly once, in order. Without it, anyone holding an old transaction could rebroadcast it.'));

    render();
    st.onDraw(function () { render(); });
  }
});
