import {
    RETAIN_ENROLL_FORM_FIELDS
} from './action-types';
import SLPAnalyticsModule from '../analytics/slp-analytics-module';

const SLPInvokeAnalytics = (data) => {
    if (SLPAnalyticsModule.isAnalyticsAvailable()) {
        SLPAnalyticsModule.invokeAdapter(data);
    }
};

/* **************************************
 * RETAIN ENROLLMENT FORM FIELDS
 * ************************************** */
const retainEnrollFormFields = (objData) => ({
    type: RETAIN_ENROLL_FORM_FIELDS,
    payload: objData
});


export {
    retainEnrollFormFields,
    SLPInvokeAnalytics
};

