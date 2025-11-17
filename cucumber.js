module.exports = {
  default: {
    require: ['features/step_definitions/**/*.js'],
    format: ['progress'],
    formatOptions: {
      snippetInterface: 'async-await'
    }
  }
};