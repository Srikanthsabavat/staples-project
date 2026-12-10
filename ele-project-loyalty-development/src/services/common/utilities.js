export default class Utilities {
    constructor() {
    }

    generateAPIResponse = (result, filteredResult) => ({
        success: result.success || true,
        code: result.code || 200,
        message: result.msg || result.message || '',
        ...filteredResult
    });

    generateAPIError = (error, message) => ({
        success: false,
        code: error.code || error.statusCode || 500,
        message: message
    });

    dateFormatMMDDYY = (datePickerDate) => {
        const options = { year: '2-digit', month: '2-digit', day: '2-digit' };

        return datePickerDate.toLocaleDateString('en-US', options);
    };
}
