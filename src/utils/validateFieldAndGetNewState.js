import { FIELDS_NAMES } from '../constants';
import { validateEmail, validatePassword, validatePasswordRepeat } from '.';

export const validateFieldAndGetNewState = (fieldName, newValue, prevState) => {
    let error = '';

    switch (fieldName) {
        case FIELDS_NAMES.EMAIL:
            error = validateEmail(newValue);
            break;
        case FIELDS_NAMES.PASSWORD:
            error = validatePassword(newValue);
            break;
        case FIELDS_NAMES.PASSWORD_REPEAT:
            error = validatePasswordRepeat(newValue, prevState.password);
            break;
        default:
            break;
    }

    const errors = {
        ...prevState.errors,
        [fieldName]: error,
    };

    const tempState = {
        ...prevState,
        [fieldName]: newValue,
        errors,
    };

    const isFormValid =
        Object.values(errors).every((error) => error === '') &&
        tempState.email &&
        tempState.password &&
        tempState.passwordRepeat;

    return {
        ...tempState,
        isFormValid,
    };
};
