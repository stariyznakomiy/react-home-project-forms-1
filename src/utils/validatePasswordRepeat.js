import { ERROR_MESSAGES } from '../constants';

export const validatePasswordRepeat = (passwordRepeat, password) => {
    if (!passwordRepeat) return ERROR_MESSAGES.REQUIRED;
    if (passwordRepeat !== password) return ERROR_MESSAGES.PASSWORDS_NOT_MATCH;
    return '';
};
