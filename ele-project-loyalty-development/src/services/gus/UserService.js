import { NephosService, IrisLog } from 'iris-node-common';
import isEmpty from 'lodash/isEmpty';

export default class UserService extends NephosService {
    constructor(_name, req) {
        super(_name, req);
        this.req = Object.assign({}, req);
    }

    getUserID = (req, response) => this._getJWT()
        .then((token) => {
            const userId = token.sub ? token.sub : undefined;
            return userId;
        })
        .catch((error) => {
            IrisLog.error('ELE-PROJECT-LOYALTY-GET-USERID: Error while calling _getJWT', error, {
                error: error,
                headers: IrisLog.pickHeaders(req),
            });
            if (error.statusCode == 401) {
                response.status(error.statusCode);
                return response.json(error.statusMessage || 'UnAuthorised');
            } else {
                response.status(error.statusCode || 500);
                return response.json(
                    error.statusMessage || 'Error while calling _getJWT'
                );
            }
        });

    async getUserInfo(userId, tenant, req) {
        try {
            const USER_SERVICE_URL = `/v1/${tenant}/user/${userId}?locale=en-US`;
            const result = await super._get(USER_SERVICE_URL, null);
            return result;
        } catch (err) {
            IrisLog.error('ELE-PROJECT-LOYALTY-GET-USER-INFO', err, {
                error: err,
                headers: IrisLog.pickHeaders(req)
            });
            return null;
        }

    }

    getRewardsNumber = (req, userId) => {

        if (!isEmpty(userId)) {

            return this.getUserInfo(userId, req.tenant, req)
                .then((userData) => {

                    if (userData && typeof userData['customerNumber'] !== 'undefined') {
                        if (req.headers && req.headers.rewardsNumber === undefined) {
                            req.headers.rewardsNumber = Number(userData['customerNumber']);
                        }

                        return userData['customerNumber'];
                    }
                    return null;
                })
                .catch((error) => {
                    IrisLog.error('ELE-PROJECT-LOYALTY-GET-REWARDS-NUMBER', error, {
                        error,
                        headers: IrisLog.pickHeaders(req)
                    });
                    return null;
                });
        }
        return null;
    };

}
