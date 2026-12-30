 import React, { useState } from 'react'
 import { addTodo,deleteTodo ,editTodo} from './todoSlice'
import { useDispatch, useSelector } from 'react-redux'
 function App() {
  const [input,setInput]= useState("")
  const dispatch = useDispatch()
  const todos = useSelector((state)=>state.todos.todos)
   return (
     <div>
       <input type="text" 
       placeholder='enter your todo'
       value={input}
       onChange={(e)=>setInput(e.target.value)}
       />
       <button onClick={()=>{
         if(input.trim() !==""){
            dispatch(addTodo(input))
            setInput("")
         }
       }}>Add</button>

       {todos.map((todo,index)=>(
        <div>
          <h2>{todo}</h2>
          <button onClick={()=>dispatch(deleteTodo(index))}>delete</button>
           <button onClick={()=>dispatch(editTodo({index, setInput:input}))}>edit</button>
          </div>
       ))}

    
     </div>
   )
 }
 
 export default App
 