import { postMessageEventsToMobileApp } from '@ecuf/common/src/utils/trigger-custom-event';

/**
 * Send route change & page load to mobile app for notification
 * @param {*} fullPath - Full path of the page including query params
 */
export const sendPageChangeNotification = (fullPath) => {
  const { origin, href } = window.location;

  // TODO: Potential optimization: Rarely fullPath passed is null/undefined, So, check and remove
  // Prepare the fullPath part for page or initial load (excluding the domain)
  if (!fullPath) {
    // Remove the domain part from href to get the remaining URL
    fullPath = href.replace(origin, '');
  }

  // Send the message to the mobile app
  postMessageEventsToMobileApp('spaSitePageChange', { fullPath, domain: origin });
};