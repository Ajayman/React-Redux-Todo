import { createSlice } from "@reduxjs/toolkit";
type Todo = {
    id: string;
    text: string;
}   
const initialState: {todos: Todo[]}  = {
    todos: []
}

export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers:  {
        addTodo: (state, action) => {
            state.todos.push({id: Math.random().toString(), text: action.payload});
        }
    }
});

export const {addTodo} = todoSlice.actions;
// export default todoSlice.reducer;