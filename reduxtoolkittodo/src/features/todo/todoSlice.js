import { createSlice, nanoid } from "@reduxjs/toolkit";
// nanoid genarate uniq id

const initialState=
{
    todos: [
    { id: 1, text: "Hello world" },
  ]
}

// 2) createing a Slice
export const todoSlice = createSlice({
    name: 'todo',
   initialState,

    // now creating the reducers
    reducers :{
        // addtodo is my property
        // action nunchi id vasthundi
        addTodo: (state, action)=>{
            const todo ={
            id: nanoid(),
            text:action.payload
            }
            // now updating the value inside the state
            state.todos.push(todo)
        },
        // action lo adaithe data pass avthundo adi vasthadi
        removeTodo : (state, action)=>{
                  state.todos = state.todos.filter((todo)=> todo.
                id !==action.payload)
        }
    }
})

export const {addTodo, removeTodo}= todoSlice.actions

export default todoSlice.reducer