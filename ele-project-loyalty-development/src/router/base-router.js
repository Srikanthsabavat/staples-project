import { IrisLog } from 'iris-node-common';
import _get from 'lodash/get';
import GetRewardsNumberFromGus from './../services/rewards/GetRewardsNumberFromGus';
import { isLoggedInRequest } from 'iris-node-common/build/app/common/utilities/identity';
const express = require('express');

/* ******************************************
 * SET CANARY HEADER
 * ****************************************** */
const setCanaryHeader = (request) => {
    request.headers['x-stpl-canary'] = _get(request.headers, 'x-stpl-canary', false);
};

/* *******************************************
 * VALIDATE USER AUTHORISATION
 * ******************************************* */
const validateAuthorization = (request, response, next, requireRewardsNumber) => {
    // THIS IS PUBLCI API CALL. DONT RESTRICT
    if (request.url === '/getFreeShippingThresholdConfiguration') {
        next();
        return;
    }

    if (!isLoggedInRequest(request) || typeof request.sub === 'undefined' || request.sub === '') {
        const error = {
            message: 'User is not authorised to access',
            code: 401,
        };

        IrisLog.info('ELE-PROJECT-LOYALTY-ROUTER-USER-AUTHORISATION', `baseRouter:validateUserAuthorisation() - User is not authorised to access ${request.url}`, {
            headers: IrisLog.pickHeaders(request),
        });

        return response
            .status(error.code)
            .json(error);

    } else {
        validateAuthToken(request, response, next, requireRewardsNumber);
    }
};

/* *******************************************
 * VALIDATE AUTHENTICATION TOKEN
 * ******************************************* */
const validateAuthToken = (request, response, next, requireRewardsNumber) => {
    if (typeof request.authToken === 'undefined' || request.authToken === '') {
        const error = {
            message: 'Auth Token is invalid',
            code: 401,
            refreshPage401: true
        };

        IrisLog.info('ELE-PROJECT-LOYALTY-ROUTER-AUTH-TOKEN', `validateAuthToken() - Auth Token is invalid ${request.url}`, {
            headers: IrisLog.pickHeaders(request)
        });

        return response
            .status(error.code)
            .json(error);
    } else {
        // THIS IS PUBLCI API CALL. BUT USER SHOULD HAVE SMSESSION
        if (!requireRewardsNumber) {
            next();
        } else {
            validateRewardsNumber(request, response, next);
        }
    }
};


/* *******************************************
 * VALIDATE USER HAS REWARDS NUMBER
 * ******************************************* */
const validateRewardsNumber = (request, response, next) => {
    const getRewardsNumberFromGus = new GetRewardsNumberFromGus(request),
        errorObj = {
            message: 'Rewards Number not found',
            code: 500,
        };

    return getRewardsNumberFromGus
        .rewardsNumber(request, response)
        .then((rewardsNumber) => {
            if (rewardsNumber === null) {
                return response
                    .status(errorObj.code)
                    .json(errorObj);
            } else {
                request.headers.rewardsNumber = rewardsNumber;
                if (!request.rewardsNumber) {
                    request.rewardsNumber = rewardsNumber;
                }
                next();
            }
        })
        .catch((errorObj) => response
            .status(errorObj.code)
            .json(errorObj));
};

const baseRouter = (requireRewardsNumber = true, requireLogin = true) => {
    const router = express.Router();

    const validatePath = (path, requireRewardsNumber, requireLogin) => {
        if (requireLogin) {
            router.all(path, (req, res, next) => {
                setCanaryHeader(req);
                validateAuthorization(req, res, next, requireRewardsNumber);
            });
        }
    };

    const routerWrapper = {
        get: (path, handler) => { validatePath(path, requireRewardsNumber, requireLogin); return router.get(path, handler); },
        post: (path, handler) => { validatePath(path, requireRewardsNumber, requireLogin); return router.post(path, handler); },
        expressRouter: router
    };
    return routerWrapper;
};

export { baseRouter };