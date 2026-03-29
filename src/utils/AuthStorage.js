import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  USER_SESSION: "userSession",
  REMEMBERED_EMAIL: "rememberedEmail",
  ONBOARDING_DONE: "onboardingDone",
};

// Simpan session setelah login
export const saveSession = async (session) => {
  try {
    await AsyncStorage.setItem(KEYS.USER_SESSION, JSON.stringify(session));
  } catch (e) {
    console.error("saveSession error:", e);
  }
};

// Ambil session yang tersimpan
export const getSession = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.USER_SESSION);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.error("getSession error:", e);
    return null;
  }
};

// Hapus session saat logout
export const clearSession = async () => {
  try {
    await AsyncStorage.multiRemove([KEYS.USER_SESSION]);
  } catch (e) {
    console.error("clearSession error:", e);
  }
};

// Simpan email "Remember Me"
export const saveRememberedEmail = async (email) => {
  try {
    await AsyncStorage.setItem(KEYS.REMEMBERED_EMAIL, email);
  } catch (e) {
    console.error("saveRememberedEmail error:", e);
  }
};

// Ambil email yang diingat
export const getRememberedEmail = async () => {
  try {
    return await AsyncStorage.getItem(KEYS.REMEMBERED_EMAIL);
  } catch (e) {
    console.error("getRememberedEmail error:", e);
    return null;
  }
};

// Hapus email yang diingat
export const clearRememberedEmail = async () => {
  try {
    await AsyncStorage.removeItem(KEYS.REMEMBERED_EMAIL);
  } catch (e) {
    console.error("clearRememberedEmail error:", e);
  }
};

// Tandai onboarding sudah dilakukan
export const setOnboardingDone = async () => {
  try {
    await AsyncStorage.setItem(KEYS.ONBOARDING_DONE, "true");
  } catch (e) {
    console.error("setOnboardingDone error:", e);
  }
};

// Cek apakah onboarding sudah dilakukan
export const isOnboardingDone = async () => {
  try {
    const val = await AsyncStorage.getItem(KEYS.ONBOARDING_DONE);
    return val === "true";
  } catch (e) {
    return false;
  }
};