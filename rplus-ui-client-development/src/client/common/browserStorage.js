import Cookies from 'universal-cookie';
const COOKIES = new Cookies();

const isBrowserStorage = () => {
    return (typeof (Storage) !== "undefined" && typeof window !== 'undefined') && typeof sessionStorage !== 'undefined';
}

const getSessionStorage = (key) => {
    if (isBrowserStorage()) {
        return sessionStorage?.getItem(key);
    } else {
        return COOKIES.get(key);
    }
}

const setSessionStorage = (key, value) => {
    if (isBrowserStorage()) {
        sessionStorage?.setItem(key, value);
    } else {
        COOKIES.set(key, value);
    }
}


const setCookie = (key, value) => {
    COOKIES.set(key, value);
}

const getCookie = (key) => {
    return COOKIES.get(key);
}

export{
    getSessionStorage,
    setSessionStorage,
    setCookie,
    getCookie
}