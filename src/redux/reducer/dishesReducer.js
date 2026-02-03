import { ADD_CATEGORY, ADD_DISH } from "../types";

const initialStore = {
    categories: [],
    dishes: [],
};

const dishesReducer = (state = initialStore, action) => {
    switch (action.type) {
        case ADD_CATEGORY:
            return {
                ...state,
                categories: [...state.categories, action.payload],
            };

        case ADD_DISH:
            return {
                ...state,
                dishes: [...state.dishes, action.payload],
            };

        default:
            return state;
    }
};

export default dishesReducer;