import { IrisLog, AppConfig, NephosService } from "iris-node-common";
import axios from 'axios';
import { Util } from '@euf/cc-base/dist/api/util';
import cloneDeep from "lodash/cloneDeep";

export default class GetCloverErrorWarningMessage extends NephosService {
    constructor(options) {
        super(options);
        this.req = cloneDeep(options.request || options);
        this.urlQS = this.req.query.isclovererror === 'true' ? `&id=${this.req.query.id}` : `&label=${this.req.query.label}`
        this.apiURL = `${AppConfig.get("applicationConfig:cloverSoapIntegration:errorWarningMessagePath")}strike=${this.req.query.strike}${this.urlQS}`;
    }

    getAPIOptions = () => {
        const options = {
            body: {
                ...this.req.body
            }
        }
        return options;
    };

    async getMessage() {
        let success = false;
        const API_URL = this.apiURL;
  
            return axios
                .get(`${API_URL}`)
                .then(result => {
                    success = true;
                    return {
                        success,
                        cloverMessage: result.data
                    };
                })
                .catch(error => {
                    success = false;
                    IrisLog.info(`GENERATE-CLOVER-ERROR-WARNING-SERVICES`, error, {
                        error: Util.clearError(error),
                        headers: IrisLog.pickHeaders(this.request)
                    });
                    return {
                        error,
                        success
                    };
                });
    }

    getMessageV2() {
        return axios
            .get(`${this.apiURL}`)
            .then(result => {
                return {
                    cloverMessage: result.data
                };
            })
            .catch(error => {
                IrisLog.info(`GENERATE-CLOVER-ERROR-WARNING-SERVICES`, error, {
                    error: Util.clearError(error),
                    headers: IrisLog.pickHeaders(this.request)
                });
                throw error;
            });
    }
}