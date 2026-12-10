const BREADCRUMBS_LIST = [
    { title: 'Home', link: '/' },
    { title: 'Member Benefits', link: '/gms/plusBenefits' },
    { title: 'Custom Pick', link: '' }
];

const SELECTED_CUSTOM_PICKS = {
    customPick: {
        type: 'Suggested Pick',
        saved: 'Saved Pick',
        rPrice: 'Regular Price',
        cpPrice: 'Custom pick Price',
        change: 'Change',
        remove: 'Remove',
        hoverMsg: 'Click to view more details',
        recommended: 'RECOMMENDED',
        customPick: 'CUSTOM_PICK'
    },
    emptySlotMsg: 'Select an item below'
};

const CONFIRM_CUSTOMPICKS_MODAL = {
    title: 'Confirm Your Selection',
    content: 'Once you submit your selections, you will receive your custom pick pricing instantly. Start saving today! Remember, you can change your custom picks every 90 days',
    submitBtnText: 'Submit',
    cancelBtnText: 'Cancel'
};

const SEARCH_BAR = {
    SUGGESTED_FOR_YOU: 'Suggested for you',
    PLACEHOLDER: 'Search from all eligible custom pick products',
};

const CATEGORY_DROPDOWN = {
    POPULAR_CATEGORIES: 'Popular Categories',
};

const CATEGORY_BREAK_ROOM = '1684',
    CATEGORY_OFFICE_SUPPLIES = '1',
    CATEGORY_CLEANING = '1683',
    CATEGORY_MORE = '32';

const CATEGORIES = [
    { title: 'Breakroom', id: CATEGORY_BREAK_ROOM },
    { title: 'Office Supplies', id: CATEGORY_OFFICE_SUPPLIES },
    { title: 'Cleaning', id: CATEGORY_CLEANING }
];

const CATEGORY_OPTIONS = [
    { text: 'Breakroom', value: CATEGORY_BREAK_ROOM },
    { text: 'Office Supplies', value: CATEGORY_OFFICE_SUPPLIES },
    { text: 'Cleaning', value: CATEGORY_CLEANING }
];

const SEARCH_TITLE = {
    default: 'Top picks for you'
};

SEARCH_TITLE[CATEGORY_BREAK_ROOM] = 'Breakroom custom picks';
SEARCH_TITLE[CATEGORY_OFFICE_SUPPLIES] = 'Office supplies custom picks';
SEARCH_TITLE[CATEGORY_CLEANING] = 'Cleaning custom picks';
SEARCH_TITLE[CATEGORY_MORE] = 'More custom picks';
const SEARCH_TITLE_COUNT = ' items found';

const MODE_SUGGESTED = 'suggested',
    MODE_CATEGORIES = 'categories',
    MODE_SEARCH = 'search';

const FAQS = {
    title: 'Frequently asked questions',
    list: [
        {
            heading: 'I want to learn about my five custom picks that I receive greater savings on.',
            description: 'You can select the 5 custom picks that will help you save the most when shopping with Staples. Your custom pick savings are available in store and online (subject to product availability and selection) – simply reference your member number when shopping. Custom pick pricing is reflected immediately post item selection and submission.'
        },
        {
            heading: 'Are there any limits on the 5 custom picks I receive greater savings on?',
            description: 'Members have a quantity limit of twenty units per item, per calendar month for their 5 custom picks. Members may purchase more of the item if desired at regular price. Members have the option to change their custom picks every 90 days.'
        },
        {
            heading: 'For how long will I receive my custom pick pricing on the 5 items I select?',
            description: 'To ensure you always receive the best price, we update our pricing at regular intervals against the current market price and the same products sold by recognized competitors. This means that your custom pick pricing is subject to change however, it will always reflect the lowest member only available price.'
        },
        {
            heading: 'How do I select my five custom picks?',
            description: 'Browse through the eligible custom picks assortment above and click Select for each individual item you would like to add. You may select up to 5 custom picks. Your custom picks are then displayed at the top of the page. You may change your custom picks every 90 days.'
        },
        {
            heading: 'How do I change one of my custom picks?',
            description: 'Every 90 days members have the option to change their custom picks. To change an item, click on "Change" below the selected custom pick. Then, scroll through the available Items and select your replacement item. Once your selection is complete, hit Submit.'
        }
    ]
};

