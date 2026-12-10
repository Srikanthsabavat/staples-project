//SELECT MEMEBERSHIP CONSTANTS
const CURRENT_OWNER = 'Current owner';
const SELECT_NEW_MEMBERSHIP_OWNER = 'Select a new membership owner';
const SELECT_NEW_OWNER_DESCRIPTION = `The membership owner will be contacted if there are issues with the account. 
If your payment method is set to credit card, the credit card on the user’s profile will be used for auto renewal.`;
const BUTTON_TEXT_SELECT = 'Select';
const DEFAULT_PAGE_SIZE = 7;
const DEFAULT_LOCALE_US = "en-US";
const DEFAULT_PAGE_NUM = 0;
const BLANK_EMPTY_STRING = '';
const REQ_OBJ_USER_TYPE = 'AMN,SUP,ASC';
const NO_ACTIVE_USERS_FOUND = "There are no active users found.";
const ACTION_REQUIRED_SHIPTO = 'Action required. You must select a membership owner prior to updating your ShipTo.';
const OWNER_INACTIVE = 'Action Required: Your current membership owner is inactive.  Please select from the active users below.';
const SHIPTO_INACTIVE = 'Action Required: Your current Ship-To is inactive. Please select from the active Ship-Tos below.';

//SELECT SHIP TO CONSTANTS
const CURRENT_SHIPTO_LOCATION = 'Current Ship-To location';
const SHIP_TO_NAME = 'SHIP TO NAME';
const SELECT_SHIP_TO_DESCRIPTION = 'This Ship-To will be billed for your membership renewal.';
const TITLE_SELECT_SHIPTO = 'Select ship-to';
const PARAM_SORT_TO = 'shipToId,ASC';
const PARAM_ASC = 'ASC';
const PARAM_MODE = 'STS';
const SORT_BY_OPTIONS = {
    sortBy: [
        { label: 'City', value: `city, ${PARAM_ASC}` },
        { label: 'State', value: `state, ${PARAM_ASC}` },
        { label: 'Ship To Location', value: `shipToId, ${PARAM_ASC}` }
    ]
}

//SELECT CONFIRM
const SELECT_CONFIRM_DESCRIPTION = 'Your selections will be billed automatically for your membership renewal.';
const SELECT_CONFIRM_TITLE = 'New Ship-To location';
const NO_SHIP_TO_FOUND = "There are no ship-to locations found.";
const NEW_OWNER = 'New Owner';
const BUTTON_CANCEL = 'Cancel';
const BUTTON_CONFIRM = 'Confirm';
const API_CONFIRM_ERROR = 'Oops, there was an error. Please try to submit your membership contact and billing preferences again.';
const API_CONFIRM_SUCCESS = 'Your Membership contact and billing preferences have been successfully updated.'

export {
    CURRENT_OWNER,
    SELECT_NEW_MEMBERSHIP_OWNER,
    SELECT_NEW_OWNER_DESCRIPTION,
    BUTTON_TEXT_SELECT,
    DEFAULT_PAGE_SIZE,
    DEFAULT_LOCALE_US,
    DEFAULT_PAGE_NUM,
    BLANK_EMPTY_STRING,
    REQ_OBJ_USER_TYPE,
    NO_ACTIVE_USERS_FOUND,
    CURRENT_SHIPTO_LOCATION,
    SHIP_TO_NAME,
    SELECT_SHIP_TO_DESCRIPTION,
    TITLE_SELECT_SHIPTO,
    PARAM_SORT_TO,
    PARAM_MODE,
    SELECT_CONFIRM_DESCRIPTION,
    SELECT_CONFIRM_TITLE,
    NO_SHIP_TO_FOUND,
    NEW_OWNER,
    BUTTON_CANCEL,
    BUTTON_CONFIRM,
    PARAM_ASC,
    SORT_BY_OPTIONS,
    API_CONFIRM_ERROR,
    API_CONFIRM_SUCCESS,
    ACTION_REQUIRED_SHIPTO,
    OWNER_INACTIVE,
    SHIPTO_INACTIVE
}