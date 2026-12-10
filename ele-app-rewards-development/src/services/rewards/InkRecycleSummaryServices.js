import { IrisLog, NephosService, AppConfig } from 'iris-node-common';
import { Util } from '@euf/cc-base/dist/api/util';
import Utilities from '../common/utilities';
import get from 'lodash/get';
import cloneDeep from "lodash/cloneDeep";
import { Date } from "window-or-global";

export default class InkRecycleSummaryServices extends NephosService {
  constructor(options) {
    super(options);
    this.req = cloneDeep(options.request || options);
    this._name = AppConfig.get('applicationConfig:api:ink-toner-summary:serviceName');
    this.Utilities = new Utilities();
    this.startDate = this.Utilities.dateFormatMMDDYYYYHypen(new Date(new Date().getFullYear(), 0, 1));
    this.endDate = this.Utilities.dateFormatMMDDYYYYHypen(new Date());
    this.year = new Date().getFullYear();
    this.monthNum = `${new Date().getMonth()+1}`.padStart(2,'0');
    this.monthYear = `${this.monthNum}${this.year}`;
  }

  getAPIURL = () => {
    const API_URL = AppConfig.get('applicationConfig:api:ink-toner-summary:path');
    const rewardsNumber = get(this.req, 'rewardsNumber') || get(this.req, 'body.rewardsNumber') || get(this.req, 'headers.rewardsNumber');
    const grindType = get(this.req, 'body.grindType', 'ALL')
    const IS_BIR = get(this.req, 'cookies.IS_BIR', undefined) === undefined ? undefined : get(this.req, 'cookies.IS_BIR') === 'true';
    if (IS_BIR !== undefined) {
      return `${API_URL}?grindType=${grindType}&RewardsNumber=${rewardsNumber}&IS_BIR=${IS_BIR}`;
    }
    return `${API_URL}?grindType=${grindType}&RewardsNumber=${rewardsNumber}`;
  };

  getAPIOptions = () => {
    const rewardsNumber = get(this.req, 'rewardsNumber') || get(this.req, 'body.rewardsNumber') || get(this.req, 'headers.rewardsNumber');
    const options = {
      body: {
        ...this.req.body,
        'channel': AppConfig.get('applicationConfig:api:ink-toner-summary:channel'),
        'startDate': this.req?.body?.startDate ?? null,
        'endDate': this.req?.body?.endDate ?? null,
        'type': this.req?.body?.type ?? AppConfig.get('applicationConfig:api:ink-toner-summary:monthType'),
        'grindType': get(this.req, 'body.grindType', 'ALL'),
        'monthYear': get(this.req, 'body.grindType', 'ALL') === 'ALL' ? this.monthYear : this.req.body.monthYear,
        'rewardsNumber': parseInt(rewardsNumber, 10)
      }
    };
    return options;
  };

  async inkRecycleSummary() {
    let isError = false,
      inkTonerSummaryDetails = null;

    try {

      /* ******************************************
       * Fetch Ink&Toner Summary Information
       * ****************************************** */
      const result = await super._post(this.getAPIURL(this.req), this.getAPIOptions(this.req));

      IrisLog.info('INK-RECYCLE-SUMMARY-SERVICES-SUCCESS', 'Load ink and toner summary information::', {
        headers: IrisLog.pickHeaders(this.req),
        response: result
      });

      let inkTonerSummary = {},
        inkTonerAmtSpend = 0,
        eligibleCatridges = 0,
        remainingEligibleCatridges = 0,
        eligibilityDate = '',
        recentlyEligible = false;

      if (result.success) {
        inkTonerSummaryDetails = result.inkRecycleSummaryList;
        inkTonerSummary = result.totalInkRecycleSummary;
        inkTonerAmtSpend = result.amtSpend;
        eligibleCatridges = result.eligibleCatridges;
        remainingEligibleCatridges = result.remainingEligibleCatridges;
        eligibilityDate = result.irValidThroughDate;
        recentlyEligible = result.recentlyEligible;
      }

      return {
        inkTonerSummary,
        inkTonerSummaryDetails,
        inkTonerAmtSpend,
        eligibleCatridges,
        remainingEligibleCatridges,
        isError,
        eligibilityDate,
        recentlyEligible
      };

    } catch (err) {

      IrisLog.error('INK-RECYCLE-SUMMARY-SERVICES-FAILURE', err, {
        error: Util.clearError(err),
        headers: IrisLog.pickHeaders(this.req)
      });

      const errorMessage = err.message || 'Unable to process the Ink and toner rewards summary';
      const gerErrorData = this.Utilities.generateAPIError(err, errorMessage);
      isError = true;

      return {
        ...gerErrorData,
        inkTonerSummaryDetails,
        isError
      };
    }
  }
}
