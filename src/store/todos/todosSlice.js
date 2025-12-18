import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    items: [],
    nextId: 1,
    filter: 'all',
};

const todosSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const newTodo = {
                id: state.nextId,
                title: action.payload.trim(),
                completed: false,
            };
            state.items.push(newTodo);
            state.nextId += 1;
        },
        toggleTodo: (state, action) => {
            const todo = state.items.find((todo) => todo.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
        deleteTodo: (state, action) => {
            state.items = state.items.filter((todo) => todo.id !== action.payload);
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
    },
});

export const {addTodo, toggleTodo, deleteTodo, setFilter} = todosSlice.actions;

export const selectAllTodos = (state) => state.todos.items;
export const selectFilter = (state) => state.todos.filter;
export const selectFilteredTodos = (state) => {
    const {items, filter} = state.todos;
    switch (filter) {
        case 'active':
            return items.filter((todo) => !todo.completed);
        case 'completed':
            return items.filter((todo) => todo.completed);
        default:
            return items;
    }
};
export const selectActiveCount = (state) =>
    state.todos.items.filter((todo) => !todo.completed).length;
export const selectCompletedCount = (state) =>
    state.todos.items.filter((todo) => todo.completed).length;
export const selectTotalCount = (state) => state.todos.items.length;

export default todosSlice.reducer;