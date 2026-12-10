export function detectIE() {
  if (typeof window === 'undefined')
    return false;
  if (typeof window.navigator === 'undefined')
    return false;
  return /Trident|MSIE/.test(window.navigator.userAgent);
}

export default function dispatchHydrationComplete () {
    setTimeout(() => {
    let event;
    if (detectIE()) {
      event = document.createEvent('Event');
      event.initEvent('react-hydration-complete', true, true);
    } else {
      event = new Event('react-hydration-complete');
    }
    const bodyTag = document.getElementsByTagName('body')[0];
    bodyTag.dispatchEvent(event);
  }, 50);
}
