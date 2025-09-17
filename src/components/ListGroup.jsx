import TodoContext from "../context/TodoContext"
import ListItem from "./ListItem"
import {useContext} from "react"

const ListGroup = () => {
    const {  removeTodo, editTodo }
=useContext(TodoContext)
const {todos} =useContext(TodoContext)
    return (
        <ul className="my-4">
            {
                todos.map(todo => {
                    return <ListItem key={todo.id} todo={todo} />
                })
            }
        </ul>
    )
}

export default ListGroup