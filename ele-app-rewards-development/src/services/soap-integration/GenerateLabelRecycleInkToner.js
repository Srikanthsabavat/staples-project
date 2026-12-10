import { IrisLog } from "iris-node-common";
import soap from "soap-as-promised"
import get from 'lodash/get';
import toString from 'lodash/toString';
import { Util } from '@euf/cc-base/dist/api/util';
import url from 'url'

const EMPTY_STRING = '',
    EMPTY_OBJECT = {};

const LABEL_SKU = 'EINKARS';
const LABEL_ID = '0f4ea5e2-6998-4dec-934d-04689aa06bb9';
const WSD_LINK = 'https://www.therecyclingsite.com/LabelRequest.asmx?wsdl';


const phoneNumberFormat = (value) => {
    if (!value) {
        return value
    }

    const onlyNums = value.replace(/[^\d]/g, '')
    if (onlyNums.length <= 3) {
        return onlyNums
    }
    if (onlyNums.length <= 7) {
        return `${onlyNums.slice(0, 3)}-${onlyNums.slice(3)}`
    }
    return `${onlyNums.slice(0, 3)}-${onlyNums.slice(3, 6)}-${onlyNums.slice(6, 10)}`
};


export default class GenerateLabelRecycleInkToner {
    constructor(request) {
        this.request = Object.assign({}, request, EMPTY_OBJECT);
    }

    getInputsParams = () => {
        const reqBody = this.request.body,
            phoneNumber = toString(get(reqBody, "phone", EMPTY_STRING));

        let args = {
            elabel_id: LABEL_ID,
            label_sku: LABEL_SKU,
            label_qty: get(reqBody, "labelQty", 0),
            customer_name: get(reqBody, "companyName", EMPTY_STRING) !== EMPTY_STRING ? get(reqBody, "companyName", EMPTY_STRING) : get(reqBody, "cardDisplayName", EMPTY_STRING),
            customer_account: get(this.request, "rewardsNumber", EMPTY_STRING),
            customer_first_name: get(reqBody, "firstName", EMPTY_STRING),
            customer_last_name: get(reqBody, "lastName", EMPTY_STRING),
            customer_address_line1: get(reqBody, "addressLine1", EMPTY_STRING),
            customer_address_line2: get(reqBody, "addressLine2", EMPTY_STRING),
            customer_city: get(reqBody, "city", EMPTY_STRING),
            customer_state: get(reqBody, "stateCode", EMPTY_STRING),
            customer_zip: get(reqBody, "zipCode", EMPTY_STRING),
            customer_country: get(reqBody, "country", "US"),
            customer_phone: phoneNumberFormat(phoneNumber),
            additional_info: get(reqBody, "additionalInfo", EMPTY_STRING),
        };

        IrisLog.info(`GENERATE-LABEL-INKRECYCLE-SOAP-SERVICES`, `Input Args==>`, {
            response: args
        });
        return args;

    }

    async generateLabelForShipping(inputParams) {
        let success = false;

        return soap
            .createClient(WSD_LINK)
            .then((client) => {
                return client.GetLabels(this.getInputsParams());
            })
            .then((result) => {
                const success = result.GetLabelsResult !== undefined,
                    urlQueryObj = url.parse(result.GetLabelsResult, true).query,
                    isCloverError = urlQueryObj.strike !== undefined,
                    pdfId = isCloverError ? get(urlQueryObj, "label", null) : get(urlQueryObj, "id", null)
                    
                IrisLog.info(`GENERATE-LABEL-INKRECYCLE-SOAP-SERVICES`, `while generating label for shipping:`, {
                    headers: inputParams?.headers,
                    response: result
                });

                return {
                    success,
                    pdfId,
                    cloverParams: urlQueryObj,
                    isCloverWarning: (urlQueryObj.strike === '1' || urlQueryObj.strike === '2'),
                    isCloverError: urlQueryObj.strike === '3',
                    isCloverSuccess: urlQueryObj.strike === undefined,
                }
            })
            .catch((error) => {
                IrisLog.info(`GENERATE-LABEL-INKRECYCLE-SOAP-SERVICES-FAILURE`, error, {
                    error: Util.clearError(error),
                    headers: IrisLog.pickHeaders(this.request)
                });
                return {
                    error,
                    success
                };
            })
    }

    async generateLabelForShippingV2() {
        return soap
            .createClient(WSD_LINK)
            .then((client) => {
                return client.GetLabels(this.getInputsParams());
            })
            .then((result) => {
                const success = result.GetLabelsResult !== undefined,
                    urlQueryObj = url.parse(result.GetLabelsResult, true).query,
                    cloverWarningLevel = urlQueryObj.strike,
                    label = get(urlQueryObj, "label", null),
                    id = get(urlQueryObj, "id", null);
                    
                IrisLog.info(`GENERATE-LABEL-INKRECYCLE-SOAP-SERVICES`, `while generating label for shipping::`, {
                    headers: IrisLog.pickHeaders(this.request),
                    response: result
                });

                return {
                    success,
                    pdfId: label ?? id,
                    cloverParams: urlQueryObj,
                    cloverWarningLevel
                }
            })
            .catch((error) => {
                IrisLog.info(`GENERATE-LABEL-INKRECYCLE-SOAP-SERVICES-FAILURE`, error, {
                    error: Util.clearError(error),
                    headers: IrisLog.pickHeaders(this.request)
                });
                throw error;
            })
    }
}