// اختبارات آلة EVM: مكدّس، غاز، تخزين، نداءات، عنوان عقد، غاز المعاملة
import fs from 'node:fs';
import vm from 'node:vm';

const sandbox = { window: {}, console };
sandbox.window.BCL_WORDS = fs.readFileSync(new URL('../bip39-english.txt', import.meta.url), 'utf8');
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(new URL('../crypto.js', import.meta.url), 'utf8'), sandbox);
vm.runInContext(fs.readFileSync(new URL('../evm.js', import.meta.url), 'utf8'), sandbox);
const B = sandbox.window.BCL;
const E = B.EVM;

let pass = 0, fail = 0;
function eq(name, got, want) {
  if (String(got) === String(want)) { pass++; console.log('ok   ' + name); }
  else { fail++; console.log('FAIL ' + name + '\n     got  ' + got + '\n     want ' + want); }
}

// 1) حساب بسيط
let r = E.run({ code: E.assemble('PUSH1 2\nPUSH1 3\nADD\nSTOP'), gas: 100000 });
eq('add', r.ok && r.stack[0], 5);
eq('add gas', r.gasUsed, 9); // 3+3+3

// 2) تخزين: أول كتابة 20000 + 2100 بارد + 100 وصول
let st = {};
r = E.run({ code: E.assemble('PUSH1 7\nPUSH1 0\nSSTORE\nPUSH1 0\nSLOAD\nSTOP'), gas: 100000, storage: st });
eq('sstore ok', r.ok, true);
eq('sload value', r.stack[0], 7);
eq('sstore cold+set gas', r.gasUsed, 3 + 3 + 2100 + 20000 + 3 + 100);
eq('storage persisted', st['0'.repeat(64)], '7');

// 3) تمدد الذاكرة: MSTORE عند 1024 بايت = 33 كلمة
r = E.run({ code: E.assemble('PUSH1 1\nPUSH2 1024\nMSTORE\nSTOP'), gas: 100000 });
const words = 33;
const memCost = 3 * words + Math.floor(words * words / 512);
eq('memory expansion', r.gasUsed, 3 + 3 + 3 + memCost);

// 4) نداء بين عقدين
const state = { accounts: {} };
state.accounts['0x00000000000000000000000000000000000000b2'] = {
  balance: 0n, storage: {},
  code: E.assemble('PUSH1 42\nPUSH1 0\nMSTORE\nPUSH1 32\nPUSH1 0\nRETURN')
};
state.accounts['0x00000000000000000000000000000000000000a1'] = {
  balance: 0n, storage: {},
  code: E.assemble('PUSH1 32\nPUSH1 0\nPUSH1 0\nPUSH1 0\nPUSH1 0\nPUSH20 0x00000000000000000000000000000000000000b2\nGAS\nCALL\nPOP\nPUSH1 0\nMLOAD\nSTOP')
};
r = E.run({ code: state.accounts['0x00000000000000000000000000000000000000a1'].code, gas: 200000, state, address: '0x00000000000000000000000000000000000000a1' });
eq('call returns 42', r.stack[0], 42);

// 5) DELEGATECALL يكتب في تخزين المستدعي
const st2 = { accounts: {} };
st2.accounts['0x00000000000000000000000000000000000000c1'] = { balance: 0n, storage: {}, code: E.assemble('PUSH1 9\nPUSH1 1\nSSTORE\nSTOP') };
st2.accounts['0x00000000000000000000000000000000000000c2'] = { balance: 0n, storage: {}, code: new Uint8Array(0) };
const callerStorage = {};
r = E.run({
  code: E.assemble('PUSH1 0\nPUSH1 0\nPUSH1 0\nPUSH1 0\nPUSH20 0x00000000000000000000000000000000000000c1\nGAS\nDELEGATECALL\nSTOP'),
  gas: 200000, state: st2, address: '0x00000000000000000000000000000000000000c2', storage: callerStorage
});
eq('delegatecall writes caller storage', callerStorage['0'.repeat(63) + '1'], '9');

// 6) عنوان عقد جديد (متجه معروف)
eq('create address', E.createAddress('0x6ac7ea33f8831ea9dcc53393aaa88b25a785dbf0', 0), '0xcd234a471b72ba2f1ccf0a70fcaba648a5eecd8d');

// 7) غاز المعاملة الأساسي
eq('intrinsic empty', E.intrinsicGas(new Uint8Array(0), false), 21000);
eq('intrinsic 2 nonzero', E.intrinsicGas(new Uint8Array([1, 2]), false), 21000 + 32);
eq('intrinsic 1 zero 1 nonzero', E.intrinsicGas(new Uint8Array([0, 7]), false), 21000 + 4 + 16);

// 8) REVERT يرجّع الغاز المتبقي
r = E.run({ code: E.assemble('PUSH1 0\nPUSH1 0\nREVERT'), gas: 100000 });
eq('revert not ok', r.ok, false);
eq('revert keeps gas', r.gasUsed < 100, true);

// 9) إعادة الدخول: البنك يرسل قبل أن يصفّر الرصيد
const bankAddr = '0x00000000000000000000000000000000000000ba';
const atkAddr = '0x00000000000000000000000000000000000000aa';
const bankCode = E.assemble([
  'PUSH1 0', 'PUSH1 0',            // retLen, retOff
  'PUSH1 0', 'PUSH1 0',            // argsLen, argsOff
  'PUSH1 0', 'SLOAD',              // value = balance
  'PUSH20 ' + atkAddr,             // to
  'GAS', 'CALL', 'POP',
  'PUSH1 0', 'PUSH1 0', 'SSTORE',  // balance = 0  (بعد الإرسال: الثغرة)
  'STOP'
].join('\n'));
const atkCode = E.assemble([
  'PUSH1 0', 'SLOAD', 'PUSH1 1', 'ADD', 'DUP1', 'PUSH1 0', 'SSTORE',
  'PUSH1 3', 'SWAP1', 'LT', 'ISZERO', 'PUSH2 @skip', 'JUMPI',
  'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0',
  'PUSH20 ' + bankAddr, 'GAS', 'CALL', 'POP',
  'JUMPDEST', 'STOP'
].join('\n'));
const st3 = { accounts: {} };
st3.accounts[bankAddr] = { balance: 3000n, storage: { ['0'.repeat(64)]: '1000' }, code: bankCode };
st3.accounts[atkAddr] = { balance: 0n, storage: {}, code: atkCode };
r = E.run({ code: bankCode, gas: 2000000, state: st3, address: bankAddr, caller: atkAddr, storage: st3.accounts[bankAddr].storage });
eq('reentrancy ran', r.ok, true);
eq('reentry count', st3.accounts[atkAddr].storage['0'.repeat(64)], 3);
eq('attacker got 2000 (more than its 1000 balance)', st3.accounts[atkAddr].balance, 2000);
eq('bank left with 1000', st3.accounts[bankAddr].balance, 1000);
console.log('     bank storage after:', JSON.stringify(st3.accounts[bankAddr].storage));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
