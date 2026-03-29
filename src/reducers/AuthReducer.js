const initialState = {
    user: null,
    token: null,
    loading: false,
    error: null,
};

export default function AuthReducer(state = initialState, action){
    switch(action.type){
        case "AUTH_LOADING":
            return {...state, loading: true, error: null};

        case "LOGIN_SUCCESS":
            return {
                ...state,
                loading: false,
                user: action.payload.user,
                token: action.payload.token,
            };
        
            case "REGISTER_SUCCESS":
                return {...state, loading:false};
            
        case "AUTH_ERROR":
            return {...state, loading: false, error: action.payload};
        
        case "LOGOUT": 
            return initialState;

        default: 
            return state;

        
    }
}