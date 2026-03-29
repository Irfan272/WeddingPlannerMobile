import { loginService, registerService } from "../lib/AuthService";
import * as Storage from "../utils/SecureStorage";

export const login = (email, password, remember) => {
    return async (dispatch) => {
        try {
            dispatch({ type: "AUTH_LOADING"});

            const response = await loginService(email,password);

            if(remember){
                await Storage.setItem("auth", response);
            }

            dispatch({
                type: "LOGIN_SUCCESS",
                payload: response
            });
        } catch (error){
            dispatch({
                type: "AUTH_ERROR",
                payload: error.message
            });
        }
    };
};

export const register = (data) => {
    return async (dispatch) => {
        try{
            dispatch({ type: "AUTH_LOADING"});
            const user = await registerService(data);

            dispatch({
                type: "REGISTER_SUCCESS",
                payload: user
            });
        }catch(error){
            dispatch({
                type: "AUTH_ERROR",
                payload: error.message
            })
        }
    }
}

export const logout = () => {
    return async (dispatch) => {
        await Storage.removeItem("auth");
        dispatch({type: "LOGOUT"});
    };
};

export const checkLogin = () => {
    return async (dispatch) => {
        const data = await Storage.getItem("auth");

        if (data) {
            dispatch ({
                type: "LOGIN_SUCCESS",
                payload: data
            });
        }
    };
};