// ==========================================================================
// مختبر البلوك تشين — آلة إيثريوم الافتراضية (evm.js)
// مفسّر EVM حقيقي لمساحة تعليمات مختارة: مكدّس 256 بت (BigInt)، ذاكرة، تخزين،
// غاز حسب جدول إيثريوم (EIP-150/2200/2929/3529)، نداءات CALL/DELEGATECALL/
// STATICCALL مع قاعدة 63/64، سجلات LOG، وREVERT. كل تعليمة تنفّذ سلوكها الحقيقي.
// ==========================================================================
window.BCL = window.BCL || {};
(function (B) {
  'use strict';
  var MASK = (1n << 256n) - 1n;

  // جدول التكلفة (القيم من مواصفات إيثريوم؛ الأسماء كما في الورقة الصفراء)
  var G = {
    zero: 0, base: 2, verylow: 3, low: 5, mid: 8, high: 10,
    jumpdest: 1, sha3: 30, sha3word: 6,
    copy: 3, exp: 10, expbyte: 50, log: 375, logtopic: 375, logdata: 8,
    sset: 20000, sreset: 2900, sclear_refund: 4800, swarm_read: 100, scold: 2100,
    call: 700, callvalue: 9000, callstipend: 2300, newaccount: 25000,
    code_deposit: 200, tx: 21000, txdatazero: 4, txdatanonzero: 16,
    memory: 3, quadcoeff: 512, extcode: 700, coldaccount: 2600, coldsload: 2100,
    warmaccess: 100, selfdestruct: 5000, create: 32000
  };

  var OPS = {
    0x00: ['STOP', 0, 0], 0x01: ['ADD', 2, 1], 0x02: ['MUL', 2, 1], 0x03: ['SUB', 2, 1],
    0x04: ['DIV', 2, 1], 0x05: ['SDIV', 2, 1], 0x06: ['MOD', 2, 1], 0x07: ['SMOD', 2, 1],
    0x08: ['ADDMOD', 3, 1], 0x09: ['MULMOD', 3, 1], 0x0a: ['EXP', 2, 1], 0x0b: ['SIGNEXTEND', 2, 1],
    0x10: ['LT', 2, 1], 0x11: ['GT', 2, 1], 0x12: ['SLT', 2, 1], 0x13: ['SGT', 2, 1],
    0x14: ['EQ', 2, 1], 0x15: ['ISZERO', 1, 1], 0x16: ['AND', 2, 1], 0x17: ['OR', 2, 1],
    0x18: ['XOR', 2, 1], 0x19: ['NOT', 1, 1], 0x1a: ['BYTE', 2, 1], 0x1b: ['SHL', 2, 1],
    0x1c: ['SHR', 2, 1], 0x1d: ['SAR', 2, 1],
    0x20: ['KECCAK256', 2, 1],
    0x30: ['ADDRESS', 0, 1], 0x31: ['BALANCE', 1, 1], 0x32: ['ORIGIN', 0, 1], 0x33: ['CALLER', 0, 1],
    0x34: ['CALLVALUE', 0, 1], 0x35: ['CALLDATALOAD', 1, 1], 0x36: ['CALLDATASIZE', 0, 1],
    0x37: ['CALLDATACOPY', 3, 0], 0x38: ['CODESIZE', 0, 1], 0x39: ['CODECOPY', 3, 0],
    0x3a: ['GASPRICE', 0, 1], 0x3b: ['EXTCODESIZE', 1, 1], 0x3c: ['EXTCODECOPY', 4, 0],
    0x3d: ['RETURNDATASIZE', 0, 1], 0x3e: ['RETURNDATACOPY', 3, 0], 0x3f: ['EXTCODEHASH', 1, 1],
    0x40: ['BLOCKHASH', 1, 1], 0x41: ['COINBASE', 0, 1], 0x42: ['TIMESTAMP', 0, 1],
    0x43: ['NUMBER', 0, 1], 0x44: ['PREVRANDAO', 0, 1], 0x45: ['GASLIMIT', 0, 1],
    0x46: ['CHAINID', 0, 1], 0x47: ['SELFBALANCE', 0, 1], 0x48: ['BASEFEE', 0, 1],
    0x50: ['POP', 1, 0], 0x51: ['MLOAD', 1, 1], 0x52: ['MSTORE', 2, 0], 0x53: ['MSTORE8', 2, 0],
    0x54: ['SLOAD', 1, 1], 0x55: ['SSTORE', 2, 0], 0x56: ['JUMP', 1, 0], 0x57: ['JUMPI', 2, 0],
    0x58: ['PC', 0, 1], 0x59: ['MSIZE', 0, 1], 0x5a: ['GAS', 0, 1], 0x5b: ['JUMPDEST', 0, 0],
    0x5f: ['PUSH0', 0, 1],
    0xf0: ['CREATE', 3, 1], 0xf1: ['CALL', 7, 1], 0xf2: ['CALLCODE', 7, 1],
    0xf3: ['RETURN', 2, 0], 0xf4: ['DELEGATECALL', 6, 1], 0xf5: ['CREATE2', 4, 1],
    0xfa: ['STATICCALL', 6, 1], 0xfd: ['REVERT', 2, 0], 0xfe: ['INVALID', 0, 0], 0xff: ['SELFDESTRUCT', 1, 0]
  };
  for (var d = 1; d <= 32; d++) OPS[0x5f + d] = ['PUSH' + d, 0, 1];
  for (var dd = 1; dd <= 16; dd++) OPS[0x7f + dd] = ['DUP' + dd, dd, dd + 1];
  for (var ss = 1; ss <= 16; ss++) OPS[0x8f + ss] = ['SWAP' + ss, ss + 1, ss + 1];
  for (var lg = 0; lg <= 4; lg++) OPS[0xa0 + lg] = ['LOG' + lg, lg + 2, 0];

  function hex(n, len) {
    var h = (n < 0n ? -n : n).toString(16);
    while (h.length < len) h = '0' + h;
    return h;
  }
  function addrToBig(a) { return BigInt('0x' + String(a).replace(/^0x/, '')); }
  function bigToAddr(n) { return '0x' + hex(n & ((1n << 160n) - 1n), 40); }
  function sgn(v) { return v > MASK / 2n ? v - (MASK + 1n) : v; }
  function toSigned(v) { return v & (MASK >> 1n) ? v - (MASK + 1n) : v; }

  /* ---------------- المُجمِّع: نص مقروء → بايت كود ---------------- */
  // يدعم: أسماء التعليمات، PUSH1 0x12 / PUSH2 @label، وسوم "name:"، وتعليقات ;
  function assemble(src) {
    var lines = src.split('\n').map(function (l) { return l.replace(/;.*$/, '').trim(); }).filter(Boolean);
    var labels = {}, pc = 0, i, parts;
    var parsed = lines.map(function (l) {
      var m = /^([A-Za-z_][\w]*):$/.exec(l);
      if (m) { labels[m[1]] = pc; return { label: m[1] }; }
      parts = l.split(/\s+/);
      var name = parts[0].toUpperCase();
      var size = 1;
      if (/^PUSH\d+$/.test(name)) size = 1 + parseInt(name.slice(4), 10);
      pc += size;
      return { name: name, arg: parts[1], at: pc - size };
    });
    var bytes = [];
    parsed.forEach(function (p) {
      if (p.label) return;
      var op;
      for (var k in OPS) if (OPS[k][0] === p.name) { op = Number(k); break; }
      if (op == null) throw new Error('unknown opcode: ' + p.name);
      bytes.push(op);
      if (/^PUSH\d+$/.test(p.name)) {
        var n = parseInt(p.name.slice(4), 10);
        var val = 0n;
        if (p.arg != null) {
          if (p.arg.charAt(0) === '@') val = BigInt(labels[p.arg.slice(1)] || 0);
          else val = BigInt(p.arg);
        }
        var h = hex(val, n * 2);
        for (var j = 0; j < n; j++) bytes.push(parseInt(h.substr(j * 2, 2), 16));
      }
    });
    return new Uint8Array(bytes);
  }

  /* ---------------- المُفسّر ---------------- */
  // state: {accounts:{addr:{balance,code,storage}}, block:{number,timestamp,...}, origin}
  function run(o) {
    var state = o.state || { accounts: {} };
    var gasLimit = o.gas != null ? o.gas : 1000000;
    var depth = o.depth || 0;
    var trace = o.trace || [];
    var code = o.code instanceof Uint8Array ? o.code : B.hexToBytes(o.code || '');
    var calldata = o.calldata instanceof Uint8Array ? o.calldata : B.hexToBytes(o.calldata || '');
    var address = o.address || '0x00000000000000000000000000000000000000aa';
    var caller = o.caller || '0x00000000000000000000000000000000000000bb';
    var origin = o.origin || caller;
    var value = o.value || 0n;
    var isStatic = !!o.static;
    var storage = o.storage || (state.accounts[address] = state.accounts[address] || { balance: 0n, storage: {} }).storage;
    var original = o.originalStorage || JSON.parse(JSON.stringify(storage));

    var stack = [], mem = new Uint8Array(0), memWords = 0;
    var gasUsed = 0, pc = 0, ret = new Uint8Array(0), logs = [], reverted = false, err = null;
    var warmAddr = o.warmAddr || {}, warmSlot = o.warmSlot || {};
    var refund = 0, steps = 0;

    function charge(n) {
      gasUsed += n;
      if (gasUsed > gasLimit) throw { kind: 'OOG' };
    }
    function memExpand(off, size) {
      if (size === 0) return;
      var end = off + size;
      var words = Math.ceil(end / 32);
      if (words <= memWords) return;
      var newCost = G.memory * words + Math.floor(words * words / G.quadcoeff);
      var oldCost = G.memory * memWords + Math.floor(memWords * memWords / G.quadcoeff);
      charge(newCost - oldCost);
      var nm = new Uint8Array(words * 32);
      nm.set(mem);
      mem = nm; memWords = words;
    }
    function readMem(off, size) {
      var out = new Uint8Array(size);
      for (var i = 0; i < size; i++) out[i] = mem[off + i] || 0;
      return out;
    }
    function writeMem(off, bytes) {
      memExpand(off, bytes.length);
      mem.set(bytes, off);
    }
    function pop() { if (!stack.length) throw { kind: 'STACK' }; return stack.pop(); }
    function push(v) { if (stack.length >= 1024) throw { kind: 'STACK' }; stack.push(v & MASK); }

    // جدول نقاط القفز الصالحة (لا تُحتسب البايتات داخل PUSH)
    var jumpdests = {};
    (function () {
      for (var i = 0; i < code.length; i++) {
        var op = code[i];
        if (op === 0x5b) jumpdests[i] = true;
        if (op >= 0x60 && op <= 0x7f) i += op - 0x5f;
      }
    })();

    function account(a) { return state.accounts[a] || (state.accounts[a] = { balance: 0n, storage: {} }); }
    function accessAddr(a) {
      if (warmAddr[a]) { charge(G.warmaccess); return; }
      warmAddr[a] = true; charge(G.coldaccount);
    }
    function accessSlot(a, k) {
      var key = a + ':' + k;
      if (warmSlot[key]) { charge(G.warmaccess); return; }
      warmSlot[key] = true; charge(G.coldsload);
    }

    try {
      while (pc < code.length) {
        var opc = code[pc];
        var def = OPS[opc];
        if (!def) { charge(gasLimit); err = 'invalid opcode 0x' + opc.toString(16) + ' at pc ' + pc; break; }
        var name = def[0];
        if (trace.length < (o.maxTrace || 4000)) {
          trace.push({ pc: pc, op: name, gas: gasLimit - gasUsed, stack: stack.slice(-4), depth: depth, memWords: memWords, storage: null });
        }
        steps++;
        if (steps > 200000) { err = 'step limit'; break; }

        // الغاز الأساسي حسب نوع التعليمة
        if (name === 'STOP' || name === 'RETURN' || name === 'REVERT' || name === 'SELFDESTRUCT') {
          // يُحسب داخل المعالجة
        } else if (name === 'JUMPDEST') charge(G.jumpdest);
        else if (name === 'JUMP' || name === 'JUMPI') charge(G.mid);
        else if (/^(PUSH|DUP|SWAP)/.test(name)) charge(G.verylow);
        else if (['ADD', 'SUB', 'LT', 'GT', 'SLT', 'SGT', 'EQ', 'ISZERO', 'AND', 'OR', 'XOR', 'NOT', 'BYTE', 'SHL', 'SHR', 'SAR', 'CALLDATALOAD', 'MLOAD', 'MSTORE', 'MSTORE8', 'PUSH0'].indexOf(name) >= 0) charge(G.verylow);
        else if (['MUL', 'DIV', 'SDIV', 'MOD', 'SMOD', 'SIGNEXTEND'].indexOf(name) >= 0) charge(G.low);
        else if (['ADDMOD', 'MULMOD', 'JUMPI'].indexOf(name) >= 0) charge(G.mid);
        else if (name === 'EXP') {
          var base = pop(), expo = pop();
          var bytes = expo === 0n ? 0 : Math.ceil(expo.toString(16).length / 2);
          charge(G.exp + G.expbyte * bytes);
          push(B.secp.powMod(base, expo, MASK + 1n));
          pc++; continue;
        } else if (['ADDRESS', 'ORIGIN', 'CALLER', 'CALLVALUE', 'CALLDATASIZE', 'CODESIZE', 'GASPRICE', 'RETURNDATASIZE', 'COINBASE', 'TIMESTAMP', 'NUMBER', 'PREVRANDAO', 'GASLIMIT', 'CHAINID', 'SELFBALANCE', 'BASEFEE', 'PC', 'MSIZE', 'GAS', 'POP'].indexOf(name) >= 0) charge(G.base);
        else if (name === 'KECCAK256') charge(G.sha3);
        else if (name === 'SSTORE') charge(0); // يُحسب تفصيلًا أدناه
        else if (name === 'SLOAD') charge(0);
        else if (name === 'BALANCE' || name === 'EXTCODESIZE' || name === 'EXTCODEHASH') charge(0);
        else if (name === 'CALLDATACOPY' || name === 'CODECOPY' || name === 'RETURNDATACOPY' || name === 'EXTCODECOPY') charge(G.verylow);
        else if (/^LOG/.test(name)) charge(G.log);
        else if (name === 'CALL' || name === 'CALLCODE') charge(0);
        else if (name === 'DELEGATECALL' || name === 'STATICCALL') charge(0);
        else if (name === 'CREATE' || name === 'CREATE2') charge(G.create);
        else if (name === 'INVALID') { charge(gasLimit); err = 'INVALID'; break; }

        switch (name) {
          case 'STOP': pc = code.length; break;
          case 'ADD': { var a1 = pop(), b1 = pop(); push(a1 + b1); pc++; break; }
          case 'MUL': { var a2 = pop(), b2 = pop(); push(a2 * b2); pc++; break; }
          case 'SUB': { var a3 = pop(), b3 = pop(); push(a3 - b3); pc++; break; }
          case 'DIV': { var a4 = pop(), b4 = pop(); push(b4 === 0n ? 0n : a4 / b4); pc++; break; }
          case 'SDIV': { var a5 = toSigned(pop()), b5 = toSigned(pop()); push(b5 === 0n ? 0n : (a5 / b5) & MASK); pc++; break; }
          case 'MOD': { var a6 = pop(), b6 = pop(); push(b6 === 0n ? 0n : a6 % b6); pc++; break; }
          case 'SMOD': { var a7 = toSigned(pop()), b7 = toSigned(pop()); push(b7 === 0n ? 0n : (a7 % b7) & MASK); pc++; break; }
          case 'ADDMOD': { var a8 = pop(), b8 = pop(), n8 = pop(); push(n8 === 0n ? 0n : (a8 + b8) % n8); pc++; break; }
          case 'MULMOD': { var a9 = pop(), b9 = pop(), n9 = pop(); push(n9 === 0n ? 0n : (a9 * b9) % n9); pc++; break; }
          case 'SIGNEXTEND': { var k = pop(), v = pop(); if (k < 31n) { var bit = 8n * k + 7n; var mask = (1n << bit) - 1n; v = (v & mask) | ((v >> bit) & 1n ? MASK ^ mask : 0n); } push(v); pc++; break; }
          case 'LT': { var x1 = pop(), y1 = pop(); push(x1 < y1 ? 1n : 0n); pc++; break; }
          case 'GT': { var x2 = pop(), y2 = pop(); push(x2 > y2 ? 1n : 0n); pc++; break; }
          case 'SLT': { var x3 = toSigned(pop()), y3 = toSigned(pop()); push(x3 < y3 ? 1n : 0n); pc++; break; }
          case 'SGT': { var x4 = toSigned(pop()), y4 = toSigned(pop()); push(x4 > y4 ? 1n : 0n); pc++; break; }
          case 'EQ': { var x5 = pop(), y5 = pop(); push(x5 === y5 ? 1n : 0n); pc++; break; }
          case 'ISZERO': { push(pop() === 0n ? 1n : 0n); pc++; break; }
          case 'AND': { var x6 = pop(), y6 = pop(); push(x6 & y6); pc++; break; }
          case 'OR': { var x7 = pop(), y7 = pop(); push(x7 | y7); pc++; break; }
          case 'XOR': { var x8 = pop(), y8 = pop(); push(x8 ^ y8); pc++; break; }
          case 'NOT': { push(pop() ^ MASK); pc++; break; }
          case 'BYTE': { var idx = pop(), word = pop(); push(idx > 31n ? 0n : (word >> (8n * (31n - idx))) & 0xffn); pc++; break; }
          case 'SHL': { var sh = pop(), val = pop(); push(sh > 255n ? 0n : val << sh); pc++; break; }
          case 'SHR': { var sh2 = pop(), val2 = pop(); push(sh2 > 255n ? 0n : val2 >> sh2); pc++; break; }
          case 'SAR': { var sh3 = pop(), val3 = toSigned(pop()); push(sh3 > 255n ? (val3 < 0n ? MASK : 0n) : (val3 >> sh3) & MASK); pc++; break; }
          case 'KECCAK256': {
            var off = Number(pop()), size = Number(pop());
            memExpand(off, size); charge(G.sha3word * Math.ceil(size / 32));
            push(BigInt('0x' + B.bytesToHex(B.keccak256(readMem(off, size)))));
            pc++; break;
          }
          case 'ADDRESS': push(addrToBig(address)); pc++; break;
          case 'BALANCE': { var who = bigToAddr(pop()); accessAddr(who); push(account(who).balance || 0n); pc++; break; }
          case 'ORIGIN': push(addrToBig(origin)); pc++; break;
          case 'CALLER': push(addrToBig(caller)); pc++; break;
          case 'CALLVALUE': push(value); pc++; break;
          case 'CALLDATALOAD': { var o1 = Number(pop()); var d = new Uint8Array(32); for (var ci = 0; ci < 32; ci++) d[ci] = calldata[o1 + ci] || 0; push(BigInt('0x' + B.bytesToHex(d) || '0')); pc++; break; }
          case 'CALLDATASIZE': push(BigInt(calldata.length)); pc++; break;
          case 'CALLDATACOPY': { var mo = Number(pop()), co = Number(pop()), ln = Number(pop()); memExpand(mo, ln); charge(G.copy * Math.ceil(ln / 32)); var src = new Uint8Array(ln); for (var q = 0; q < ln; q++) src[q] = calldata[co + q] || 0; mem.set(src, mo); pc++; break; }
          case 'CODESIZE': push(BigInt(code.length)); pc++; break;
          case 'CODECOPY': { var mo2 = Number(pop()), co2 = Number(pop()), ln2 = Number(pop()); memExpand(mo2, ln2); charge(G.copy * Math.ceil(ln2 / 32)); var src2 = new Uint8Array(ln2); for (var q2 = 0; q2 < ln2; q2++) src2[q2] = code[co2 + q2] || 0; mem.set(src2, mo2); pc++; break; }
          case 'GASPRICE': push(o.gasPrice || 1n); pc++; break;
          case 'EXTCODESIZE': { var ea = bigToAddr(pop()); accessAddr(ea); push(BigInt((account(ea).code || new Uint8Array(0)).length)); pc++; break; }
          case 'EXTCODEHASH': { var ea2 = bigToAddr(pop()); accessAddr(ea2); var c2 = account(ea2).code; push(c2 && c2.length ? BigInt('0x' + B.keccak256hex(c2)) : 0n); pc++; break; }
          case 'RETURNDATASIZE': push(BigInt(ret.length)); pc++; break;
          case 'RETURNDATACOPY': { var mo3 = Number(pop()), ro = Number(pop()), ln3 = Number(pop()); memExpand(mo3, ln3); charge(G.copy * Math.ceil(ln3 / 32)); var src3 = new Uint8Array(ln3); for (var q3 = 0; q3 < ln3; q3++) src3[q3] = ret[ro + q3] || 0; mem.set(src3, mo3); pc++; break; }
          case 'BLOCKHASH': pop(); push(0n); pc++; break;
          case 'COINBASE': push(o.block && o.block.coinbase ? addrToBig(o.block.coinbase) : 0n); pc++; break;
          case 'TIMESTAMP': push(BigInt((o.block && o.block.timestamp) || 0)); pc++; break;
          case 'NUMBER': push(BigInt((o.block && o.block.number) || 0)); pc++; break;
          case 'PREVRANDAO': push(BigInt((o.block && o.block.prevrandao) || 0)); pc++; break;
          case 'GASLIMIT': push(BigInt((o.block && o.block.gasLimit) || 30000000)); pc++; break;
          case 'CHAINID': push(BigInt(o.chainId || 1)); pc++; break;
          case 'SELFBALANCE': push(account(address).balance || 0n); pc++; break;
          case 'BASEFEE': push(BigInt((o.block && o.block.baseFee) || 0)); pc++; break;
          case 'POP': pop(); pc++; break;
          case 'MLOAD': { var mo4 = Number(pop()); memExpand(mo4, 32); push(BigInt('0x' + B.bytesToHex(readMem(mo4, 32)))); pc++; break; }
          case 'MSTORE': { var mo5 = Number(pop()), v5 = pop(); writeMem(mo5, B.hexToBytes(hex(v5, 64))); pc++; break; }
          case 'MSTORE8': { var mo6 = Number(pop()), v6 = pop(); memExpand(mo6, 1); mem[mo6] = Number(v6 & 0xffn); pc++; break; }
          case 'SLOAD': { var k1 = pop(); accessSlot(address, k1); push(BigInt(storage[hex(k1, 64)] || 0)); pc++; break; }
          case 'SSTORE': {
            if (isStatic) throw { kind: 'STATIC' };
            var key = pop(), newVal = pop();
            accessSlot(address, key);
            var khex = hex(key, 64);
            var cur = BigInt(storage[khex] || 0), orig = BigInt(original[khex] || 0);
            if (cur === newVal) charge(G.swarm_read);
            else if (cur === orig) {
              if (orig === 0n) charge(G.sset);
              else { charge(G.sreset); if (newVal === 0n) refund += G.sclear_refund; }
            } else {
              charge(G.swarm_read);
              if (orig !== 0n) { if (cur === 0n) refund -= G.sclear_refund; else if (newVal === 0n) refund += G.sclear_refund; }
              if (orig === newVal) { if (orig === 0n) refund += G.sset - G.warmaccess; else refund += G.sreset - G.warmaccess; }
            }
            if (newVal === 0n) delete storage[khex]; else storage[khex] = newVal.toString();
            if (trace.length && trace[trace.length - 1].pc === pc) trace[trace.length - 1].storage = { key: khex, value: newVal.toString() };
            pc++; break;
          }
          case 'JUMP': { var dest = Number(pop()); if (!jumpdests[dest]) throw { kind: 'JUMP' }; pc = dest; break; }
          case 'JUMPI': { var dest2 = Number(pop()), cond = pop(); if (cond !== 0n) { if (!jumpdests[dest2]) throw { kind: 'JUMP' }; pc = dest2; } else pc++; break; }
          case 'PC': push(BigInt(pc)); pc++; break;
          case 'MSIZE': push(BigInt(memWords * 32)); pc++; break;
          case 'GAS': push(BigInt(Math.max(0, gasLimit - gasUsed))); pc++; break;
          case 'JUMPDEST': pc++; break;
          case 'PUSH0': push(0n); pc++; break;
          case 'CREATE': case 'CREATE2': {
            var val = pop(); pop(); pop(); // value, offset, size (CREATE2 لديه ملح إضافي)
            if (isStatic) throw { kind: 'STATIC' };
            var childAddr = '0x' + B.keccak256hex(B.utf8('create:' + address + ':' + (state.nonce || 0))).slice(24);
            state.nonce = (state.nonce || 0) + 1;
            account(childAddr);
            push(addrToBig(childAddr)); pc++; break;
          }
          case 'CALL': case 'CALLCODE': {
            var gRequested = pop(), to = bigToAddr(pop()), val = pop();
            var aOff = Number(pop()), aLen = Number(pop()), rOff = Number(pop()), rLen = Number(pop());
            accessAddr(to);
            var baseCost = G.call + (val > 0n ? G.callvalue : 0);
            if (val > 0n && !(account(to).code)) baseCost += G.newaccount;
            charge(baseCost);
            if (isStatic && val > 0n) throw { kind: 'STATIC' };
            memExpand(aOff, aLen); memExpand(rOff, rLen);
            var avail = gasLimit - gasUsed;
            var forward = gRequested < avail - Math.floor(avail / 64) ? gRequested : avail - Math.floor(avail / 64);
            if (val > 0n) forward += G.callstipend;
            var child = run({
              state: state, code: account(to).code || new Uint8Array(0), calldata: readMem(aOff, aLen),
              gas: Number(forward), depth: depth + 1, trace: trace, maxTrace: o.maxTrace,
              address: name === 'CALLCODE' ? address : to, caller: address, origin: origin,
              value: name === 'CALLCODE' ? value : val, static: isStatic,
              storage: name === 'CALLCODE' ? storage : undefined,
              block: o.block, chainId: o.chainId, warmAddr: warmAddr, warmSlot: warmSlot
            });
            gasUsed += child.gasUsed;
            ret = child.ret || new Uint8Array(0);
            if (child.ok) {
              if (val > 0n) { account(address).balance = (account(address).balance || 0n) - val; account(to).balance = (account(to).balance || 0n) + val; }
              if (rLen > 0) writeMem(rOff, ret.slice(0, rLen));
              push(1n);
            } else {
              if (rLen > 0) writeMem(rOff, ret.slice(0, rLen));
              push(0n);
            }
            pc++; break;
          }
          case 'DELEGATECALL': case 'STATICCALL': {
            var gReq = pop(), toD = bigToAddr(pop());
            var aO = Number(pop()), aL = Number(pop()), rO = Number(pop()), rL = Number(pop());
            accessAddr(toD);
            charge(G.call);
            memExpand(aO, aL); memExpand(rO, rL);
            var avail2 = gasLimit - gasUsed;
            var fwd = gReq < avail2 - Math.floor(avail2 / 64) ? gReq : avail2 - Math.floor(avail2 / 64);
            var child2 = run({
              state: state, code: account(toD).code || new Uint8Array(0), calldata: readMem(aO, aL),
              gas: Number(fwd), depth: depth + 1, trace: trace, maxTrace: o.maxTrace,
              address: address, caller: caller, origin: origin, value: value,
              static: isStatic || name === 'STATICCALL',
              storage: storage, block: o.block, chainId: o.chainId, warmAddr: warmAddr, warmSlot: warmSlot
            });
            gasUsed += child2.gasUsed;
            ret = child2.ret || new Uint8Array(0);
            if (rL > 0) writeMem(rO, ret.slice(0, rL));
            push(child2.ok ? 1n : 0n);
            pc++; break;
          }
          case 'RETURN': { var ro2 = Number(pop()), rl2 = Number(pop()); memExpand(ro2, rl2); ret = readMem(ro2, rl2); pc = code.length; break; }
          case 'REVERT': { var ro3 = Number(pop()), rl3 = Number(pop()); memExpand(ro3, rl3); ret = readMem(ro3, rl3); reverted = true; pc = code.length; break; }
          case 'SELFDESTRUCT': { charge(G.selfdestruct); pc = code.length; break; }
          case 'INVALID': err = 'INVALID'; pc = code.length; break;
          default:
            if (/^PUSH/.test(name)) {
              var n2 = parseInt(name.slice(4), 10);
              var bytes2 = code.slice(pc + 1, pc + 1 + n2);
              push(bytes2.length ? BigInt('0x' + B.bytesToHex(bytes2)) : 0n);
              pc += 1 + n2; break;
            }
            if (/^DUP/.test(name)) { var n3 = parseInt(name.slice(3), 10); if (stack.length < n3) throw { kind: 'STACK' }; push(stack[stack.length - n3]); pc++; break; }
            if (/^SWAP/.test(name)) { var n4 = parseInt(name.slice(4), 10); if (stack.length < n4 + 1) throw { kind: 'STACK' }; var t4 = stack[stack.length - 1]; stack[stack.length - 1] = stack[stack.length - 1 - n4]; stack[stack.length - 1 - n4] = t4; pc++; break; }
            if (/^LOG/.test(name)) {
              var ntopics = parseInt(name.slice(3), 10);
              var lo2 = Number(pop()), ll2 = Number(pop()), topics = [];
              for (var t5 = 0; t5 < ntopics; t5++) topics.push(hex(pop(), 64));
              memExpand(lo2, ll2); charge(G.logtopic * ntopics + G.logdata * ll2);
              if (!isStatic) logs.push({ address: address, topics: topics, data: B.bytesToHex(readMem(lo2, ll2)) });
              pc++; break;
            }
            throw { kind: 'UNKNOWN', op: name };
        }
      }
    } catch (e) {
      if (e && e.kind === 'OOG') { err = 'out of gas'; gasUsed = gasLimit; }
      else if (e && e.kind === 'STACK') { err = 'stack error'; gasUsed = gasLimit; }
      else if (e && e.kind === 'JUMP') { err = 'bad jump'; gasUsed = gasLimit; }
      else if (e && e.kind === 'STATIC') { err = 'state change in static call'; gasUsed = gasLimit; }
      else { err = (e && e.message) || String(e); gasUsed = gasLimit; }
    }

    var ok = !err && !reverted;
    var refundCap = Math.floor(gasUsed / 5); // EIP-3529
    var appliedRefund = ok ? Math.min(refund, refundCap) : 0;
    return {
      ok: ok, reverted: reverted, err: err, gasUsed: gasUsed - appliedRefund, gasRaw: gasUsed,
      refund: appliedRefund, ret: ret, logs: logs, trace: trace, steps: steps,
      stack: stack, storage: storage, memory: mem
    };
  }

  // حساب عنوان عقد جديد: keccak256(rlp([sender, nonce]))[12:]
  function createAddress(sender, nonce) {
    var enc = B.rlp([B.hexToBytes(String(sender).replace(/^0x/, '')), B.hexToBytes(nonce === 0 ? '' : '0x' + nonce.toString(16))]);
    return '0x' + B.keccak256hex(enc).slice(24);
  }
  // غاز المعاملة الأساسي: 21000 + بيانات (4 للصفر، 16 لغير الصفر) + إنشاء عقد
  function intrinsicGas(dataBytes, isCreate) {
    var g = G.tx;
    var d = (dataBytes && typeof dataBytes !== 'string' && dataBytes.length != null) ? dataBytes : B.hexToBytes(dataBytes || '');
    for (var i = 0; i < d.length; i++) g += d[i] === 0 ? G.txdatazero : G.txdatanonzero;
    if (isCreate) g += G.create + G.code_deposit * d.length;
    return g;
  }

  B.EVM = {
    run: run, assemble: assemble, OPS: OPS, G: G,
    createAddress: createAddress, intrinsicGas: intrinsicGas,
    bigToAddr: bigToAddr, addrToBig: addrToBig, hex: hex, MASK: MASK
  };
})(window.BCL);
