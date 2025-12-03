// import React, { useState } from 'react'
// import {useDispatch} from 'react-redux'
// import {addTodo} from "../features/todo/todoSlice"

// function AddTodo() {
//     const [input, setInput] = useState('');
//     const dispatch = useDispatch();
//     // console.log(input)

//     const addTodoHandler =(e)=>{
//        e.preventDefault();
//        dispatch(addTodo(input))
//        setInput('')
//     }
//   return (
//     <form onSubmit={addTodoHandler}>
//         <input type="text" placeholder='Enter a Todo' value={input} onChange={(e)=>setInput(e.target.value)}/>
//         <button type='submit'>AddTodo</button>
//     </form>
//   )
// }

// export default AddTodo


import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import {addTodo} from "../features/todo/todoSlice"

function AddTodo() {
    const [input, setInput] = useState('');
    const dispatch = useDispatch();

    const addTodoHandler =(e)=>{
       e.preventDefault();
       dispatch(addTodo(input))
       setInput('')
    }

    return (
      <form 
        onSubmit={addTodoHandler} 
        className="d-flex gap-2 align-items-center p-2"
      >
        <input 
          type="text" 
          placeholder="Enter a Todo"
          value={input} 
          onChange={(e)=>setInput(e.target.value)}
          className="form-control"
        />

        <button 
          type="submit" 
          className="btn btn-primary"
        >
          AddTodo
        </button>
      </form>
    )
}

export default AddTodo
