// IMPORTANT: This file is not to be exposed to the client.
// To expose pieces of configuration to the client:
// Define those fields in this config folder. Then add them to `next.config.js` under 'publicRuntimeConfig'.

const staplesAzureSubDomain = process.env.ENV_REGION === 'qe' ? 'qaz' : process.env.ENV_REGION;

module.exports = {
  defaultDomain: 'staples.com',
  fullHostName: `https://${staplesAzureSubDomain}.staples.com`
};