import AsyncStorage from "@react-native-async-storage/async-storage";

export const setItem = async (Keyboard, value) => {
    await AsyncStorage.setItem(Keyboard, JSON.stringify(value));
};

export const getItem = async (key) => {
    const data = await AsyncStorage.getItem(key);

    return data ? JSON.parse(data) : null;
};

export const removeItem = async (key) => {
    await AsyncStorage.removeItem(key);
};