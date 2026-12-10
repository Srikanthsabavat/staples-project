import { /*AppConfig,*/ IrisLog, NephosService } from 'iris-node-common';
import { getTermsInfo, TERMS_INDECES } from '../../helpers/cms-helpers';

export default class CMSService extends NephosService {
    constructor(routerRequest) {
        super('gp-api-tierc-lpd', routerRequest);
        this._req = routerRequest;
    }

    _getOptions(experience) {
        return {
            body: {
                tenantId: 'StaplesDotCom',
                locale: 'en-us',
                channel: 'sdc',
                channelId: 'sdc',
                experience
            }
        };
    }

    _getCmsContent(experience) {
        return this._post('/v1/ecommcontent/template/getcmsContent', this._getOptions(experience));
    }

    _getTerms(experience) {
        const termsInfo = getTermsInfo(experience);

        if (!termsInfo.experience) {
            throw new Error(`Query must have a valid experience value. Received '${experience}'`);
        }

        return this._getCmsContent(experience)
            .then((result) => {
                IrisLog.info('ELE-LOYALTY-CMS-CONTENT', `Retrieved CMS content for '${experience}' with index '${termsInfo.index}`, {
                    headers: IrisLog.pickHeaders(this._req)
                });

                const docData = result.doc?.[termsInfo.index];
                const terms = termsInfo.customFormat ? docData : docData?.TermsSections?.[0]?.section?.[0]?.terms?.[0];
                if (!terms) {
                    throw new Error('The CMS content for terms and conditions is unexpectedly empty');
                }
                return terms;
            })
            .catch((err) => {
                IrisLog.error(`ELE-LOYALTY-CMS-CONTENT`, err, {
                    error: err,
                    headers: IrisLog.pickHeaders(this._req)
                });
                throw err;
            });
    }

    getTerms(experiences='') {
        const experienceArr = experiences.split(' ');
        return Promise.all(experienceArr.map((experience) => this._getTerms(experience).then((result) => ({ [TERMS_INDECES[experience]]: result }))))
            .then((resultArr) => resultArr.reduce((data, result) => ({ ...data, ...result }), {}));
    }

    getFaqs() {
        return this._getCmsContent('RewardsDashboard')
            .then((result) => {
                const faq = result.doc?.['faq-index']?.RewardsDashboardSections?.[0]?.section?.[0]?.faq;
                if (!faq) {
                    throw new Error('The CMS content for FAQ\'s is unexpectedly empty');
                }
                return faq;
            })
            .catch((err) => {
                IrisLog.error(`ELE-LOYALTY-CMS-CONTENT`, err, {
                    error: err,
                    headers: IrisLog.pickHeaders(this._req)
                });
                throw err;
            });
    }
}
