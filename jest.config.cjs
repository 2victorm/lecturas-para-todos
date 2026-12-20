module.exports = {
  testEnvironment: 'jsdom',
  setupFiles: ['<rootDir>/jest.polyfills.cjs'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  // Igual que en Create React App: los mocks se reinician entre pruebas.
  resetMocks: true,
  moduleNameMapper: { '\\.(css)$': 'identity-obj-proxy' },
  testPathIgnorePatterns: ['/node_modules/', '/cypress/'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/setupTests.js',
    '!src/test-utils.jsx',
    '!src/mocks/browser.js',
    '!src/mocks/handlers.js',
    '!src/**/*.test.{js,jsx}',
  ],
  coverageThreshold: { global: { statements: 70, branches: 70, functions: 70, lines: 70 } },
};
