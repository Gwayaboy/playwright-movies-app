module.exports = {
  default: {
    require: ['features/step_definitions/**/*.js'],
    format: ['progress', 'json:cucumber-report.json'],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    retry: process.env.CI ? 2 : 0,
    parallel: process.env.CI ? 2 : 1
  },
  debug: {
    require: ['features/step_definitions/**/*.js'],
    format: ['progress'],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    retry: 0,
    parallel: 1
  }
};