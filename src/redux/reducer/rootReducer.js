import { combineReducers } from "redux";
import authReducer from "./authReducer";
import todosReducer from "./todosReducer";
import dishesReducer from "./dishesReducer";


const rootReduser = combineReducers({
    auth: authReducer,
    todos: todosReducer,
    dishes: dishesReducer
})

export default rootReduser;