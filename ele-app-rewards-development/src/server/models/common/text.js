'use strict';

import i18n from './i18n';

function isEmpty (value) {
  return value === null || typeof value === 'undefined';
}

function isEmptyString (text) {
  return text === null || typeof text !== 'string' || text.length < 1 || text.trim().length < 1;
}

function strOk (item) {
  return item !== null && typeof item === 'string' && item.length > 0;
}

function isEmptyNumber (n) {
  return n === null || typeof n !== 'number' || isNaN(n);
}

function isPositiveNumber (n) {
  return typeof n === 'number' && n && n > 0;
}

function trim (text) {
  if (text && typeof text === 'string') {
    return text.trim();
  }
  return text;
}

function replaceChar (str, index, c) {
  return str.substr(0, index) + c + str.substr(index + c.length);
}

function round (n) {
  if (n !== null && typeof n === 'number') {
    return +n.toFixed(2);
  }
  return n;
}

function formatPrice (value, locale, addSymbol) {
  const config = i18n.getConfig(locale);
  let price = 0;
  if (typeof value === 'number') {
    price = value;
  }
  let text = price.toFixed(2);
  const i = text.indexOf('.');
  if (i < 0) {
    return text;
  } else {
    if (config.currency.decimal !== '.') {
      text = replaceChar(text, i, config.currency.decimal);
    }
    if (i > 3) {
      // TODO: inject separator
    }
    if (addSymbol === true) {
      if (config.currency.prefix === true) {
        text = config.currency.symbol + text;
      } else {
        text = `${text} ${config.currency.symbol}`;
      }
    }
  }
  return text;
}

function toPrice (item) {
  if (item !== null && typeof item === 'number') {
    return item.toFixed(2);
  }
  return item;
}

function isTrue (item) {
  return item === true || (typeof item === 'string' && (item === 'true' || item === '1')) || (typeof item === 'number' && item > 0);
}

function toInt (text) {
  if (!isEmpty(text)) {
    try {
      const i = parseInt(text);
      if (!isNaN(i)) {
        return i;
      }
    } catch (e) {
      console.error(e);
    }
  }
  return 0;
}

function createProdDocKey (storeId, locale, catalogId, catGroupId, partNumber) {
  // StaplesCACAS/en-CA/2-CA/BI244384_1/509633
  if (isEmpty(storeId) || isEmptyString(locale) || isEmpty(catalogId) || isEmpty(catGroupId) || isEmptyString(partNumber)) {
    return null;
  } else {
    return `${storeId}/${locale}/${catalogId}/${catGroupId}/${partNumber}`;
  }
}

function cosherize (text) {
  let name = '';
  if (!isEmptyString(text)) {
    for (let i = 0; i < text.length; i++) {
      const c = text.charAt(i);
      if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')) {
        name = name + c;
      } else if (name.length > 0 && name.charAt(name.length - 1) != '-') {
        name = `${name}-`;
      }
    }
    while (name && name.length > 0 && name.charAt(name.length - 1) === '-') {
      name = name.substring(0, name.length - 1);
    }
  } else {
    name = 'abc';
  }
  return name;
}

function htmlEncode (text) {
  const output = [];
  let token = null;
  if (text && typeof text === 'string') {
    for (let i = 0; i < text.length; i++) {
      const c = text[i].charCodeAt();
      if (c < 65 || c > 127 || (c > 90 && c < 97)) {
        token = `&#${c};`;
      } else {
        token = text[i];
      }
      output.push(token);
    }
  }
  return output.join('');
}

function isEmptyObject (obj) {

  return (Object.keys(obj).length < 1);
}

function capitalize (str) {
  return str.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

function stripQuotes (text) {

  return ( !isEmptyString(text) ? text.replace(/['"]+/g, '') : '');
}

function truncate (str, n, useWordBoundary, sep) {
  const isTooLong = str.length > n;
  let s_ = isTooLong ? str.substr(0, n) : str;
  s_ = (useWordBoundary && isTooLong) ? s_.substr(0, s_.lastIndexOf(' ')).replace(/,$/, '') : s_;

  return isTooLong ? s_ + sep : s_;
}


function stripHtmlTags (s) {

  return s.replace(/<.+?>/g, '');

}

function convertToPercent (savings, finalPrice) {
  if (isEmptyNumber(savings) || isEmptyNumber(finalPrice)) {
    return null;
  } else {
    const savingPercent = round((savings/finalPrice)*100);
    return `${parseInt(savingPercent, 10)}%`;
  }
}

function getFirst (array) {
  if (array && array.length > 0) {
    const item = array[0];
    if (!isEmpty(item)) {
      return item;
    }
  }
  return null;
}

export default {
  convertToPercent,
  isEmpty,
  isEmptyString,
  strOk,
  isEmptyNumber,
  isPositiveNumber,
  toInt,
  trim,
  round,
  formatPrice,
  toPrice,
  isTrue,
  createProdDocKey,
  cosherize,
  htmlEncode,
  isEmptyObject,
  capitalize,
  stripQuotes,
  truncate,
  stripHtmlTags,
  getFirst
};
