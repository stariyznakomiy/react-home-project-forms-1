import { FIELDS_NAMES } from '../constants';
import { validateEmail, validatePassword, validatePasswordRepeat } from '../utils';

export const validateForm = (state) => {
    const { email, password, passwordRepeat } = state;

    const errors = {
        email: validateEmail(email),
        password: validatePassword(password),
        passwordRepeat: validatePasswordRepeat(passwordRepeat, password),
    };

    const isFormValid =
        Object.values(errors).every((error) => error === '') && email && password && passwordRepeat;

    return {
        ...state,
        errors,
        isFormValid,
    };
};
