# Code guide (English)

## The idea

The project ships as one HTML file built from a split source: a template, styles, two libraries, 100 station files, and a build script. No external libraries and no network requests: everything runs in the browser.

## Files

| File | Role |
|---|---|
| `template.html` | The shell with five placeholders: `/*STYLES*/`, `/*CRYPTO*/`, `/*EVM*/`, `/*CORE*/`, `/*STATIONS*/` |
| `styles.css` | The dark palette with a copper/green accent, and the stage/control styles |
| `core.js` | Hash routing, Arabic/English switching, controls (slider, toggle, segmented, button, text), metric cards, canvas stage |
| `crypto.js` | SHA-256/512, HMAC, Keccak-256, RIPEMD-160, secp256k1 with ECDSA/RFC 6979, Base58Check, Bech32, BIP39, BIP32, RLP, EIP-55 |
| `evm.js` | A BigInt EVM interpreter: gas schedule, memory, storage with net metering, CALL/DELEGATECALL/STATICCALL, the 63/64 rule, LOG, REVERT, and an assembler with labels |
| `station-NNN-*.js` | One station per file |
| `build.mjs` | Reads everything and writes `Blockchain-Crypto-Lab.html` |
| `test/*.mjs` | Test vectors for both libraries |

## Adding a station

1. Create `station-101-name.js`.
2. Call `LAB.define({...})` with `id`, `num`, `category` (`foundations`, `consensus`, `tx`, `evm`, `scaling`, `economics`), `icon` (small SVG), `title`, `subtitle`, `card`, `fact`, `tryThis`, `task`, `source`, and `init`.
3. Inside `init(api)`:
   - `var st = api.stage({ ratio: 0.44 })` for the canvas.
   - `api.metric({label})` for a number card, `api.goal(label)` for the goal box.
   - `api.ui.slider/toggle/segmented/button/text` with `label: {ar, en}`.
   - `api.t('عربي', 'English')` for any string.
   - `api.setTakeaway(...)` for the closing line.
   - **Always** register `st.onDraw(function () { draw(); })`, otherwise the canvas is wiped on resize.
4. Run `node build.mjs` and open the station in the browser.

## Drawing

- `st.ctx`, `st.w`, `st.h` draw directly on the canvas.
- `window.LAB.plot(ctx, {x,y,w,h,xmin,xmax,ymin,ymax})` returns `X(v)` and `Y(v)` with axes and a grid.
- `window.LAB.curve(ctx, P, f, color, width)` draws a function.
- For Latin text or code inside the Arabic interface: `ctx.save(); ctx.direction = 'ltr'; ... ctx.restore();` or the string reverses.

## Libraries

- `window.BCL` for crypto and the EVM (for example `BCL.sha256hex(BCL.utf8('x'))`, `BCL.secp.sign(priv, hash32)`, `BCL.EVM.run({code, gas, storage})`).
- `window.LAB` for UI and drawing (not `BCL`). Mixing them breaks the station.

## Tests

```
node test/crypto.test.mjs   # 29 vectors: NIST SHA, Keccak, RIPEMD, BIP39/32, RLP, addresses
node test/evm.test.mjs      # 19 checks: gas, memory, SSTORE, CALL/DELEGATECALL, reentrancy
```

## Writing rules

- Egyptian Arabic for the Arabic copy and English for the English copy, with the same meaning in both.
- Every displayed number is computed by the code. Market prices and rates come from the user through sliders and are labelled as inputs.
- Anything simplified is stated on screen and in `SOURCES.md`.
- No em dashes in the copy.
