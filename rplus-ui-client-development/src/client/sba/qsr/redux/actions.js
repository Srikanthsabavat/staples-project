import {
    FETCH_QSR_START,
    FETCH_QSR_SUCCESS,
    FETCH_QSR_ERROR,
    FETCH_QSR_NODATAERROR,
    FETCH_QSR_TECHERROR,
    SHOW_LOR_POPUP,
    SHOW_PPP_POPUP,
    ANALYTICS_TRIGGERED,
    SELECTED_QUARTER
} from "./action-types";
import sbaUtils from '../../common/utils/sbaUtils';
import ServiceAPI from '../../common/api/service-api';

export function fetchQsrDataStart(){
    return {
        type: FETCH_QSR_START
    }
}

export function fetchQsrDataSuccess(data) {
    return {
        type: FETCH_QSR_SUCCESS,
        payload: data
    }
}

export function fetchQsrDataError(data) {
    return {
        type: FETCH_QSR_ERROR,
        payload: data
    }
}

export function fetchQsrNoDataError(data) {
    return {
        type: FETCH_QSR_NODATAERROR,
        payload: data
    }
}

export function fetchQsrTechError(data) {
    return {
        type: FETCH_QSR_TECHERROR,
        payload: data
    }
}
export function showLorPopup(data) {
    return {
        type: SHOW_LOR_POPUP,
        payload: data
    }
}
export function showPppPopup(data) {
    return {
        type: SHOW_PPP_POPUP,
        payload: data
    }
}
export function analyticsTriggered(data) {
    return {
        type: ANALYTICS_TRIGGERED,
        payload: data
    }
}
export function selectedQuarter(val){
    return {
        type: SELECTED_QUARTER,
        payload: val
    }
}
export function fetchQsrData(dispatch, obj) {
    let payload = null;
    dispatch({
        type: FETCH_QSR_START
    })
    return ServiceAPI.fetchQsrContent(obj)
        .then((res) => {
            payload = sbaUtils.getQSRSections(res.data);
            dispatch({
                type: FETCH_QSR_SUCCESS,
                payload
            })

        })
        .catch(err => {
            console.error('Error in  Qsr API call', err);
            if (err && err.response && err.response.status) {
                const status = err.response.status;
                const errorInfo =err.response.data;
                switch (status) {
                    case 504:
                        dispatch({
                            type: FETCH_QSR_TECHERROR,
                            payload: { errorInfo}
                        })
                        break;

                    case 404:
                        const msg = err.response.data.message.trim().toUpperCase().replace(/\s/g,'');
                        if(msg === 'NOSTATEMENTAVAILABLE'){
                            dispatch({
                                type: FETCH_QSR_NODATAERROR,
                                payload: { nodataError: true }
                            });
                        }else{
                            dispatch({
                                type: FETCH_QSR_TECHERROR,
                                payload: { errorInfo }
                            })                         
                        }

                        break;

                    default:
                        dispatch({
                            type: FETCH_QSR_TECHERROR,
                            payload: { errorInfo }
                        });
                        break;

                }
            }

        })
        .finally( () => {
           if(obj && (obj.year == "") && (obj.quarter == "")){
            dispatch({
                type: ANALYTICS_TRIGGERED,
                payload:false
            })
           }
        })

}