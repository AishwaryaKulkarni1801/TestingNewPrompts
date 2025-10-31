const { pathsToModuleNameMapper } = require('ts-jest');

module.exports = {
  // Use jest-preset-angular for Angular-specific configurations
  preset: 'jest-preset-angular',
  
  // Setup files to run before tests
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  
  // Test environment
  testEnvironment: 'jsdom',
  
  // File extensions to consider
  moduleFileExtensions: ['ts', 'html', 'js', 'json', 'mjs'],
  
  // Transform files with ts-jest
  transform: {
    '^.+\\.(ts|js|mjs|html|svg)$': [
      'jest-preset-angular',
      {
        tsconfig: 'tsconfig.spec.json',
        stringifyContentPathRegex: '\\.(html|svg)$',
        useESM: true,
      },
    ],
  },
  
  // Module name mapping for Angular imports and path mapping
  moduleNameMapper: {
    // Handle Angular Material imports
    '@angular/material/(.*)': '<rootDir>/node_modules/@angular/material/$1',
    // Handle other common Angular imports
    '^src/(.*)$': '<rootDir>/src/$1',
    '^app/(.*)$': '<rootDir>/src/app/$1',
    '^@app/(.*)$': '<rootDir>/src/app/$1',
    '^@env/(.*)$': '<rootDir>/src/environments/$1',
  },
  
  // Files to ignore during transformation
  transformIgnorePatterns: [
    'node_modules/(?!.*\\.mjs$|@angular|@ngrx|ngx-)',
  ],
  
  // Test file patterns
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.+(ts|js)',
    '<rootDir>/src/**/*.(spec|test).+(ts|js)',
  ],
  
  // Files to ignore
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/dist/',
    '<rootDir>/out-tsc/',
  ],
  
  // Coverage configuration
  collectCoverage: false,
  coverageDirectory: 'coverage',
  coverageReporters: ['html', 'text-summary', 'lcov'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/main.ts',
    '!src/polyfills.ts',
    '!src/**/*.d.ts',
    '!src/**/index.ts',
    '!src/**/*.module.ts',
    '!src/**/*.interface.ts',
    '!src/**/*.enum.ts',
    '!src/**/*.config.ts',
    '!src/**/*.mock.ts',
    '!src/test-setup.ts',
    '!src/environments/**',
  ],
  
  // Coverage thresholds (optional - uncomment and adjust as needed)
  // coverageThreshold: {
  //   global: {
  //     branches: 80,
  //     functions: 80,
  //     lines: 80,
  //     statements: 80,
  //   },
  // },
  
  // Timeout for tests (in milliseconds)
  testTimeout: 10000,
  
  // Clear mocks between tests
  clearMocks: true,
  
  // Restore mocks after each test
  restoreMocks: true,
  
  // Verbose output
  verbose: false,
  
  // Handle ES modules
  extensionsToTreatAsEsm: ['.ts'],
};