import { mkdir, copyFile, readdir, unlink } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const assets=[
  ['node_modules/tesseract.js/dist/worker.min.js','public/ocr/worker.min.js'],
  ...['tesseract-core-lstm.wasm.js','tesseract-core-lstm.wasm','tesseract-core-simd-lstm.wasm.js','tesseract-core-simd-lstm.wasm','tesseract-core-relaxedsimd-lstm.wasm.js','tesseract-core-relaxedsimd-lstm.wasm'].map(name=>[`node_modules/tesseract.js-core/${name}`,`public/ocr/${name}`]),
  ['node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz','public/ocr/eng.traineddata.gz'],
  ['node_modules/@tesseract.js-data/hin/4.0.0_best_int/hin.traineddata.gz','public/ocr/hin.traineddata.gz'],
  ['node_modules/@tesseract.js-data/mar/4.0.0_best_int/mar.traineddata.gz','public/ocr/mar.traineddata.gz'],
];
await mkdir(resolve(root,'public/ocr'),{recursive:true});
for(const name of await readdir(resolve(root,'public/ocr')))await unlink(resolve(root,'public/ocr',name));
for(const [source,destination]of assets)await copyFile(resolve(root,source),resolve(root,destination));
console.log('Prepared local English OCR worker, WASM, and language data.');
