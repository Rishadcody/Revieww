import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
     name:"todo",
     initialState:{
        todos:[]
     },
     reducers:{
        addTodo:(state,action)=>{
             state.todos.push(action.payload)
        },
        deleteTodo:(state,action)=>{
             state.todos = state.todos.filter(
                (todo,index)=> index !== action.payload
             )
        },
        editTodo:(state,action)=>{
         state.todos[action.payload.index] = action.payload.value
            
        }
        
        
     }
})

export const {addTodo,deleteTodo,editTodo} = todoSlice.actions
export default todoSlice.reducer