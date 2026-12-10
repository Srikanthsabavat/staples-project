import getConfig from 'next/config';
import get from 'lodash/get';

const { botUserAgents } = getConfig().serverRuntimeConfig;

const detectBot = (request) => {

  if (!request || typeof window !== 'undefined') {
    // no request or client side - not a bot
    return false;
  }

  const userAgent = get(request, 'headers["user-agent"]', '');
  const akamaiIsBot = get(request, 'headers["isBot"]', false) || get(request, 'headers["isbot"]', false);

  const skipAllJs = !!get(request, 'query.skipAllJsFiles', false);

  // If we're hit by bot traffic, remove all JS
  return akamaiIsBot || skipAllJs || botUserAgents.some((botName) => userAgent && userAgent.includes(botName));
};

export default detectBot;