export const getTimeInSeconds = () => new Date().getTime() / 1000;

const reloadIfStaleSession = (startupTimeInSeconds, sessionTimeoutInSeconds, nextPath) => {
  if (!startupTimeInSeconds || !sessionTimeoutInSeconds) {
    return;
  }

  // current time in seconds
  const currentTimeInSeconds = getTimeInSeconds();
  const lengthOfSessionInSeconds = currentTimeInSeconds - startupTimeInSeconds;
  // Check if the user session exceeds our refresh time.
  // This is effectively a cache busting technique to avoid long running client sessions
  // The user will get a full page reload instead of a client side navigation.
  if (lengthOfSessionInSeconds > sessionTimeoutInSeconds) {
    window.location.href = nextPath;
  }
};

export default reloadIfStaleSession;
