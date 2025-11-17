import { useContext } from "react";
import { TodosContext } from "../context/TodosContext";
import { FilterContext } from "../context/FilterContext";
import TodoItem from "./TodoItem";


function TodosList() {
    const todosContext = useContext(TodosContext);
    const filterContext = useContext(FilterContext);


if (!todosContext || !filterContext) {
    return <div>No Todos yet! Add one above.</div>;
  }

  const { todos } = todosContext;
  const { filter } = filterContext;

  // Only show filtered todos
  const filtered = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const anyCompleted = todos.some(todo => todo.completed);



    return (
    <div>
      <ul>
        {filtered.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
      {anyCompleted && (
        <button onClick={todosContext.clearCompleted}>
          Clear Completed
        </button>
      )}
    </div>
  );
}

export default TodosList;