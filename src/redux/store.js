import { createStore } from "redux";
import rootReduser from "./reducer/rootReducer";

const store = createStore(rootReduser);
console.log(store);
const dispatch = store.dispatch;

export { dispatch };
export default store;
