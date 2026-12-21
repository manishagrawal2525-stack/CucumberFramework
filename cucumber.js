
module.exports = {
  default: {
    paths: ['features/**/*.feature' ],
    requireModule: ['ts-node/register'],
    require: ['step-definitions/**/*.ts'],
    import: [],

    requireModule: [
      'ts-node/register'
    ],

    require: [
      'features/support/**/*.ts',
      'step-definitions/**/*.ts'
    ],

    format: [
      'progress',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json'
    ],

    formatOptions: {
      snippetInterface: 'async-await'
    },

    publishQuiet: true
  }
};
