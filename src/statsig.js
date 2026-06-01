// Statsig logging integration
const Statsig = require('statsig-node');

const initStatsig = (apiKey) => {
  Statsig.initialize(apiKey, {
    environment: 'production',
    loggingInterval: 60000,
  });
};

const logEvent = (eventName, userId, metadata) => {
  Statsig.logEvent({
    eventName,
    userId,
    metadata,
    time: Date.now(),
  });
};

module.exports = { initStatsig, logEvent };