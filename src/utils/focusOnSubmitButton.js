export const focusOnSubmitButton = (getState, submitButtonRef, target) => {
    setTimeout(() => {
        const state = getState();
        const passwordsMatch = state.password === target.value && target.value.length > 0;

        if (passwordsMatch && submitButtonRef.current) {
            setTimeout(() => {
                submitButtonRef.current.focus();
            }, 50);
        }
    }, 10);
};
