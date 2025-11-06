import { useState } from 'react';
import styles from './App.module.css';

const initialState = {
    email: '',
    password: '',
    passwordRepeat: '',
};

const useStore = () => {
    const [state, setState] = useState(initialState);

    return {
        getState: () => state,
        updateState: (fieldName, newValue) => {
            setState({ ...state, [fieldName]: newValue });
        },
    };
};

const sendData = (formData) => {
    console.log(formData);
};

export const App = () => {
    const { getState, updateState } = useStore();

    const onSubmit = (event) => {
        event.preventDefault();
        sendData(getState());
    };

    const { email, password, passwordRepeat } = getState();

    const onChange = ({ target }) => updateState(target.name, target.value);

    return (
        <div className={styles.app}>
            <form onSubmit={onSubmit}>
                <input
                    type="email"
                    name="email"
                    value={email}
                    placeholder="Почта"
                    onChange={onChange}
                />
                <input
                    type="password"
                    name="password"
                    value={password}
                    placeholder="Пароль"
                    onChange={onChange}
                />
                <input
                    type="password"
                    name="passwordRepeat"
                    value={passwordRepeat}
                    placeholder="Повторите пароль"
                    onChange={onChange}
                />
                <button type="submit">Зарегистрироваться</button>
            </form>
        </div>
    );
};
