import { useEffect } from 'react';
import debounce from 'lodash.debounce';

const useAutoSave = (formData, key) => {
    // create debounced save function
    const saveData = debounce(() => {
        localStorage.setItem(key, JSON.stringify(formData));
    }, 800);

    useEffect(() => {
        if (formData) saveData();
        return () => saveData.cancel(); // cleanup
    }, [formData, saveData]); // added saveData

};

export default useAutoSave;
