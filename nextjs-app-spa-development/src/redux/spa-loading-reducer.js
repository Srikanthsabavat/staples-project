import {
  SET_SPA_LOADING_TRUE,
  SET_SPA_LOADING_FALSE,
} from '@ecuf/common/src/redux/action-types';

const nextjsSpaLoading = (state = false, action) => {
  switch (action.type) {
    case SET_SPA_LOADING_TRUE:
      return true;
    case SET_SPA_LOADING_FALSE:
      return false;
  }

  return state;
};

export default nextjsSpaLoading;
