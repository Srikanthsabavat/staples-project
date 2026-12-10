// IMPORTANT: This file is not to be exposed to the client.
// To expose pieces of configuration to the client:
// Define those fields in this config folder. Then add them to `next.config.js` under 'publicRuntimeConfig'.

/**
 * The method to determine the subdomain part for the Azure QA environments based on rules.
 * Below are the resolution rules for existing environments
 * QE1   --> QE14 (functional)
 * QE101 --> QE102 (regression)
 * QE    --> qaz (long-term)
 * @returns {string}
 */
function getStaplesAzureSubDomainPart() {
  switch (process.env.ENV_REGION) {
    case 'qe': return 'qaz';
    case 'qe1': return 'qe14';
    case 'qe101': return 'qe102';
    default: return process.env.ENV_REGION || 'qe';
  }
}

const staplesAzureSubDomain = getStaplesAzureSubDomainPart();

module.exports = {
  defaultDomain: 'staplesadvantage.com',
  fullHostName: `https://${staplesAzureSubDomain}.staplesadvantage.com`
};
