import { LOGIN, LOGOUT } from "../types";

const initialStore = {
    isLogin: false,
};

const authReducer = (state = initialStore, action) => {
    switch (action.type) {
        case LOGIN:
            return { ...state, isLogin: true };

        case LOGOUT:
            return { ...state, isLogin: false };

        default:
            return state;
    }
};

export default authReducer;
