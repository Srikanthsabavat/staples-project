'use strict'

const path = require('path')
const Jasmine = require('jasmine')
const SpecReporter = require('jasmine-spec-reporter').SpecReporter
const noop = () => {}
const runner = new Jasmine()

jasmine.getEnv().clearReporters();               // remove default reporter logs
jasmine.getEnv().addReporter(new SpecReporter({  // add jasmine-spec-reporter
  spec: {
    displayPending: true
  }
}))
runner.loadConfigFile(path.resolve(__dirname, 'jasmine.json'))
  runner.configureDefaultReporter({
    print: noop
  })
runner.execute()

// var Jasmine = require('jasmine');
// var jasmine = new Jasmine();
//
// jasmine.loadConfigFile('jasmine.json');
// jasmine.configureDefaultReporter({
//   showColors: false
// });
// jasmine.execute();
