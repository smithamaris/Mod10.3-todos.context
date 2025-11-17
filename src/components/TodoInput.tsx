import { useContext, useState } from "react";
import { TodosContext } from "../context/TodosContext"; 

function TodoInput() {
  
    const todosContext = useContext(TodosContext)
  const [text, setText] = useState("")

  if (!todosContext) return null;

  function handleSubmit() {
    if (text.trim() === "") return;
    todosContext.addTodo(text);

    console.log(text);
    
    setText(""); // clear input
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={text} 
      onChange={e => setText(e.target.value)} 
      placeholder="What needs to be done?" />
      <button type="submit">Add Todo</button>
    </form>
  );
}
export default TodoInput;