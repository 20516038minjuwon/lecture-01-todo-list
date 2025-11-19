import {useState} from "react";

function App() {
    const todo =useState("");


    return <div>
        <h1>My ToDo</h1>
        <form>
            <input placeholder={"Write your to do ..."} />
            <button>Add To Do</button>
        </form>
    </div>
}

export default App
