
const INITIALSTATE = {
    customPicks: {},
    memberError: null,
    showSelectionCompleted: false,
    initialDataLoaded: false
};

const loadSelected = (data) => {
    const isError = typeof data === 'string';
    const customPicks = isError ? {} : data;
    const memberError = isError ? data : null;
    return {
        customPicks,
        memberError
    };
};

const selectionCompleted = (data) => {
    const { show, successful, errorMesg } = data;
    return {
        showSelectionCompleted: show,
        selectionCompletedSucess: successful,
        errorMesg
    };
};

const slice = {
    LOAD_SELECTED_CUSTOM_PICKS: loadSelected,
    SELECTION_COMPLETED: selectionCompleted,
    INITIAL_DATA_LOADED: (data) => ({ ...loadSelected(data), initialDataLoaded: true }),
    INITIAL_DATA_FAILED: () => ({ initialDataLoaded: false })
};

const customPickState = (state = INITIALSTATE, action) => {
    const reduction = slice[action.type]?.(action.payload) ?? {};
    return { ...state, ...reduction };
};

export default {
    customPickState
};