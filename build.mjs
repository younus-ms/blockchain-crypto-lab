// سكربت البناء: يدمج القالب + الأنماط + المكتبة التشفيرية + آلة EVM + المحرّك + كل المحطات
// في ملف HTML واحد مستقل تمامًا. لا مكتبات، لا شبكة:
//   node build.mjs  →  Blockchain-Crypto-Lab.html
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

// المحطات: كل ملف بالشكل station-NNN-*.js محطة واحدة، والترتيب أبجدي (001..100).
const stationFiles = fs.readdirSync(root).filter(f => /^station-\d+.*\.js$/.test(f)).sort();
const stations = stationFiles.map(f => `/* ---- ${f} ---- */\n` + read(f)).join('\n\n');

// قائمة كلمات BIP-39 تُحوّل إلى نص واحد يُحقن قبل المكتبة (window.BCL_WORDS).
const words = read('bip39-english.txt').trim().split('\n').map(w => w.trim()).join('\n');
const cryptoJs = `window.BCL_WORDS = ${JSON.stringify(words)};\n` + read('crypto.js');

let html = read('template.html');
html = html.replace('/*{{STYLES}}*/', () => read('styles.css'))
           .replace('/*{{CRYPTO}}*/', () => cryptoJs)
           .replace('/*{{EVM}}*/', () => read('evm.js'))
           .replace('/*{{CORE}}*/', () => read('core.js'))
           .replace('/*{{STATIONS}}*/', () => stations);

fs.writeFileSync(path.join(root, 'Blockchain-Crypto-Lab.html'), html);
console.log('stations:', stationFiles.length, '| built:', (Buffer.byteLength(html) / 1024).toFixed(1) + ' KB');
