import { IrisLog, NephosService } from "iris-node-common";
import { Util } from '@euf/cc-base/dist/api/util';
import Utilities from "../common/utilities";
import GenerateLabelRecycleInkToner from "../soap-integration/GenerateLabelRecycleInkToner";
import isEmpty from "lodash/isEmpty";
import some from "lodash/some";

let message = "";

export default class ValidateUserLabelInfoServices extends NephosService {
  constructor(routerRequest) {
    super('gp-api-tierc-rewards', routerRequest);
    this.context(routerRequest);
    this.Utilities = new Utilities();
    this.generateLabelRecycleInkToner = new GenerateLabelRecycleInkToner(this.req);
  }

  getAPIOptions = () => {
    const options = {
      body: {
        ...this.req.body,
        rewardsNo: this.req.headers.rewardsNumber,
        sku: 'EINKARS',
      },
      headers: {
        ...IrisLog.pickHeaders(this.req)
      }
    };
    return options;
  };

  validateInputParams = (inputParams) => {
    let returnValue = true;

    if (
      isEmpty(inputParams.labelQty) ||
      isEmpty(inputParams.firstName) ||
      isEmpty(inputParams.lastName) ||
      isEmpty(inputParams.addressLine1) ||
      isEmpty(inputParams.city) ||
      isEmpty(inputParams.stateCode) ||
      isEmpty(inputParams.zipCode)
    ) {
      returnValue = false;
      message =
        "Please update your return address before printing the shipping label.";
    }
    let onlyNums = inputParams.phone;
    onlyNums = onlyNums.toString();
    if (onlyNums.length !== 10) {
      returnValue = false;
      message =
        "Your phone number is invalid. Please enter the appropriate phone number for your return label and try again.";
    }
    if (
      isEmpty(inputParams.addressLine1) &&
      isEmpty(inputParams.city) &&
      isEmpty(inputParams.stateCode) &&
      isEmpty(inputParams.zipCode)
    ) {
      returnValue = false;
      message =
        "Please enter your return address before printing the shipping label.";
    }

    return returnValue;
  };

  validateInputParamsV2 = () => {
    const { labelQty, firstName, lastName, addressLine1, city, stateCode, zipCode, phone } = this.req.body ?? {};

    if (some([labelQty, firstName, lastName, addressLine1, city, stateCode, zipCode, phone], isEmpty)) {
      return 'FIELDS_MISSING'
    }

    if (!/^\d{10}$/.test(phone)) {
      return 'BAD_PHONE';
    }
  };

  async createLabelId() {
      return this.generateLabelRecycleInkToner
      .generateLabelForShippingV2()
      .then((labelResponse) => {
        IrisLog.info(
          "VALIDATE-USERLABEL-INFO-SERVICES-SUCCESS",
          `user label info with shippingLabelResponse::`,
          {
            headers: IrisLog.pickHeaders(this.req),
            response: labelResponse,
          }
        );

        return labelResponse;
      })
      .catch((labelError) => {
        IrisLog.error(
          `VALIDATE-USERLABEL-INFO-SERVICES-FAILURE`,
          labelError,
          {
            error: Util.clearError(labelError),
            headers: IrisLog.pickHeaders(this.req),
          }
        );

        throw labelError;
      });
  }


  async validateUserLabelInfo() {
    let isError = false;
    try {
      const reqBody = this.req.body,
        validateInputField = this.validateInputParams(reqBody);

      if (!validateInputField) {
        throw {
          message,
        };
      } else {

        return this.generateLabelRecycleInkToner
          .generateLabelForShipping(this.getAPIOptions())
          .then((labelResponse) => {
            IrisLog.info(
              "VALIDATE-USERLABEL-INFO-SERVICES-SUCCESS",
              `user label info with shippingLabelResponse::`,
              {
                headers: IrisLog.pickHeaders(this.req),
                response: labelResponse,
              }
            );

            if (labelResponse.success) {
              isError = false;

              return {
                isError,
                ...labelResponse,
              };
            } else {
              message =
                "We are unable to process your request to generate a label at this time. Please try again at another time.";
              throw {
                message,
              };
            }
          })
          .catch((labelError) => {
            isError = true;

            IrisLog.error(
              `VALIDATE-USERLABEL-INFO-SERVICES-FAILURE`,
              labelError,
              {
                error: Util.clearError(labelError),
                headers: IrisLog.pickHeaders(this.req),
              }
            );

            return {
              isError,
              ...labelError,
            };
          });

      }
    } catch (err) {
      IrisLog.error(`VALIDATE-USERLABEL-INFO-SERVICES-FAILURE`, err, {
        error: Util.clearError(err),
        headers: IrisLog.pickHeaders(this.req),
      });

      isError = true;
      const errorMessage = err.message || "Unable to get the label details",
        getErrorMsg = this.Utilities.generateAPIError(err, errorMessage);
      return {
        ...getErrorMsg,
        isError,
      };
    }
  }
}
