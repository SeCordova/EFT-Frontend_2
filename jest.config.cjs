module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  testMatch: ['**/__tests__/**/*.test.{js,jsx}'],
  transform: { '^.+\\.[jt]sx?$': 'babel-jest' },
  moduleNameMapper: { '\\.(css|scss)$': '<rootDir>/src/testUtils/styleMock.js' },
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/**',
    '!src/data/**',
    '!src/setupTests.js',
    '!src/**/__tests__/**',
    '!src/testUtils/**'
  ],
  coverageReporters: ['text', 'html', 'lcov'],
  coverageThreshold: { global: { statements: 71, branches: 70, functions: 71, lines: 71 } }
};
