import { console } from 'window-or-global';

function detectIE(considerEdge, userAgentStr) {
    let userAgent = userAgentStr;
    if (typeof window !== 'undefined' && window.navigator && window.navigator.userAgent) {
        userAgent = window.navigator.userAgent;
    }
    if (userAgent) {
        if (userAgent.indexOf('Trident') > -1 || userAgent.indexOf('MSIE') > -1) {
            return true;
        }
        if (considerEdge && userAgent.indexOf('Edge') > -1) {
            return true;
        }
    }
    return false;
}

function detectWebGL() {
    //Check for the WebGL rendering context
    if (typeof window !== 'undefined' && window.WebGLRenderingContext) {
        const canvas = document.createElement('canvas');
        const names = ['webgl', 'experimental-webgl', 'moz-webgl', 'webkit-3d'];
        let context = false;
        for (const i in names) {
            try {
                context = canvas.getContext(names[i]);
                if (context && typeof context.getParameter === 'function') {
                    return true; //WebGL is enabled
                }
            } catch (e) {
                console.error('Error in detecting WebGL on Browser', e);
            }
        }
        return false; //WebGL is supported, but disabled
    }
    return false; //WebGL not supported
}

//Detect ff browser other than mac
function detectFF() {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.userAgent) {
        if (window.navigator.userAgent.indexOf('Firefox') > -1 && window.navigator.platform && navigator.platform.toUpperCase().indexOf('MAC') < 0) {
            return true;
        }
    }
    return false;
}

//Utility funciton to check if the device is mobile or not
const isMobileDevice = () => (typeof window !== 'undefined' && (window.innerWidth <= 600));

function smoothScroll(topOffset, element) {
    if (event) {
        event.preventDefault();
    }
    const targetPosition = topOffset;
    // const startPosition = window.pageYOffset;
    // const distance = targetPosition - startPosition;
    const duration = 1000;
    let start = null;
    window.requestAnimationFrame(step);
    function step(timestamp) {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        window.scrollTo(0, targetPosition);
        if (progress < duration) window.requestAnimationFrame(step);
        else {
            if (element) {
                element.tabIndex = 0;
                element.style.outline = 'none';
                element.focus();
                element.tabIndex = -1;
            }
        }
    }

}

const debounce = (fn, time) => {
    let timeout;

    return function () {
        const functionCall = () => fn.apply(this, arguments);

        clearTimeout(timeout);
        timeout = setTimeout(functionCall, time);
    };
};

/* ******************************
 * Generate Phone number Format
 * ****************************** */
const generatePhoneNumberFormat = (phoneNumber) => {
    try {
        if (phoneNumber === undefined || phoneNumber === null) {
            return null;
        }
        let constructFormat = (` ${phoneNumber}`).replace(/\D/g, '');
        constructFormat = constructFormat.length > 10 ? constructFormat.substring(0, 10) : constructFormat;
        const match = constructFormat.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return `(${(match[1])}) ${(match[2])}-${(match[3])}`;
        }
        else {
            return phoneNumber.match(/.{1,3}/g).join('-');
        }

    } catch {
        return phoneNumber;
    }
};

const isValidPhoneNumber = (phoneNumber) => {
    if (!/^(?!\s*$).+/.test(phoneNumber)) {
        return 'Required';
    }
    return phoneNumber && !/^[(]?[2-9]{1}[0-9]{2}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4}$/.test(phoneNumber) ? 'Invalid phone number' : undefined;
};

export {
    smoothScroll,
    detectIE,
    isMobileDevice,
    debounce,
    detectWebGL,
    detectFF,
    generatePhoneNumberFormat,
    isValidPhoneNumber
};