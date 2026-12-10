import { express, NephosService, AppConfig, IrisLog } from "iris-node-common";
import Validators from "../validators";
import { RequestPromiseOptions } from "request-promise-native";
import { IAPIResultsFailure, IAPIResultsSuccess } from '../interfaces/iAPIResults';
import APIUtils from '../apiUtils';
import { Util } from '@euf/cc-base';

export default class CancelSBAMembershipService extends NephosService {
  constructor(_name: string, req: express.Request) {
    super(_name, req);
  }

  /* ********************************
   * CANCEL MEMBERSHIP WITH REFUND
   * ******************************** */

  protected getAPIOptions = (request, masterAccNumber) => {
    return {
      body: {
        "masterAccountId": masterAccNumber,
        "membershipProgramType":request.body.membershipProgramType,
        "processRefund":true,
        "reasonCode":request.body.reason,
        "comments": request.body.additionalFeedback,
        "channel":"online"
      }
    }
  }

  public cancelSBAMembership = async (request: any, response: any): Promise<any> => {
    const validators = new Validators();
    const apiUtils = new APIUtils();

    try {
      const isValidParamsReason: IAPIResultsFailure = validators.validateGenericParams(request.body.reason, 'Reason is mandatory');
      if (isValidParamsReason.failure) {
        return isValidParamsReason;
      }

      const masterAccNumber = request.sessionIPA.membershipDetail.masterAccountId;
      const isValidMasterAccNumber: IAPIResultsFailure = validators.validateMasterAccountNumber(masterAccNumber);
      if (isValidMasterAccNumber.failure) {
        return isValidMasterAccNumber;
      }

      const result = await super._post(`/v1/${request.tenantId}/cancel`, this.getAPIOptions(request, masterAccNumber));
      const iApiResultsSuccess: IAPIResultsSuccess = apiUtils.loadResultObjectSuccess(result);
      return iApiResultsSuccess;

    } catch (error) {
      const iApiResultsFailure: IAPIResultsFailure = apiUtils.loadResultObjectFailure(error);
      IrisLog.error("[SBA_CANCELLATION_MEMBERSHIP]", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(request)
      })
      return iApiResultsFailure;
    }
  }
}