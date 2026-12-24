/* eslint-disable */
export default {
  displayName: 'api-e2e',
  preset: '../../jest.preset.js',
  testEnvironment: 'node',
  // rootDir defaults to this config file's directory (apps/api)
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  // Only the e2e suite; unit specs live in src/ and use jest.config.ts
  testMatch: ['<rootDir>/e2e/**/*.e2e-spec.ts'],
  testTimeout: 30000,
};
