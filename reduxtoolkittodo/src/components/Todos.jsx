// import { useDispatch, useSelector } from "react-redux";

// import { removeTodo } from '../features/todo/todoSlice'

// function Todos() {
//    const todos=  useSelector(state =>state.todo.todos)
//    const dispatch  = useDispatch();
//   return (
//     <>
//     {
//         todos.map((todo)=>{
//             return (
//                 <li key={todo.id}>
//                 {todo.text}
//                 <button onClick={()=>dispatch(removeTodo(todo.id))}>X</button>
//                 </li>
//             )
//         })
//     }
//     </>
//   )
// }

// export default Todos
import { useDispatch, useSelector } from "react-redux";

import { removeTodo } from '../features/todo/todoSlice'

function Todos() {
   const todos = useSelector(state => state.todo.todos)
   const dispatch  = useDispatch();

  return (
    <>
      <ul className="list-group my-3">

        {todos.map((todo) => {
          return (
            <li 
              key={todo.id} 
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {todo.text}

              <button 
                className="btn btn-danger btn-sm"
                onClick={() => dispatch(removeTodo(todo.id))}
              >
                X
              </button>
            </li>
          )
        })}

      </ul>
    </>
  )
}

export default Todos
