/**
 * Custom ESLint plugin for project-specific rules
 */

module.exports = {
    rules: {
        'no-static-image-imports': require('./no-static-image-imports'),
    },
};
