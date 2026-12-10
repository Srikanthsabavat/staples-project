export interface IAPIResultsSuccess {
    success?: boolean | true;
    data?: any | {};
}

export interface IAPIResultsFailure {
    failure?: boolean | false,
    errorCode?: number | 500,
    errorMessage?: string | 'Unable to get response from Tier'
}

export interface IAPIResults {
    valid: IAPIResultsSuccess;
    failure: IAPIResultsFailure;
}