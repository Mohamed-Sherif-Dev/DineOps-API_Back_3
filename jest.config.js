/** @type {import('ts-jest').JestConfigWithTsJest} */

module.exports = {
  preset: 'ts-jest',

  testEnvironment: 'node',

  roots: ['<rootDir>/tests'],

  moduleFileExtensions: ['ts', 'js'],

  testTimeout: 30000,

  clearMocks: true,
};