import { useContext, useEffect, useState,useReducer } from "react"
import TodoContext from "../context/TodoContext"

const Form = () => {

    const {dispatch,edit  }=useContext(TodoContext)

    const [text, setText] = useState("")


    const handleSubmit = (e) => {
        e.preventDefault()


 dispatch({
    type:'ADD_TODO',
    payload:{id:crypto.randomUUID(),text}

})
       

        setText("")
    }

    useEffect(() => {
       setText(edit.todo.text)
    }, [edit])


    return (
        <form  onSubmit={(e) => handleSubmit(e)}>
            <input value={text} onChange={(e) => setText(e.target.value)} type="text"  className="border border-gray-500 w-full rounded-md p-2" placeholder="Enter Your Task" />
            <button className="bg-red-400 hover:bg-red-600 py-2 px-4  text-white font-semibold w-full rounded-md my-4" >Save</button>
        </form>
    )
}

export default Form