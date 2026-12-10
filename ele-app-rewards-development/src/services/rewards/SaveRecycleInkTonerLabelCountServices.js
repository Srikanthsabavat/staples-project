import { IrisLog, NephosService, AppConfig } from "iris-node-common";
import { Util } from '@euf/cc-base/dist/api/util';
import Utilities from '../common/utilities';

export default class SaveRecycleInkTonerLabelCountServices extends NephosService {
  constructor(routerRequest) {
    super(routerRequest);
    this.req = routerRequest;
    this.appConfig = AppConfig.get("applicationConfig").api
    this._name = AppConfig.get("applicationConfig:api:validate-user-lable-info:serviceName");
    this.Utilities = new Utilities();
  }

  getAPIURL = () => {
    return AppConfig.get("applicationConfig:api:validate-user-lable-info:path");
  };

  getAPIOptions = () => {
    const options = {
      body: {
        ...this.req.body,
        "rewardsNo": this.req.headers.rewardsNumber,
        "sku": AppConfig.get("applicationConfig:api:validate-user-lable-info:skuLabel")
      }
    }
    return options;
  };

  async saveRecycleLabelCount() {
    let success = false
    try {

      return super
        ._post(this.getAPIURL(), this.getAPIOptions())
        .then((resultSaveUserLabelInfo) => {
          success = resultSaveUserLabelInfo.success

          if (success) {
            return {
              success: success
            };
          } else {
            const message = 'Unable to save the count for recycle inktoner label.';
            throw { message }
          }
        });

    } catch (err) {

      IrisLog.error(`SAVE-RECYCLE-INKTONER-LABEL-COUNT`, err, {
        error: Util.clearError(err),
        headers: IrisLog.pickHeaders(this.req)
      });

      success = false
      const errorMessage = err.message || 'Unable to save the count for recycle inktoner label.',
        getErrorMsg = this.Utilities.generateAPIError(err, errorMessage);
      return {
        ...getErrorMsg,
        success
      };
    }
  }
}

