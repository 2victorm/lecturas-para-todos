// react-router 7 usa TextEncoder/TextDecoder, que jsdom no incluye.
const { TextEncoder, TextDecoder } = require('node:util');

Object.assign(globalThis, { TextEncoder, TextDecoder });

// jsdom tampoco trae fetch; Apollo lo exige al importarse.
// Cada prueba lo reemplaza con su propio mock (ver src/test-utils.jsx).
if (typeof globalThis.fetch === 'undefined') {
  globalThis.fetch = () => Promise.reject(new Error('fetch no simulado en esta prueba'));
}
