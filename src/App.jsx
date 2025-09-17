import { useState } from "react"
import Footer from "./components/Footer"
import Form from "./components/Form"
import ListGroup from "./components/ListGroup"
import Navbar from "./components/Navbar"
import {TodoProvider} from "./context/TodoContext"

const App = () => {

  



  return (
    <TodoProvider>
      <Navbar />
      <div className={"min-h-screen p-8 bg-green-100"}>
        <h1 className="text-center my-4 text-2xl text-gray-600 font-bold">Todo-app</h1>
        <Form />
        <ListGroup  />
      </div>
      <Footer />
    </TodoProvider>
  )
}


export default App