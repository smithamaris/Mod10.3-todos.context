import { useContext, useState } from "react";
import { TodosContext } from "../context/TodosContext";

function TodoItem({ todo }: { todo: Todo }) {
  const todosContext = useContext(TodosContext);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  if (!todosContext) return null;


  function handleEdit(e) {
    e.preventDefault();
    if (draft.trim()) {
      todosContext.editTodo(todo.id, draft.trim());
      setIsEditing(false);
    }
  }

//   const handleSave = () => {
//     todosContext.editTodo(todo.id, draft);
//     setIsEditing(false);
//   };

  return (
    <li
      style={{
        textDecoration: todo.completed ? "line-through" : "none",
        marginBottom: 8,
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => todosContext.toggleTodo(todo.id)}
        style={{ marginRight: 8 }}
      />
      {isEditing ? (
        
        <>
          <input
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSave()}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <span style={{ marginRight: 8 }}>{todo.text}</span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
      <button
        onClick={() => todosContext.deleteTodo(todo.id)}
        style={{ marginLeft: 8, color: "red" }}
      >
        Delete
      </button>
    </li>
  );
}

export default TodoItem;