import isEmpty from 'lodash/isEmpty';
import get from 'lodash/get';
const _irisNodeCommon = require('iris-node-common');

function getSessionIPA (request){
  if(!isEmpty(request) && request.sessionIPA){
    console.log(`'sessionIPA:${request.sessionIPA}`)
    return { 'sessionIPA': request.sessionIPA }
  }
  console.log(`'sessionIPA:${request.sessionIPA}->return mock session IPA`)
  return { 'sessionIPA':{} }
}


export function getJWT (req){
  const sessionIPA = getSessionIPA(req)
  // Check whether the JWT is already available in the request or not
  const userJWT = get(req, 'contextDetail.session.data.authToken') || get(req, _irisNodeCommon.TokenKey.KEY_AUTH_TOKEN) || undefined;
  let jwtPromise = null;
  if (userJWT) {
    jwtPromise = new Promise((resolve) => {
      resolve({ token: userJWT });
    });
  } else {
    // If JWT NA in request, initialize NephosService and call _getJWT function
    const session = _irisNodeCommon.CustomNodeCommonUtilities.JWTUtilities.getSessionCookieValueByCheck(req);
    const nephosService = new _irisNodeCommon.NephosService('ele-app-lpd', req, session).context(req);
    jwtPromise = nephosService._getJWT();
  }
  // Handle the promise
  return jwtPromise.then((res) => {
    if (res && res.token) {
      return { 'JWT': Object.assign(_irisNodeCommon.IrisContextToken().jwt.decode(res.token), sessionIPA) };
    } else {
      return { 'JWT': {} };
    }
  }).catch((err) => {
    console.error('Error in resolving JWT', err);
    return { 'JWT': {} };
  });
}