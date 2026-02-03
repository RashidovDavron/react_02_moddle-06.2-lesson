import { LOGIN, LOGOUT, ADD_NEW_TASK, REMOVE_NEW_TASK, ADD_CATEGORY, ADD_DISH, UPDATE_TASK } from "../types";
import store from "../store";

export const login = () => store.dispatch({ type: LOGIN });
export const logout = () => store.dispatch({ type: LOGOUT });

// oldingi actionlar
export const addNewTask = (value) => store.dispatch({ type: ADD_NEW_TASK, payload: value });
export const removeTask = (id) => store.dispatch({ type: REMOVE_NEW_TASK, payload: id });
export const addCategory = (name) => store.dispatch({ type: ADD_CATEGORY, payload: name });
export const addDish = (dish) => store.dispatch({ type: ADD_DISH, payload: dish });



