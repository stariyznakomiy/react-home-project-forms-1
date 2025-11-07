import { FIELDS_NAMES } from './constants';
import { sendData, validateFieldAndGetNewState, focusOnSubmitButton } from './utils';
import { useState, useRef } from 'react';
import styles from './App.module.css';

const initialState = {
    email: '',
    password: '',
    passwordRepeat: '',
    errors: {
        email: '',
        password: '',
        passwordRepeat: '',
    },
    isFormValid: false,
};

const useStore = () => {
    const [state, setState] = useState(initialState);

    return {
        getState: () => state,
        updateState: (fieldName, newValue, checkValidate = false) => {
            setState((prevState) => {
                if (checkValidate) {
                    return validateFieldAndGetNewState(fieldName, newValue, prevState);
                }

                return {
                    ...prevState,
                    [fieldName]: newValue,
                };
            });
        },
    };
};

export const App = () => {
    const { getState, updateState } = useStore();
    const submitButtonRef = useRef(null);

    const onSubmit = (event) => {
        event.preventDefault();
        const state = getState();
        if (state.isFormValid) {
            const { email, password } = state;
            sendData({ email, password });
        }
    };

    const onChange = ({ target }) => {
        if (target.name === FIELDS_NAMES.PASSWORD_REPEAT) {
            updateState(target.name, target.value, true);
            focusOnSubmitButton(getState, submitButtonRef, target);
        } else {
            updateState(target.name, target.value);
        }
    };

    const onBlur = ({ target }) => {
        updateState(target.name, target.value, true);
    };

    const { email, password, passwordRepeat, errors, isFormValid } = getState();

    return (
        <div className={styles.app}>
            <form onSubmit={onSubmit} className={styles.form}>
                <div className={styles['input-wrapper']}>
                    <input
                        type="email"
                        name={FIELDS_NAMES.EMAIL}
                        value={email}
                        placeholder="Почта"
                        onChange={onChange}
                        onBlur={onBlur}
                        className={styles.input}
                    />
                    {errors.email && <span className={styles.error}>{errors.email}</span>}
                </div>
                <div className={styles['input-wrapper']}>
                    <input
                        type="password"
                        name={FIELDS_NAMES.PASSWORD}
                        value={password}
                        placeholder="Пароль"
                        onChange={onChange}
                        onBlur={onBlur}
                        className={styles.input}
                    />
                    {errors.password && <span className={styles.error}>{errors.password}</span>}
                </div>
                <div className={styles['input-wrapper']}>
                    <input
                        type="password"
                        name={FIELDS_NAMES.PASSWORD_REPEAT}
                        value={passwordRepeat}
                        placeholder="Повторите пароль"
                        onChange={onChange}
                        className={styles.input}
                    />
                    {errors.passwordRepeat && (
                        <span className={styles.error}>{errors.passwordRepeat}</span>
                    )}
                </div>
                <button
                    type="submit"
                    disabled={!isFormValid}
                    ref={submitButtonRef}
                    className={styles.button}
                >
                    Зарегистрироваться
                </button>
            </form>
        </div>
    );
};
