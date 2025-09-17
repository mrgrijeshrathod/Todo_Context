import { useContext,useReducer } from "react"
import TodoContext from "../context/TodoContext"

const ListItem = ({ todo }) => {
    const {dispatch}=useContext(TodoContext)

    const handleRemove=(id)=>{
        dispatch({
            type:'REMOVE_TODO',
            payload:id
        })

    }
    return (
        <li className="my-2 border border-gray-300 px-4 py-6 bg-red-100 rounded-md">
            <div className="flex items-center justify-between">
                <span>
                    <p className="text-xs text-gray-400 my-2.5">id : {todo.id}</p>
                    <h1 className="text-xl font-bold">{todo.text}</h1>
                </span>

                <span>
                    <button onClick={()=>dispatch({type:"EDIT_TODO",payload:todo})} className="bg-yellow-500 hover:bg-yellow-600 cursor-pointer py-1 px-2 rounded-md mx-1 text-white font-semibold">Edit</button>
                    <button onClick={(id)=>handleRemove(todo.id)} className="bg-red-500 hover:bg-red-600 cursor-pointer py-1 px-2 rounded-md text-white font-semibold">Delete</button>
                </span>
            </div>

        </li>
    )
}


export default ListItem