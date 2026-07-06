require('dotenv').config();

exports.config = {
  tests: './tests.js',
  output: './output',
  helpers: {
    FileSystem: {}
  },
  plugins: {
    testomatio: {
      enabled: true,
      require: '@testomatio/reporter/lib/adapter/codecept',
      apiKey: process.env.TESTOMATIO,
    },
    screenshotOnFail: {
      enabled: false
    }
  },
  bootstrap: null,
  mocha: {},
  name: 'CJS tests'
}
