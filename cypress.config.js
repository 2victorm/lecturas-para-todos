const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // La app debe estar corriendo con "npm start" (el backend mock MSW solo se activa en desarrollo).
    baseUrl: 'http://localhost:3000',
    supportFile: false,
    video: false,
  },
});
