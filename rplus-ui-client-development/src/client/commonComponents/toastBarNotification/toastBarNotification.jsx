import React, { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import { ToastBar } from "staples-ui/dist/components/ToastBar/ToastBar"
import { showToastBar } from '../redux/actions';

const ToastBarNotification = () => {
  const dispatch = useDispatch();

  // Extracting the values from Redux state
  const flagShowToastBar = useSelector(state => state?.sharedState?.toastBar?.showToastBar || false);
  const toastMessage = useSelector(state => state?.sharedState?.toastBar?.toastMessage || '');
  const notificationType = useSelector(state => state?.sharedState?.toastBar?.notificationType || 'success');

  // Memoizing the closeToastBar function to avoid unnecessary re-renders
  const closeToastBar = useCallback(() => {
    try {
      dispatch(showToastBar(false));
    } catch (error) {
      console.error("Error closing toast bar:", error);
    }
  }, [dispatch]);

  // Conditional rendering of the ToastBar
  return (
    flagShowToastBar ? (
      <ToastBar
        onClose={closeToastBar}
        variant={notificationType}
        isCloseBtn
      >
        {toastMessage}
      </ToastBar>
    ) : null
  );
};

ToastBarNotification.defaultProps = {
  toastMessage: '',
  notificationType: 'success',
};

ToastBarNotification.propTypes = {
  toastMessage: PropTypes.string,
  notificationType: PropTypes.string,
};

export default ToastBarNotification;