const SORT_BEST_MATCH = 'BEST_MATCH';
const SORT_PRICE_ASCENDING = 'PRICE_ASCENDING';
const SORT_PRICE_DESCENDING = 'PRICE_DESCENDING';
const SORT_NAME_ALPHABETICALLY = 'NAME_ALPHABETICALLY';
const SORT_NAME_REVERSE_ALPHABETICALLY = 'NAME_REVERSE_ALPHABETICALLY';
const SORT_PRODUCT_RATING = 'PRODUCT_RATING';
const SORT_NEW_ARRIVALS = 'NEW_ARRIVALS';
const SORT_TYPE_DEFAULT = SORT_BEST_MATCH;
const SORT_TYPES = [
    SORT_BEST_MATCH,
    SORT_NAME_ALPHABETICALLY,
    SORT_NAME_REVERSE_ALPHABETICALLY,
    SORT_PRICE_ASCENDING,
    SORT_PRICE_DESCENDING,
    SORT_PRODUCT_RATING,
    SORT_NEW_ARRIVALS
];
const SORT_TYPES_DISPLAY = {};
SORT_TYPES_DISPLAY[SORT_BEST_MATCH] = 'Best Matches';
SORT_TYPES_DISPLAY[SORT_NAME_ALPHABETICALLY] = 'Name, A-Z';
SORT_TYPES_DISPLAY[SORT_NAME_REVERSE_ALPHABETICALLY] = 'Name, Z-A';
SORT_TYPES_DISPLAY[SORT_PRICE_ASCENDING] = 'Price, $-$$$';
SORT_TYPES_DISPLAY[SORT_PRICE_DESCENDING] = 'Price, $$$-$';
SORT_TYPES_DISPLAY[SORT_PRODUCT_RATING] = 'Top Rating';
SORT_TYPES_DISPLAY[SORT_NEW_ARRIVALS] = 'New Arrivals';

const EMPTY_SEARCH = {
    main: 'Sorry, we can\'t find ',
    secondary_pre: 'Try another search term or ',
    secondary_link: '/sbd/cre/programs/special-orders/index.html',
    secondary_link_text: 'ask our Special Orders team',
    secondary_post: ' for help.'
};

const FILTER = {
    label: 'Narrow By',
    clearAll: 'Clear All',
    clear: 'Clear'
};

const MEMBER_ERROR_MODAL = {
    header: {
        NO_MEMBERSHIP_RECORD: 'You currently do not have a Staples Easy Rewards membership. If you would like to save even more on your favorite office products,',
        SUB_PR7_MEMBERSHIP: 'You currently do not have a Staples Plus membership. If you would like to save even more on your favorite office products,',
        SUB_PR6_MEMBERSHIP: 'You currently do not have a Staples Plus membership. If you would like to save even more on your favorite office products,',
        NO_ACTIVE_MEMBERSHIP_FOUND: 'You currently do not have a Staples Plus membership. If you would like to save even more on your favorite office products,',
        INTERNAL_SERVER_ERROR: 'A problem was encountered while loading your custom picks.'
    },
    link: {
        NO_MEMBERSHIP_RECORD: 'Click here to join',
        SUB_PR7_MEMBERSHIP: 'Click here to join',
        SUB_PR6_MEMBERSHIP: 'Click here to join',
        NO_ACTIVE_MEMBERSHIP_FOUND: 'Click here to join',
        INTERNAL_SERVER_ERROR: 'Click here to join'
    }
};

const SELECTION_COMPLETED = {
    success: 'Great Selection! Your custom pick pricing is now available.  Don\'t forget you can change your custom picks every 90 days.',
    failure: 'Something went wrong, we are unable to save your Custom Pick SKU.  Please try again.',
    RETRIEVE_FAILURE: 'Something went wrong, we are unable to retrieve your Custom Pick SKU.  Please try again.'
};

const SEARCH_ERROR = {
    network_err_msg: 'Something went wrong, we are unable to fetch Custom Pick SKU.  Please try again.'
};

export {
    BREADCRUMBS_LIST,
    SEARCH_BAR,
    CATEGORY_DROPDOWN,
    CATEGORY_BREAK_ROOM,
    CATEGORY_OFFICE_SUPPLIES,
    CATEGORY_CLEANING,
    CATEGORY_MORE,
    CATEGORIES,
    MODE_SUGGESTED,
    MODE_CATEGORIES,
    MODE_SEARCH,
    FAQS,
    SORT_TYPE_DEFAULT,
    SORT_TYPES,
    SORT_TYPES_DISPLAY,
    SELECTED_CUSTOM_PICKS,
    SEARCH_ERROR,
    EMPTY_SEARCH,
    FILTER,
    CONFIRM_CUSTOMPICKS_MODAL,
    SEARCH_TITLE,
    SEARCH_TITLE_COUNT,
    MEMBER_ERROR_MODAL,
    SELECTION_COMPLETED,
    CATEGORY_OPTIONS
};