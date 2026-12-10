
import root from 'window-or-global';

const isPlatformWindows = () => { 
    if(root && root.window && window.navigator.platform){
        const objPlatform = root && root.window && window.navigator.platform;
        return (objPlatform.indexOf('Win') !== -1);
    }
}

const appendStringInAriaLabel = () => {
    return isPlatformWindows() ? 'Clickable Link' : '';
}

export const GetPlatform = {
    appendStringInAriaLabel
}
