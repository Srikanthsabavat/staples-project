import { IAPIResultsFailure } from './interfaces/iAPIResults';
import isEmpty from "lodash/isEmpty";
import APIUtils from './apiUtils';
import { validate } from 'email-validator';
import isNull from 'lodash/isNull';

export default class Validator {
    apiUtils = new APIUtils();

    /* *****************************
     * VALIDATE MEMBEESHIP ID
     * ***************************** */
    public validateMembershipID(membershipID: string): IAPIResultsFailure {
        let iApiResultsFailure: IAPIResultsFailure = {};
        iApiResultsFailure.failure = false;

        if (isEmpty(membershipID)) {
            iApiResultsFailure.failure = true;
            iApiResultsFailure.errorCode = 400;
            iApiResultsFailure.errorMessage = 'Bad request - MembershipID is not exist';
        }

        return iApiResultsFailure;
    }

    /* *****************************
     * VALIDATE SESSION COOKIE
     * ***************************** */
    public validateSessionCookie(sessionCookies: any): IAPIResultsFailure {
        let iApiResultsFailure: IAPIResultsFailure = {};
        iApiResultsFailure.errorCode = 401;
        iApiResultsFailure.failure = false;
        iApiResultsFailure.errorMessage = 'User is not authorised';

        if (typeof (sessionCookies) === 'undefined' || sessionCookies === 'LOGGEDOFF') {
            iApiResultsFailure.failure = true;
        }

        return iApiResultsFailure;
    }

    /* *****************************
     * VALIDATE ShipTo ID
     * ***************************** */
    public validateShipToID(shipToId: string): IAPIResultsFailure {
        let iApiResultsFailure: IAPIResultsFailure = {};
        iApiResultsFailure.failure = false;

        if (isEmpty(shipToId)) {
            iApiResultsFailure.failure = true;
            iApiResultsFailure.errorCode = 400;
            iApiResultsFailure.errorMessage = 'Bad request - ShipToID is not exist';
        }

        return iApiResultsFailure;
    }

    /* *****************************
     * VALIDATE UserID
     * ***************************** */
    public validateUserID(userID: string): IAPIResultsFailure {
        let iApiResultsFailure: IAPIResultsFailure = {};
        iApiResultsFailure.failure = false;

        if (isEmpty(userID)) {
            iApiResultsFailure.failure = true;
            iApiResultsFailure.errorCode = 400;
            iApiResultsFailure.errorMessage = 'Bad request - userID is not exist';
        }

        return iApiResultsFailure;
    }

    public validateEmailAddress(email: string): boolean {
        return (!isEmpty(email) && validate(email));
    }


    public validateMasterAccountNumber(accountNumber: string): IAPIResultsFailure {
        let iApiResultsFailure: IAPIResultsFailure = {};
        iApiResultsFailure.failure = false;

        if (isEmpty(accountNumber) || isNull(accountNumber)) {
            iApiResultsFailure.failure = true;
            iApiResultsFailure.errorCode = 400;
            iApiResultsFailure.errorMessage = 'Bad request - MasterAccount number is not exist';
        }

        return iApiResultsFailure;
    }

    public validateGenericParams(params: string, errorMsg: string): IAPIResultsFailure {
        let iApiResultsFailure: IAPIResultsFailure = {};
        iApiResultsFailure.failure = false;

        if (isEmpty(params) || isNull(params)) {
            iApiResultsFailure.failure = true;
            iApiResultsFailure.errorCode = 400;
            iApiResultsFailure.errorMessage = errorMsg;
        }

        return iApiResultsFailure;
    }
}
