export default class Utilities {
    constructor() {
    }

    isValidEmailFormat = (emailID) => {
        const regexExp = /^[A-Z0-9._-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
        return regexExp.test(emailID);
    }

    generateAPIResponse = (result, filteredResult) => {
        return {
            success: result.success || true,
            code: result.code || 200,
            message: result.msg || result.message || '',
            ...filteredResult
        }
    }

    generateAPIError = (error, message) => {
        return {
            success: false,
            code: error.code || error.statusCode || 500,
            message: message
        }
    }

    getValidDateFormat = (input) => {
        let returnValue = input.split('/').join('-');
        return returnValue;
    }

    /* ****************************************************
    * REMOVE THE HYPEN(-) AND ADD SLASH(/) IN THE DATE
    * *************************************************** */
    resetDateFormat = (input) => {
        let returnValue = input.split('-').join('/');
        return returnValue;
    }

    dateFormatMMDDYYYY = (datePickerDate) => {
        return [(datePickerDate.getMonth() <= 8 ? ('0' + (datePickerDate.getMonth() + 1)) : (datePickerDate.getMonth() + 1))
            + '/' + (datePickerDate.getDate() <= 9 ? ('0' + datePickerDate.getDate()) : (datePickerDate.getDate()))
            + '/' + datePickerDate.getFullYear()].toString();
    }

    dateFormatMMDDYY = (datePickerDate) => {
        const options = { year: '2-digit', month: '2-digit', day: '2-digit'};

        return datePickerDate.toLocaleDateString("en-US", options);
    }

    dateFormatMMDDYYYYHypen = (datePickerDate) => {
        return [(datePickerDate.getMonth() <= 8 ? ('0' + (datePickerDate.getMonth() + 1)) : (datePickerDate.getMonth() + 1))
            + '-' + (datePickerDate.getDate() <= 9 ? ('0' + datePickerDate.getDate()) : (datePickerDate.getDate()))
            + '-' + datePickerDate.getFullYear()].toString();
    }

    /* ****************************************************
    * GET MONTH AND YEAR DETAILS FOR LAST ONE YEAR
    * *************************************************** */
    lastTwelveMonthsList = (numberofyears) => {
        let viewMonths = [];
        const totalMonths = numberofyears * 12;
        let currentMonthValue = 0;
        while (currentMonthValue < totalMonths) {
            let currentDate = new Date();
            currentDate.setDate(1);
            currentDate.setMonth(currentDate.getMonth() - currentMonthValue);
            let month = currentDate.toLocaleDateString('en-us', { month: 'long' });
            let year = currentDate.getFullYear();
            viewMonths.push(`${month} ${year}`);
            currentMonthValue++;
        }
        return viewMonths;
    }
}
