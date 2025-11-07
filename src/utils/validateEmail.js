import { ERROR_MESSAGES, EMAIL_REGEX } from '../constants';

export const validateEmail = (email) => {
    if (!email) return ERROR_MESSAGES.REQUIRED;
    if (!EMAIL_REGEX.test(email)) return ERROR_MESSAGES.INVALID_EMAIL;
    return '';
};
