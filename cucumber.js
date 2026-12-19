
module.exports = {
  default: {
    paths: [
      'features/**/*.feature'
    ],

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
