module.exports = {
  default: {
    require: [
      "features/step_definitions/*.js",
      "features/support/*.js"
    ],
    format: [
      "json:reports/report.json"
    ],
    publishQuiet: true
  }
};
