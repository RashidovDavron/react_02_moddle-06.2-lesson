import { ADD_NEW_TASK, REMOVE_NEW_TASK, UPDATE_TASK } from "../types";

const initialStore = {
    tasks: [
        {
            id: 1,
            name: "Abdulaziz Ochilov",
            telefon: "+998 97 888 10 27",
            rol: "admin",
            taom: "Osh",
            narx: 20000,
            soni: 2,
            izoh: "Lorem ipsum",
            status: true,
        },

        {
            id: 2,
            name: "Ergashev Islom",
            telefon: "+998 97 888 12 35",
            rol: "yetkazuvchi",
            taom: "Osh",
            narx: 20000,
            soni: 1,
            izoh: "",
            status: true,
        },

        {
            id: 3,
            name: "Samidullayev Bahodir",
            telefon: "+998 93 234 10 23",
            rol: "foydalanuvchi",
            taom: "Manti",
            narx: 5000,
            soni: 10,
            izoh: "",
            status: true,
        },

        {
            id: 4,
            name: "To’ramurodov Shoislom",
            telefon: "+998 90 375 67 15",
            rol: "foydalanuvchi",
            taom: "Big Lavash ",
            narx: 24000,
            soni: 3,
            izoh: "", status: true,
        },
    ],

};

const todosReducer = (state = initialStore, action) => {
    switch (action.type) {

        case ADD_NEW_TASK:
            return {
                ...state,
                tasks: [...state.tasks, action.payload],
            };

        case REMOVE_NEW_TASK:
            return {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.payload),
            };

        case UPDATE_TASK:
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === action.payload.id
                        ? { ...task, ...action.payload }
                        : task
                ),
            };

        default:
            return state;
    }
};

export default todosReducer;