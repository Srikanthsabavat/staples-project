import { IrisLog } from 'iris-node-common';
import UserService from './../gus/UserService';
import cloneDeep from 'lodash.clonedeep';


export default class GetRewardsNumberFromGus {
    constructor(request) {
        this.req = cloneDeep(request);
    }

    rewardsNumber = async () => {

        try {
            //GET REWARDS NUMBER FROM SESSIONIPA
            if (this.req.rewardsNumber) {
                if (parseInt(this.req.rewardsNumber, 10)) {
                    IrisLog.info(`ELE-PROJECT-LOYALTY-REWARDS-NUMBER`, 'SessionIPA contain rewardsnumber Req', {
                        headers: IrisLog.pickHeaders(this.req)
                    });
                    return parseInt(this.req.rewardsNumber, 10);
                }
            }

            IrisLog.info(`ELE-PROJECT-LOYALTY-REWARDS-NUMBER`, 'SessionIPA does not contain rewardsnumber.', {
                headers: IrisLog.pickHeaders(this.req),
            });

            //FALLBACK OPTION TO GET REWARDS NUMBER FROM GUS
            const UserServiceContext = new UserService('gp-api-tierc-user', this.req).context(this.req);
            const userID = await UserServiceContext.getUserID(this.req);
            IrisLog.info(`ELE-PROJECT-LOYALTY-REWARDS-NUMBER`, 'SessionIPA does not contain rewardsnumber. Hence fallback as calling GUS API', {
                response: userID,
            });

            if (userID) {
                const rewardsNumber = await UserServiceContext.getRewardsNumber(this.req, userID);
                return rewardsNumber;
            }

            throw 'Rewards number is not exist';

        } catch (error) {
            IrisLog.error(`ELE-PROJECT-LOYALTY-REWARDS-NUMBER`, error, {
                error: error,
                headers: IrisLog.pickHeaders(this.req)
            });
            return null;
        }
    };
}