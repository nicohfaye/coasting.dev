import type { Config } from 'jest';
import nextJest from 'next/jest';

const createJestConfig = nextJest({
  dir: './',
});

const customJestConfig: Config = {
  clearMocks: true,
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageProvider: 'v8',

  // Use ts-jest for TypeScript files
  preset: 'ts-jest/presets/js-with-ts',

  // Specify test environment
  testEnvironment: 'jsdom',

  // Transform settings
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },

  // Transform node_modules except specified packages
  transformIgnorePatterns: ['/node_modules/(?!(\\@lucia-auth)/)'],

  // Specify the tsconfig for ts-jest
  globals: {
    'ts-jest': {
      tsconfig: '<rootDir>/tsconfig.jest.json', // Removed 'coasting-app/'
    },
  },

  // Module name mapper for CSS modules and assets
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1', // Removed 'coasting-app/'
    '^.+\\.module\\.(css|sass|scss)$': 'identity-obj-proxy',
  },

  // Setup files after environment is set up
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'], // Removed 'coasting-app/'
};

export default createJestConfig(customJestConfig);
