import { ERROR_MESSAGES } from '../constants';

export const validatePassword = (password) => {
    if (!password) return ERROR_MESSAGES.REQUIRED;
    if (password.length <= 5) return ERROR_MESSAGES.PASSWORD_TOO_SHORT;
    return '';
};
