// ==========================================================================
// مختبر البلوك تشين — المكتبة التشفيرية الحقيقية (crypto.js)
// كل الدوال هنا تطبيقات حقيقية بالمعايير المنشورة، مكتوبة من الصفر بلا مكتبات:
//   SHA-256 (FIPS 180-4) · SHA-512 · HMAC-SHA256/512 · Keccak-256 (Ethereum)
//   RIPEMD-160 · secp256k1 + ECDSA (RFC 6979) · Base58Check · Bech32 (BIP-173)
//   BIP-39 (قائمة الكلمات الرسمية) · BIP-32 derivation · RLP · EIP-55
// ملاحظة: الأعداد الكبيرة تُستخدم بـ BigInt لأنها الطريقة الوحيدة الدقيقة
// لتمثيل منحنى secp256k1 في JavaScript.
// ==========================================================================
window.BCL = window.BCL || {};
(function (B) {
  'use strict';

  /* ---------------- تحويلات بايت/نص/هيكس ---------------- */
  var HEXC = '0123456789abcdef';
  function bytesToHex(u8) {
    var s = '';
    for (var i = 0; i < u8.length; i++) s += HEXC[u8[i] >> 4] + HEXC[u8[i] & 15];
    return s;
  }
  function hexToBytes(h) {
    h = String(h).replace(/^0x/, '').replace(/[^0-9a-fA-F]/g, '');
    if (h.length % 2) h = '0' + h;
    var u8 = new Uint8Array(h.length / 2);
    for (var i = 0; i < u8.length; i++) u8[i] = parseInt(h.substr(i * 2, 2), 16);
    return u8;
  }
  function utf8(str) {
    if (window.TextEncoder) return new TextEncoder().encode(str);
    var out = [], i, c;
    for (i = 0; i < str.length; i++) {
      c = str.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
      else out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
    return new Uint8Array(out);
  }
  function concat() {
    var total = 0, i, j;
    for (i = 0; i < arguments.length; i++) total += arguments[i].length;
    var out = new Uint8Array(total), p = 0;
    for (i = 0; i < arguments.length; i++) {
      for (j = 0; j < arguments[i].length; j++) out[p++] = arguments[i][j];
    }
    return out;
  }
  function u32(n) { return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]; }

  /* ---------------- SHA-256 (FIPS 180-4) ---------------- */
  var K256 = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  function sha256(msg) {
    if (typeof msg === 'string') msg = utf8(msg);
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var l = msg.length, withPad = ((l + 9 + 63) >> 6) << 6;
    var m = new Uint8Array(withPad);
    m.set(msg);
    m[l] = 0x80;
    var bitLenHi = Math.floor(l * 8 / 4294967296), bitLenLo = (l * 8) >>> 0;
    m[withPad - 8] = (bitLenHi >>> 24) & 255; m[withPad - 7] = (bitLenHi >>> 16) & 255;
    m[withPad - 6] = (bitLenHi >>> 8) & 255; m[withPad - 5] = bitLenHi & 255;
    m[withPad - 4] = (bitLenLo >>> 24) & 255; m[withPad - 3] = (bitLenLo >>> 16) & 255;
    m[withPad - 2] = (bitLenLo >>> 8) & 255; m[withPad - 1] = bitLenLo & 255;
    var w = new Int32Array(64), i, j, t1, t2;
    for (i = 0; i < withPad; i += 64) {
      for (j = 0; j < 16; j++) {
        w[j] = (m[i + j * 4] << 24) | (m[i + j * 4 + 1] << 16) | (m[i + j * 4 + 2] << 8) | m[i + j * 4 + 3];
      }
      for (j = 16; j < 64; j++) {
        var s0 = (w[j - 15] >>> 7 | w[j - 15] << 25) ^ (w[j - 15] >>> 18 | w[j - 15] << 14) ^ (w[j - 15] >>> 3);
        var s1 = (w[j - 2] >>> 17 | w[j - 2] << 15) ^ (w[j - 2] >>> 19 | w[j - 2] << 13) ^ (w[j - 2] >>> 10);
        w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (j = 0; j < 64; j++) {
        var S1 = (e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7);
        var ch = (e & f) ^ (~e & g);
        t1 = (h + S1 + ch + K256[j] + w[j]) | 0;
        var S0 = (a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var out = new Uint8Array(32);
    for (i = 0; i < 8; i++) {
      out[i * 4] = (H[i] >>> 24) & 255; out[i * 4 + 1] = (H[i] >>> 16) & 255;
      out[i * 4 + 2] = (H[i] >>> 8) & 255; out[i * 4 + 3] = H[i] & 255;
    }
    return out;
  }
  function sha256d(msg) { return sha256(sha256(msg)); }

  /* ---------------- SHA-512 (لازم لـ HMAC في BIP-32/BIP-39) ---------------- */
  var K512 = [
    0x428a2f98d728ae22n, 0x7137449123ef65cdn, 0xb5c0fbcfec4d3b2fn, 0xe9b5dba58189dbbcn,
    0x3956c25bf348b538n, 0x59f111f1b605d019n, 0x923f82a4af194f9bn, 0xab1c5ed5da6d8118n,
    0xd807aa98a3030242n, 0x12835b0145706fben, 0x243185be4ee4b28cn, 0x550c7dc3d5ffb4e2n,
    0x72be5d74f27b896fn, 0x80deb1fe3b1696b1n, 0x9bdc06a725c71235n, 0xc19bf174cf692694n,
    0xe49b69c19ef14ad2n, 0xefbe4786384f25e3n, 0x0fc19dc68b8cd5b5n, 0x240ca1cc77ac9c65n,
    0x2de92c6f592b0275n, 0x4a7484aa6ea6e483n, 0x5cb0a9dcbd41fbd4n, 0x76f988da831153b5n,
    0x983e5152ee66dfabn, 0xa831c66d2db43210n, 0xb00327c898fb213fn, 0xbf597fc7beef0ee4n,
    0xc6e00bf33da88fc2n, 0xd5a79147930aa725n, 0x06ca6351e003826fn, 0x142929670a0e6e70n,
    0x27b70a8546d22ffcn, 0x2e1b21385c26c926n, 0x4d2c6dfc5ac42aedn, 0x53380d139d95b3dfn,
    0x650a73548baf63den, 0x766a0abb3c77b2a8n, 0x81c2c92e47edaee6n, 0x92722c851482353bn,
    0xa2bfe8a14cf10364n, 0xa81a664bbc423001n, 0xc24b8b70d0f89791n, 0xc76c51a30654be30n,
    0xd192e819d6ef5218n, 0xd69906245565a910n, 0xf40e35855771202an, 0x106aa07032bbd1b8n,
    0x19a4c116b8d2d0c8n, 0x1e376c085141ab53n, 0x2748774cdf8eeb99n, 0x34b0bcb5e19b48a8n,
    0x391c0cb3c5c95a63n, 0x4ed8aa4ae3418acbn, 0x5b9cca4f7763e373n, 0x682e6ff3d6b2b8a3n,
    0x748f82ee5defb2fcn, 0x78a5636f43172f60n, 0x84c87814a1f0ab72n, 0x8cc702081a6439ecn,
    0x90befffa23631e28n, 0xa4506cebde82bde9n, 0xbef9a3f7b2c67915n, 0xc67178f2e372532bn,
    0xca273eceea26619cn, 0xd186b8c721c0c207n, 0xeada7dd6cde0eb1en, 0xf57d4f7fee6ed178n,
    0x06f067aa72176fban, 0x0a637dc5a2c898a6n, 0x113f9804bef90daen, 0x1b710b35131c471bn,
    0x28db77f523047d84n, 0x32caab7b40c72493n, 0x3c9ebe0a15c9bebcn, 0x431d67c49c100d4cn,
    0x4cc5d4becb3e42b6n, 0x597f299cfc657e2an, 0x5fcb6fab3ad6faecn, 0x6c44198c4a475817n
  ];
  var M64 = (1n << 64n) - 1n;
  function rotr64(x, n) { return ((x >> n) | (x << (64n - n))) & M64; }
  function sha512(msg) {
    if (typeof msg === 'string') msg = utf8(msg);
    var H = [0x6a09e667f3bcc908n, 0xbb67ae8584caa73bn, 0x3c6ef372fe94f82bn, 0xa54ff53a5f1d36f1n,
      0x510e527fade682d1n, 0x9b05688c2b3e6c1fn, 0x1f83d9abfb41bd6bn, 0x5be0cd19137e2179n];
    var l = msg.length, withPad = ((l + 17 + 127) >> 7) << 7;
    var m = new Uint8Array(withPad);
    m.set(msg); m[l] = 0x80;
    var bitLen = BigInt(l) * 8n;
    for (var q = 0; q < 16; q++) {
      m[withPad - 1 - q] = Number((bitLen >> BigInt(8 * q)) & 255n);
    }
    var w = new Array(80), i, j;
    for (i = 0; i < withPad; i += 128) {
      for (j = 0; j < 16; j++) {
        var hi = 0n, lo = 0n;
        for (var k = 0; k < 8; k++) hi = (hi << 8n) | BigInt(m[i + j * 8 + k]);
        w[j] = hi;
      }
      for (j = 16; j < 80; j++) {
        var s0 = rotr64(w[j - 15], 1n) ^ rotr64(w[j - 15], 8n) ^ (w[j - 15] >> 7n);
        var s1 = rotr64(w[j - 2], 19n) ^ rotr64(w[j - 2], 61n) ^ (w[j - 2] >> 6n);
        w[j] = (w[j - 16] + s0 + w[j - 7] + s1) & M64;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (j = 0; j < 80; j++) {
        var S1 = rotr64(e, 14n) ^ rotr64(e, 18n) ^ rotr64(e, 41n);
        var ch = (e & f) ^ (~e & M64 & g);
        var t1 = (h + S1 + ch + K512[j] + w[j]) & M64;
        var S0 = rotr64(a, 28n) ^ rotr64(a, 34n) ^ rotr64(a, 39n);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) & M64;
        h = g; g = f; f = e; e = (d + t1) & M64; d = c; c = b; b = a; a = (t1 + t2) & M64;
      }
      H[0] = (H[0] + a) & M64; H[1] = (H[1] + b) & M64; H[2] = (H[2] + c) & M64; H[3] = (H[3] + d) & M64;
      H[4] = (H[4] + e) & M64; H[5] = (H[5] + f) & M64; H[6] = (H[6] + g) & M64; H[7] = (H[7] + h) & M64;
    }
    var out = new Uint8Array(64);
    for (i = 0; i < 8; i++) {
      for (j = 0; j < 8; j++) out[i * 8 + j] = Number((H[i] >> BigInt(8 * (7 - j))) & 255n);
    }
    return out;
  }
  function hmac(hashFn, blockSize, key, msg) {
    if (typeof key === 'string') key = utf8(key);
    if (key.length > blockSize) key = hashFn(key);
    var k = new Uint8Array(blockSize); k.set(key);
    var ipad = new Uint8Array(blockSize), opad = new Uint8Array(blockSize);
    for (var i = 0; i < blockSize; i++) { ipad[i] = k[i] ^ 0x36; opad[i] = k[i] ^ 0x5c; }
    return hashFn(concat(opad, hashFn(concat(ipad, msg))));
  }
  function hmacSha256(key, msg) { return hmac(sha256, 64, key, msg); }
  function hmacSha512(key, msg) { return hmac(sha512, 128, key, msg); }

  /* ---------------- Keccak-256 (توقيع إيثريوم الأصلي، حشو 0x01) ---------------- */
  var RC = [
    0x0000000000000001n, 0x0000000000008082n, 0x800000000000808an, 0x8000000080008000n,
    0x000000000000808bn, 0x0000000080000001n, 0x8000000080008081n, 0x8000000000008009n,
    0x000000000000008an, 0x0000000000000088n, 0x0000000080008009n, 0x000000008000000an,
    0x000000008000808bn, 0x800000000000008bn, 0x8000000000008089n, 0x8000000000008003n,
    0x8000000000008002n, 0x8000000000000080n, 0x000000000000800an, 0x800000008000000an,
    0x8000000080008081n, 0x8000000000008080n, 0x0000000080000001n, 0x8000000080008008n
  ];
  var ROT = [0, 1, 62, 28, 27, 36, 44, 6, 55, 20, 3, 10, 43, 25, 39, 41, 45, 15, 21, 8, 18, 2, 61, 56, 14];
  var M64k = (1n << 64n) - 1n;
  function rotl64(x, n) { if (n === 0) return x & M64k; return ((x << BigInt(n)) | (x >> BigInt(64 - n))) & M64k; }
  function keccakF(A) {
    // A مسطّح بطول 25، الفهرس = x + 5y (نفس ترتيب معيار Keccak)
    for (var round = 0; round < 24; round++) {
      var C = new Array(5), D = new Array(5), x, y;
      for (x = 0; x < 5; x++) C[x] = A[x] ^ A[x + 5] ^ A[x + 10] ^ A[x + 15] ^ A[x + 20];
      for (x = 0; x < 5; x++) D[x] = C[(x + 4) % 5] ^ rotl64(C[(x + 1) % 5], 1);
      for (x = 0; x < 5; x++) for (y = 0; y < 5; y++) A[x + 5 * y] = A[x + 5 * y] ^ D[x];
      var Bn = new Array(25);
      for (x = 0; x < 5; x++) for (y = 0; y < 5; y++) {
        Bn[y + 5 * ((2 * x + 3 * y) % 5)] = rotl64(A[x + 5 * y], ROT[x + 5 * y]);
      }
      for (x = 0; x < 5; x++) for (y = 0; y < 5; y++) {
        A[x + 5 * y] = Bn[x + 5 * y] ^ ((~Bn[(x + 1) % 5 + 5 * y] & M64k) & Bn[(x + 2) % 5 + 5 * y]);
      }
      A[0] = A[0] ^ RC[round];
    }
    return A;
  }
  function keccak256(msg) {
    if (typeof msg === 'string') msg = utf8(msg);
    var rate = 136; // 1088 بت
    var l = msg.length;
    var withPad = Math.floor(l / rate) * rate + rate; // دائمًا بلوك كامل للحشو
    var m = new Uint8Array(withPad);
    m.set(msg); m[l] ^= 0x01; m[m.length - 1] ^= 0x80;
    var A = new Array(25).fill(0n);
    for (var off = 0; off < m.length; off += rate) {
      for (var i = 0; i < rate / 8; i++) {
        var v = 0n;
        for (var b = 0; b < 8; b++) v |= BigInt(m[off + i * 8 + b]) << BigInt(8 * b);
        A[i] ^= v;
      }
      keccakF(A);
    }
    var out = new Uint8Array(32);
    for (var k = 0; k < 4; k++) {
      for (var bb = 0; bb < 8; bb++) out[k * 8 + bb] = Number((A[k] >> BigInt(8 * bb)) & 255n);
    }
    return out;
  }

  /* ---------------- RIPEMD-160 ---------------- */
  var RL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
    7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8,
    3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12,
    1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2,
    4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13];
  var RR = [5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12,
    6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2,
    15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13,
    8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14,
    12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11];
  var SL = [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8,
    7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12,
    11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5,
    11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12,
    9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6];
  var SR = [8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6,
    9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11,
    9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5,
    15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8,
    8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11];
  var KL = [0x00000000, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e];
  var KR = [0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0x00000000];
  function f1(x, y, z) { return x ^ y ^ z; }
  function f2(x, y, z) { return (x & y) | (~x & z); }
  function f3(x, y, z) { return (x | ~y) ^ z; }
  function f4(x, y, z) { return (x & z) | (y & ~z); }
  function f5(x, y, z) { return x ^ (y | ~z); }
  function rotl32(x, n) { return (x << n) | (x >>> (32 - n)); }
  function ripemd160(msg) {
    if (typeof msg === 'string') msg = utf8(msg);
    var l = msg.length, withPad = ((l + 9 + 63) >> 6) << 6;
    var m = new Uint8Array(withPad); m.set(msg); m[l] = 0x80;
    var bits = BigInt(l) * 8n;
    for (var q = 0; q < 8; q++) m[withPad - 8 + q] = Number((bits >> BigInt(8 * q)) & 255n);
    var h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476, h4 = 0xc3d2e1f0;
    var X = new Array(16), i, j;
    for (i = 0; i < withPad; i += 64) {
      for (j = 0; j < 16; j++) {
        X[j] = m[i + j * 4] | (m[i + j * 4 + 1] << 8) | (m[i + j * 4 + 2] << 16) | (m[i + j * 4 + 3] << 24);
      }
      var al = h0, bl = h1, cl = h2, dl = h3, el = h4;
      var ar = h0, br = h1, cr = h2, dr = h3, er = h4;
      var t;
      for (j = 0; j < 80; j++) {
        var rnd = j >> 4;
        var fl = rnd === 0 ? f1(bl, cl, dl) : rnd === 1 ? f2(bl, cl, dl) : rnd === 2 ? f3(bl, cl, dl) : rnd === 3 ? f4(bl, cl, dl) : f5(bl, cl, dl);
        t = (rotl32((al + fl + X[RL[j]] + KL[rnd]) | 0, SL[j]) + el) | 0;
        al = el; el = dl; dl = rotl32(cl, 10); cl = bl; bl = t;
        var fr = rnd === 0 ? f5(br, cr, dr) : rnd === 1 ? f4(br, cr, dr) : rnd === 2 ? f3(br, cr, dr) : rnd === 3 ? f2(br, cr, dr) : f1(br, cr, dr);
        t = (rotl32((ar + fr + X[RR[j]] + KR[rnd]) | 0, SR[j]) + er) | 0;
        ar = er; er = dr; dr = rotl32(cr, 10); cr = br; br = t;
      }
      t = (h1 + cl + dr) | 0;
      h1 = (h2 + dl + er) | 0;
      h2 = (h3 + el + ar) | 0;
      h3 = (h4 + al + br) | 0;
      h4 = (h0 + bl + cr) | 0;
      h0 = t;
    }
    var out = new Uint8Array(20);
    [h0, h1, h2, h3, h4].forEach(function (h, idx) {
      out[idx * 4] = h & 255; out[idx * 4 + 1] = (h >>> 8) & 255;
      out[idx * 4 + 2] = (h >>> 16) & 255; out[idx * 4 + 3] = (h >>> 24) & 255;
    });
    return out;
  }
  function hash160(msg) { return ripemd160(sha256(msg)); }

  /* ---------------- secp256k1 + ECDSA ---------------- */
  var P = 2n ** 256n - 2n ** 32n - 977n;
  var N = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n;
  var Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798n;
  var Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8n;
  function mod(a, m) { var r = a % m; return r >= 0n ? r : r + m; }
  function inv(a, m) {
    var lo = 1n, hi = 0n, low = mod(a, m), high = m, r;
    while (low > 1n) {
      r = high / low;
      var nlo = hi - lo * r, nlow = high - low * r;
      hi = lo; lo = nlo; high = low; low = nlow;
    }
    return mod(lo, m);
  }
  function pointAdd(p1, p2) {
    if (!p1) return p2;
    if (!p2) return p1;
    if (p1.x === p2.x) {
      if (mod(p1.y + p2.y, P) === 0n) return null;
      var l = mod(3n * p1.x * p1.x * inv(2n * p1.y, P), P);
      var x3 = mod(l * l - 2n * p1.x, P);
      return { x: x3, y: mod(l * (p1.x - x3) - p1.y, P) };
    }
    var lam = mod((p2.y - p1.y) * inv(p2.x - p1.x, P), P);
    var x3b = mod(lam * lam - p1.x - p2.x, P);
    return { x: x3b, y: mod(lam * (p1.x - x3b) - p1.y, P) };
  }
  function pointMul(k, pt) {
    var r = null, add = pt;
    k = mod(k, N);
    while (k > 0n) {
      if (k & 1n) r = pointAdd(r, add);
      add = pointAdd(add, add);
      k >>= 1n;
    }
    return r;
  }
  function bigToBytes(n, len) {
    var h = n.toString(16);
    while (h.length < len * 2) h = '0' + h;
    return hexToBytes(h);
  }
  function bytesToBig(u8) {
    var h = bytesToHex(u8);
    return h ? BigInt('0x' + h) : 0n;
  }
  function pubUncompressed(priv) {
    var d = typeof priv === 'string' ? BigInt('0x' + priv.replace(/^0x/, '')) : bytesToBig(priv);
    var pt = pointMul(d, { x: Gx, y: Gy });
    return concat(new Uint8Array([4]), bigToBytes(pt.x, 32), bigToBytes(pt.y, 32));
  }
  function pubCompressed(priv) {
    var d = typeof priv === 'string' ? BigInt('0x' + priv.replace(/^0x/, '')) : bytesToBig(priv);
    var pt = pointMul(d, { x: Gx, y: Gy });
    return concat(new Uint8Array([pt.y & 1n ? 3 : 2]), bigToBytes(pt.x, 32));
  }
  function ecdsaSign(privHex, hash32) {
    var d = BigInt('0x' + String(privHex).replace(/^0x/, ''));
    var z = bytesToBig(hash32);
    var x = bigToBytes(d, 32);
    // RFC 6979: k حتمي — نفس المفتاح والرسالة يعطيان نفس التوقيع دائمًا
    var V = new Uint8Array(32).fill(1), K = new Uint8Array(32).fill(0);
    K = hmacSha256(K, concat(V, new Uint8Array([0]), x, hash32));
    V = hmacSha256(K, V);
    K = hmacSha256(K, concat(V, new Uint8Array([1]), x, hash32));
    V = hmacSha256(K, V);
    var k, r, s, tries = 0;
    while (true) {
      V = hmacSha256(K, V);
      k = bytesToBig(V);
      if (k >= 1n && k < N) {
        var R = pointMul(k, { x: Gx, y: Gy });
        r = mod(R.x, N);
        if (r !== 0n) {
          s = mod(inv(k, N) * (z + r * d), N);
          if (s !== 0n) break;
        }
      }
      K = hmacSha256(K, concat(V, new Uint8Array([0])));
      V = hmacSha256(K, V);
      if (++tries > 1000) throw new Error('rfc6979 failed');
    }
    if (s > N / 2n) s = N - s; // low-S (BIP-62)
    return { r: bigToBytes(r, 32), s: bigToBytes(s, 32), rHex: r.toString(16).padStart(64, '0'), sHex: s.toString(16).padStart(64, '0') };
  }
  function ecdsaVerify(pubBytes, hash32, sig) {
    var pub = typeof pubBytes === 'string' ? hexToBytes(pubBytes) : pubBytes;
    var x, y;
    if (pub.length === 65 && pub[0] === 4) { x = bytesToBig(pub.slice(1, 33)); y = bytesToBig(pub.slice(33, 65)); }
    else if (pub.length === 33 && (pub[0] === 2 || pub[0] === 3)) {
      x = bytesToBig(pub.slice(1, 33));
      var a = mod(x * x * x + 7n, P);
      y = powMod(a, (P + 1n) / 4n, P);
      if ((y & 1n) !== BigInt(pub[0] & 1)) y = P - y;
    } else return false;
    var r = sig.rHex ? BigInt('0x' + sig.rHex) : bytesToBig(sig.r || hexToBytes(sig.rHex || ''));
    var s = sig.sHex ? BigInt('0x' + sig.sHex) : bytesToBig(sig.s || hexToBytes(sig.sHex || ''));
    if (r <= 0n || r >= N || s <= 0n || s >= N) return false;
    var z = bytesToBig(hash32);
    var w = inv(s, N);
    var u1 = mod(z * w, N), u2 = mod(r * w, N);
    var R = pointAdd(pointMul(u1, { x: Gx, y: Gy }), pointMul(u2, { x: x, y: y }));
    if (!R) return false;
    return mod(R.x, N) === r;
  }
  function powMod(b, e, m) {
    var r = 1n; b = mod(b, m);
    while (e > 0n) { if (e & 1n) r = mod(r * b, m); b = mod(b * b, m); e >>= 1n; }
    return r;
  }

  /* ---------------- Base58 / Base58Check ---------------- */
  var B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  function base58Encode(bytes) {
    var num = 0n, i;
    for (i = 0; i < bytes.length; i++) num = num * 256n + BigInt(bytes[i]);
    var out = '';
    while (num > 0n) { out = B58[Number(num % 58n)] + out; num /= 58n; }
    for (i = 0; i < bytes.length && bytes[i] === 0; i++) out = '1' + out;
    return out;
  }
  function base58Decode(str) {
    var num = 0n, i;
    for (i = 0; i < str.length; i++) {
      var idx = B58.indexOf(str[i]);
      if (idx < 0) throw new Error('bad base58 char');
      num = num * 58n + BigInt(idx);
    }
    var hex = num === 0n ? '' : num.toString(16);
    if (hex.length % 2) hex = '0' + hex;
    var body = hexToBytes(hex);
    var zeros = 0;
    for (i = 0; i < str.length && str[i] === '1'; i++) zeros++;
    return concat(new Uint8Array(zeros), body);
  }
  function base58Check(payload) {
    return base58Encode(concat(payload, sha256d(payload).slice(0, 4)));
  }

  /* ---------------- Bech32 (BIP-173) ---------------- */
  var CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
  function bech32Polymod(values) {
    var GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
    var chk = 1;
    values.forEach(function (v) {
      var top = chk >> 25;
      chk = ((chk & 0x1ffffff) << 5) ^ v;
      for (var i = 0; i < 5; i++) if ((top >> i) & 1) chk ^= GEN[i];
    });
    return chk;
  }
  function bech32HrpExpand(hrp) {
    var out = [];
    for (var i = 0; i < hrp.length; i++) out.push(hrp.charCodeAt(i) >> 5);
    out.push(0);
    for (var j = 0; j < hrp.length; j++) out.push(hrp.charCodeAt(j) & 31);
    return out;
  }
  function convertBits(data, from, to, pad) {
    var acc = 0, bits = 0, out = [], maxv = (1 << to) - 1;
    data.forEach(function (v) {
      acc = (acc << from) | v; bits += from;
      while (bits >= to) { bits -= to; out.push((acc >> bits) & maxv); }
    });
    if (pad && bits > 0) out.push((acc << (to - bits)) & maxv);
    return out;
  }
  function bech32Encode(hrp, witver, programBytes) {
    var data = [witver].concat(convertBits(Array.from(programBytes), 8, 5, true));
    var chk = bech32Polymod(bech32HrpExpand(hrp).concat(data, [0, 0, 0, 0, 0, 0])) ^ 1;
    var words = [];
    for (var i = 0; i < 6; i++) words.push((chk >> (5 * (5 - i))) & 31);
    return hrp + '1' + data.concat(words).map(function (w) { return CHARSET[w]; }).join('');
  }

  /* ---------------- BIP-39 ---------------- */
  var WORDLIST = (window.BCL_WORDS || '').trim().split('\n').map(function (w) { return w.trim(); });
  function entropyToMnemonic(ent) {
    var entBits = ent.length * 8;
    var csBits = entBits / 32;
    var hash = sha256(ent);
    var bits = '';
    for (var i = 0; i < ent.length; i++) bits += ent[i].toString(2).padStart(8, '0');
    bits += hash[0].toString(2).padStart(8, '0').slice(0, csBits);
    var words = [];
    for (var j = 0; j < bits.length; j += 11) words.push(WORDLIST[parseInt(bits.slice(j, j + 11), 2)]);
    return words;
  }
  function mnemonicToEntropy(words) {
    var bits = '';
    words.forEach(function (w) {
      var idx = WORDLIST.indexOf(w);
      if (idx < 0) throw new Error('word not in list: ' + w);
      bits += idx.toString(2).padStart(11, '0');
    });
    var entBits = Math.floor(bits.length * 32 / 33);
    var ent = hexToBytes(bits.slice(0, entBits).match(/.{8}/g).map(function (b) { return parseInt(b, 2).toString(16).padStart(2, '0'); }).join(''));
    var cs = bits.slice(entBits);
    var expect = sha256(ent)[0].toString(2).padStart(8, '0').slice(0, cs.length);
    return { entropy: ent, checksumOk: cs === expect };
  }
  function pbkdf2HmacSha512(password, salt, iterations, dkLen) {
    var out = new Uint8Array(0), block = 1;
    while (out.length < dkLen) {
      var msg = concat(salt, new Uint8Array([(block >>> 24) & 255, (block >>> 16) & 255, (block >>> 8) & 255, block & 255]));
      var u = hmacSha512(password, msg), t = new Uint8Array(u);
      for (var i = 1; i < iterations; i++) {
        u = hmacSha512(password, u);
        for (var j = 0; j < t.length; j++) t[j] ^= u[j];
      }
      out = concat(out, t); block++;
    }
    return out.slice(0, dkLen);
  }
  function mnemonicToSeed(words, passphrase) {
    var mn = typeof words === 'string' ? words : words.join(' ');
    return pbkdf2HmacSha512(utf8(mn.normalize('NFKD')), utf8('mnemonic' + (passphrase || '').normalize('NFKD')), 2048, 64);
  }

  /* ---------------- BIP-32 ---------------- */
  function bip32Fingerprint(node) {
    return hash160(pubCompressed(node.key)).slice(0, 4);
  }
  function bip32Master(seed) {
    var I = hmacSha512(utf8('Bitcoin seed'), seed);
    return { key: I.slice(0, 32), chain: I.slice(32, 64), depth: 0, index: 0, parentFp: new Uint8Array([0, 0, 0, 0]) };
  }
  function bip32CKD(node, index, hardened) {
    var data;
    if (hardened) data = concat(new Uint8Array([0]), node.key, u32(index | 0x80000000));
    else data = concat(pubCompressed(node.key), u32(index));
    var I = hmacSha512(node.chain, data);
    var il = bytesToBig(I.slice(0, 32));
    var childKey = bigToBytes(mod(il + bytesToBig(node.key), N), 32);
    return { key: childKey, chain: I.slice(32, 64), depth: node.depth + 1, index: index, parentFp: bip32Fingerprint(node) };
  }
  function bip32Path(seed, path) {
    var node = bip32Master(seed);
    var parts = String(path).split('/').slice(1);
    parts.forEach(function (p) {
      var hard = /[hH']$/.test(p);
      node = bip32CKD(node, parseInt(p, 10), hard);
    });
    return node;
  }
  function xprv(node, versionHex) {
    var payload = concat(
      hexToBytes(versionHex || '0488ade4'),
      new Uint8Array([node.depth]),
      node.parentFp || new Uint8Array([0, 0, 0, 0]),
      u32(node.index | 0),
      node.chain,
      concat(new Uint8Array([0]), node.key)
    );
    return base58Check(payload);
  }
  function xpub(node, versionHex) {
    var payload = concat(
      hexToBytes(versionHex || '0488b21e'),
      new Uint8Array([node.depth]),
      node.parentFp || new Uint8Array([0, 0, 0, 0]),
      u32(node.index | 0),
      node.chain,
      pubCompressed(node.key)
    );
    return base58Check(payload);
  }

  /* ---------------- العناوين ---------------- */
  function ethAddress(privHex) {
    var pub = pubUncompressed(privHex).slice(1); // بدون بادئة 0x04
    var h = bytesToHex(keccak256(pub)).slice(24); // آخر 20 بايت
    var lower = h.toLowerCase();
    var check = bytesToHex(keccak256(utf8(lower)));
    var out = '0x';
    for (var i = 0; i < 40; i++) out += parseInt(check[i], 16) >= 8 ? lower[i].toUpperCase() : lower[i];
    return out;
  }
  function btcAddress(privHex, compressed) {
    var pub = compressed ? pubCompressed(privHex) : pubUncompressed(privHex);
    return base58Check(concat(new Uint8Array([0x00]), hash160(pub)));
  }
  function btcAddressP2WPKH(privHex) {
    var prog = hash160(pubCompressed(privHex));
    return bech32Encode('bc', 0, prog);
  }

  /* ---------------- RLP ---------------- */
  function rlpEncode(item) {
    if (typeof item === 'string') item = hexToBytes(item);
    if (!Array.isArray(item)) {
      if (item.length === 1 && item[0] < 0x80) return item;
      if (item.length <= 55) return concat(new Uint8Array([0x80 + item.length]), item);
      var lenBytes = bigToBytes(BigInt(item.length), Math.ceil(item.length.toString(16).length / 2));
      return concat(new Uint8Array([0xb7 + lenBytes.length]), lenBytes, item);
    }
    // قائمة
    var body = new Uint8Array(0);
    item.forEach(function (x) { body = concat(body, rlpEncode(x)); });
    if (body.length <= 55) return concat(new Uint8Array([0xc0 + body.length]), body);
    var lb = bigToBytes(BigInt(body.length), Math.ceil(body.length.toString(16).length / 2));
    return concat(new Uint8Array([0xf7 + lb.length]), lb, body);
  }

  /* ---------------- مولّد عشوائي حتمي (للمحاكاة القابلة للإعادة) ---------------- */
  function rng(seed) {
    var s = (seed >>> 0) || 0x9e3779b9;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }

  B.bytesToHex = bytesToHex;
  B.hexToBytes = hexToBytes;
  B.utf8 = utf8;
  B.concat = concat;
  B.sha256 = sha256;
  B.sha256hex = function (x) { return bytesToHex(sha256(x)); };
  B.sha256d = sha256d;
  B.sha512 = sha512;
  B.hmacSha256 = hmacSha256;
  B.hmacSha512 = hmacSha512;
  B.keccak256 = keccak256;
  B.keccak256hex = function (x) { return bytesToHex(keccak256(x)); };
  B.ripemd160 = ripemd160;
  B.hash160 = hash160;
  B.secp = {
    P: P, N: N, Gx: Gx, Gy: Gy,
    pointAdd: pointAdd, pointMul: pointMul,
    pubUncompressed: pubUncompressed, pubCompressed: pubCompressed,
    sign: ecdsaSign, verify: ecdsaVerify, powMod: powMod, mod: mod, inv: inv,
    bigToBytes: bigToBytes, bytesToBig: bytesToBig
  };
  B.base58Encode = base58Encode;
  B.base58Decode = base58Decode;
  B.base58Check = base58Check;
  B.bech32Encode = bech32Encode;
  B.BIP39 = {
    wordlist: WORDLIST,
    entropyToMnemonic: entropyToMnemonic,
    mnemonicToEntropy: mnemonicToEntropy,
    mnemonicToSeed: mnemonicToSeed,
    pbkdf2: pbkdf2HmacSha512
  };
  B.bip32 = { master: bip32Master, ckd: bip32CKD, path: bip32Path, xprv: xprv, xpub: xpub };
  B.ethAddress = ethAddress;
  B.btcAddress = btcAddress;
  B.btcAddressP2WPKH = btcAddressP2WPKH;
  B.rlp = rlpEncode;
  B.rng = rng;
})(window.BCL);
