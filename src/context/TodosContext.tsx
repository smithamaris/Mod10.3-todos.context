import { createContext, useState, useEffect } from "react";

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
}


interface TodosContextType {
  todos: Todo[];
  addTodo: (text: string) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  editTodo: (id: string, newText: string) => void;
  clearCompleted: () => void;
}


const defaultTodos = [
  {
    id: "1",
    text: "Design landing page",
    completed: true,
  },
  {
    id: "2",
    text: "Set up CI/CD pipeline",
    completed: true,
  },
  {
    id: "3",
    text: "Fix login bug",
    completed: false,
  },
  {
    id: "4",
    text: "Write unit tests",
    completed: false,
  },
  {
    id: "5",
    text: "Deploy to staging",
    completed: false,
  },
];



// interface TodosContextType {
//     todos: Todo[];
//     addTodo: (text: string) => void;
//     deleteTodo: (id: string) => void;
//     toggleTodo: (id: string) => void;
//     editTodo: (id: string, newText: string) => void;
//     clearCompleted: () => void;
// }




export const TodosContext = createContext<TodosContextType | null>(null);


interface TodosProviderProps {
    children: React.ReactNode
}

export function TodosProvider({ children }: TodosProviderProps) {

  // Initialize todos from localStorage or use defaults
  const [todos, setTodos] = useState(() => {
    try {
        const saved = localStorage.getItem("todos");
        // Only parse if it exists AND is valid JSON
        if (saved) {
            const parsed = JSON.parse(saved);
            // Double-check: parsed should be an array
            if (Array.isArray(parsed)) return parsed as Todo[];
        }
    } catch (e) {
        // Ignore, fallback to defaults
    }
    return defaultTodos;
});

// Read stored todos from localstorage
    useEffect(() => {
      localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    // Actions
    function addTodo (text: string) {
      const newTodo: Todo = { id: Date.now().toString(), text, completed: false };
        setTodos(todos => [...todos, newTodo]);
      };

    function deleteTodo (id: string) {
      setTodos(todos => todos.filter(todo => todo.id !== id));
    };

    function toggleTodo(id: string) {
    setTodos(todos => todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }
    function editTodo(id: string, newText: string) {
    setTodos(todos => todos.map(todo => todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  }
    function clearCompleted() {
    setTodos(todos => todos.filter(todo => !todo.completed));
  }

  const value = {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo,
    editTodo,
    clearCompleted
  };

    // return (
    //     <TodosContext.Provider value={{todos, addTodo, deleteTodo, toggleTodo, editTodo, clearCompleted}}>
    //         {children}
    //     </TodosContext.Provider>
    

return (
    <TodosContext.Provider value={value}>
      {children}
    </TodosContext.Provider>
    );  

}