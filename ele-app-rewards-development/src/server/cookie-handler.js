let singleTonInstance = null;

export class CookieHandler {
  constructor () {
    if(!singleTonInstance) {
      this.cookieObject = {};
      singleTonInstance = this;
    }
    return singleTonInstance;
  }

  setCookieObject (obj) {
    return Object.assign(this.cookieObject, obj);
  }

  getCookieObject () {
    return this.cookieObject;
  }
}