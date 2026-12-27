// اختبارات المكتبة التشفيرية مقابل متجهات اختبار منشورة (BIP-32/39/173, RFC, NIST)
import fs from 'node:fs';
import vm from 'node:vm';

const words = fs.readFileSync(new URL('../bip39-english.txt', import.meta.url), 'utf8');
const sandbox = { window: {}, console };
sandbox.window.BCL_WORDS = words;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(new URL('../crypto.js', import.meta.url), 'utf8'), sandbox);
const B = sandbox.window.BCL;

let pass = 0, fail = 0;
function eq(name, got, want) {
  if (String(got) === String(want)) { pass++; console.log('ok   ' + name); }
  else { fail++; console.log('FAIL ' + name + '\n     got  ' + got + '\n     want ' + want); }
}

// --- SHA-256 (NIST) ---
eq('sha256("")', B.sha256hex(''), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
eq('sha256("abc")', B.sha256hex('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
eq('sha256(448-bit)', B.sha256hex('abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq'),
  '248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1');
eq('sha256(1M "a")', B.sha256hex('a'.repeat(1000000)),
  'cdc76e5c9914fb9281a1c7e284d73e67f1809a48a497200e046d39ccc7112cd0');

// --- SHA-512 (FIPS) ---
eq('sha512("abc")', B.bytesToHex(B.sha512('abc')),
  'ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f');

// --- Keccak-256 (Ethereum) ---
eq('keccak256("")', B.keccak256hex(''), 'c5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470');
eq('keccak256("abc")', B.keccak256hex('abc'), '4e03657aea45a94fc7d47ba826c8d667c0d1e6e33a64a036ec44f58fa12d6c45');
eq('keccak256(64B)', B.keccak256hex('a'.repeat(136)), B.bytesToHex(B.keccak256('a'.repeat(136))));

// --- RIPEMD-160 ---
eq('ripemd160("abc")', B.bytesToHex(B.ripemd160('abc')), '8eb208f7e05d987a9b044a8e98c6b087f15a0bfc');
eq('ripemd160("")', B.bytesToHex(B.ripemd160('')), '9c1185a5c5e9fc54612808977ee8f548b2258d31');

// --- secp256k1 ---
eq('pub(1) compressed', B.bytesToHex(B.secp.pubCompressed('01')),
  '0279be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798');
eq('pub(1) uncompressed', B.bytesToHex(B.secp.pubUncompressed('01')),
  '0479be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8');

// --- ECDSA sign/verify ---
const priv = '0c28fca386c7a227600b2fe50b7cae11ec86d3bf1fbe471be89827e19d72aa1d';
const h = B.sha256('hello world');
const sig = B.secp.sign(priv, h);
eq('ecdsa verify', B.secp.verify(B.secp.pubCompressed(priv), h, sig), true);
eq('ecdsa reject wrong hash', B.secp.verify(B.secp.pubCompressed(priv), B.sha256('hello worle'), sig), false);

// --- addresses ---
eq('eth address(1)', B.ethAddress('01'), '0x7E5F4552091A69125d5DfCb7b8C2659029395Bdf');
eq('btc legacy(1)', B.btcAddress('01', false), '1EHNa6Q4Jz2uvNExL497mE43ikXhwF6kZm');
eq('btc p2wpkh(1)', B.btcAddressP2WPKH('01'), 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4');

// --- base58 ---
eq('base58 roundtrip', B.bytesToHex(B.base58Decode(B.base58Encode(B.hexToBytes('00deadbeef')))), '00deadbeef');

// --- BIP-39 ---
const ent = B.hexToBytes('00000000000000000000000000000000');
const mn = B.BIP39.entropyToMnemonic(ent);
eq('bip39 zeros', mn.join(' '), 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about');
eq('bip39 checksum', B.BIP39.mnemonicToEntropy(mn).checksumOk, true);
const seed = B.BIP39.mnemonicToSeed(mn, 'TREZOR');
eq('bip39 seed(TREZOR)', B.bytesToHex(seed),
  'c55257c360c07c72029aebc1b53c05ed0362ada38ead3e3e9efa3708e53495531f09a6987599d18264c1e1c92f2cf141630c7a3c4ab7c81b2f001698e7463b04');
// متجه اختبار BIP-39 رقم 3 (all "zoo")
const mn3 = B.BIP39.entropyToMnemonic(B.hexToBytes('7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f'));
eq('bip39 7f7f..', mn3[0], 'legal');
eq('bip39 7f7f.. last', mn3[11], 'yellow');

// --- BIP-32 test vector 1 ---
const seed32 = B.hexToBytes('000102030405060708090a0b0c0d0e0f');
const master = B.bip32.master(seed32);
eq('bip32 master xprv', B.bip32.xprv(master),
  'xprv9s21ZrQH143K3QTDL4LXw2F7HEK3wJUD2nW2nRk4stbPy6cq3jPPqjiChkVvvNKmPGJxWUtg6LnF5kejMRNNU3TGtRBeJgk33yuGBxrMPHi');
const node = B.bip32.path(seed32, "m/0'/1/2'/2/1000000000");
eq('bip32 deep xprv', B.bip32.xprv(node),
  'xprvA41z7zogVVwxVSgdKUHDy1SKmdb533PjDz7J6N6mV6uS3ze1ai8FHa8kmHScGpWmj4WggLyQjgPie1rFSruoUihUZREPSL39UNdE3BBDu76');

// --- RLP ---
eq('rlp("dog")', B.bytesToHex(B.rlp(B.utf8('dog'))), '83646f67');
eq('rlp(list ["cat","dog"])', B.bytesToHex(B.rlp([B.utf8('cat'), B.utf8('dog')])), 'c88363617483646f67');
eq('rlp(0x0f)', B.bytesToHex(B.rlp(B.hexToBytes('0f'))), '0f');
eq('rlp(empty)', B.bytesToHex(B.rlp(new Uint8Array(0))), '80');

// --- performance ---
const t0 = Date.now();
for (let i = 0; i < 200; i++) B.sha256('block ' + i);
const t1 = Date.now();
const t2 = Date.now();
B.secp.sign(priv, B.sha256('perf'));
const t3 = Date.now();
console.log(`perf: sha256 x200 = ${t1 - t0} ms | ecdsa sign = ${t3 - t2} ms`);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
