import { defineConfig } from 'jest'

export default defineConfig({
  preset: '@react-native/jest-preset',
  coverageThreshold: {
    global: {
      branches: 100,
      functions: 100,
      lines: 100,
      statements: 100
    }
  },
  transform: {
    '^.+\\.(?:ts|tsx)$': '@swc/jest'
  },
  moduleNameMapper: {
    '\\.svg$': '<rootDir>/tests/__mocks__/svg.tsx',
    '^((?:\\.{1,2}/.*)\\.js|#/.+)$': '$1',
    '^#/': '<rootDir>/src/'
  }
})
