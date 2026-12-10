import get from 'lodash/get';
import isEmpty from 'lodash/isEmpty';
import includes from 'lodash/includes';
import * as uuid from 'uuid';
import * as https from 'https';
import * as http from 'http';
import { CustomNodeCommonUtilities } from 'iris-node-common';

const getPermission = (userData, permissionKey, permission) => {
  if(userData) {
    const userPermissions = get(userData, 'sessionIPA.permissionDetail', {});
    if(!isEmpty(userPermissions) && !isEmpty(userPermissions[permissionKey])) {
      return includes(userPermissions[permissionKey], permission);
    }
  }
  return false;
};
function stringFormat () {
  // First argument contains the format string (e.g. "Hi! This is {1}. It is {2} in {3} now. {3} is where {1} lives.")
  let theString = arguments[0];
  let accumLoop = 0;
  let regEx = null;
  // start with the second argument (i = 1)
  for (let i = 1; i < arguments.length; i++) {
    accumLoop += 1;
    // 'gm' = RegEx options for Global search (more than one instance) and for multi-line search
    if (Object.prototype.toString.call( arguments[i] ) === '[object Array]' ) {
      let innerArrayLoopNumber = 0;
      for (let innerArrayLoop = 0; innerArrayLoop < arguments[i].length; innerArrayLoop++) {
        regEx = new RegExp(`\\{${accumLoop + innerArrayLoop}\\}`, 'gm');
        theString = theString.replace(regEx, encodeURIComponent(arguments[i][innerArrayLoop])); // TODO actual data should come from the caller with SEO specific data. Need to handle when it doesn't.
        innerArrayLoopNumber = innerArrayLoop;
      }
      accumLoop += innerArrayLoopNumber;
    } else {
      regEx = new RegExp(`\\{${accumLoop}\\}`, 'gm');
      theString = theString.replace(regEx, encodeURIComponent(arguments[i]));
    }
  }
  return theString;
}

function generateTraceID () {
  const traceID = uuid.v4().replace(/-/gi, '');
  return traceID.substring(0, 16);
}

function appendTraceID (body, response, resolveWithFullResponse, traceID, canaryHeader) {
  response.headers['x-b3-traceid'] = traceID;
  if(canaryHeader) {
    response.headers['x-stpl-canary'] = canaryHeader;
  }
  return response;
}

function returnAgent (proto) {
  const agentOptions = {
    keepAlive: true,
    keepAliveMsecs: 1000,
    maxSockets: 1024,
    maxFreeSockets: 1024
  };
  const protocol = proto || 'http';
  return protocol === 'https' ? new https.Agent(agentOptions) : new http.Agent(agentOptions);
}

function appendAzureServiceHost (host) {
  try{
    return CustomNodeCommonUtilities.MiddlewareUtilities.getServiceHostByEnvPolicyCheck(host);
  }catch(e) {
    console.error('Error in returning Azure host', e);
    return host;
  }
}

export default {
  stringFormat,
  getPermission,
  generateTraceID,
  appendTraceID,
  returnAgent,
  appendAzureServiceHost
};