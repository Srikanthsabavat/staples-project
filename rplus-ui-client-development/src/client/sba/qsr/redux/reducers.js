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
} from './action-types';
import {
    FETCH_INITIAL_DATA_SUCCESS_SBA
} from '../../../common/redux/action-types';

const INITIALSTATE = {
    isLoading: true,
    membershipType: "",
    currentQuarter:"",
    companyName:"",
    viewAllBenefitsLink: "",
    viewAllPartPerks: "",
    quarterlyEligibility: {},
    savingsBreakdown: [],
    accountInfo: {},
    benefits: {},
    totalSpend: {},
    workwinsInfo: {},
    nodataError:false,
    techError:false,
    error:false,
    userVariables: {},
    lorPopup:false,
    pppPopup:false,
    showReports:false,
    analyticsTriggeredFlag:false,
    errorInfo:{},
    selectedQuartervalue:""
};

const qsr= (state = INITIALSTATE,action)=>{
    switch(action.type) {
        case FETCH_QSR_START:
        return Object.assign({}, state,  { isLoading: true })

        case FETCH_QSR_SUCCESS:
        return {...state,
            isLoading:  false,
            totalSpend: action.payload.totalSpend,
            membershipType: action.payload.membershipType,
            currentQuarter: action.payload.currentQuarter,
            companyName: action.payload.companyName,
            viewAllBenefitsLink: action.payload.viewAllBenefitsLink,
            viewAllPartPerks: action.payload.viewAllPartPerks,
            quarterlyEligibility: action.payload.quarterlyEligibility,
            savingsBreakdown: action.payload.savingsBreakdown,
            accountInfo: action.payload.accountInfo,
            benefits: action.payload.benefits,
            showReports:action.payload.showReports,
            workwinsInfo: action.payload.workwinsInfo,
            nodataError:action.payload.nodataError,
            techError:false,
            error:false
            }
        
        case FETCH_QSR_NODATAERROR:
            return Object.assign({}, state,{nodataError:true, isLoading: false});

        case FETCH_QSR_TECHERROR:
            return Object.assign({}, state, {techError:true,errorInfo:action.payload.errorInfo, isLoading: false});

        case FETCH_QSR_ERROR:
            return Object.assign({}, state, {error:true, isLoading: false});

        case SHOW_LOR_POPUP:
            return Object.assign({}, state, {lorPopup:action.payload});

        case SHOW_PPP_POPUP:
            return Object.assign({}, state, {pppPopup:action.payload});
        case ANALYTICS_TRIGGERED:
            return Object.assign({}, state, {analyticsTriggeredFlag:action.payload});
        case SELECTED_QUARTER:
            return Object.assign({}, state, {selectedQuartervalue:action.payload});
        case FETCH_INITIAL_DATA_SUCCESS_SBA:
            return {
                ...state,
                ...action.payload.qsr
            }
        default:
            return state
    }
};

export default {
    qsr
}