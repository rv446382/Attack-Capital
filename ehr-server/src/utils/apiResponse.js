exports.apiSuccess = (data, message = 'OK') => ({ success: true, message, data });
exports.apiError = (message = 'Error', status = 400) => ({ success: false, message, status });
