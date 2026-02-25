import { useEffect, useState } from "react";
import {
  getAllTodos,
  createTodo,
  deleteTodo,
  toggleTodoStatus,
} from "./services/todoService";
import VoiceButton from "./components/VoiceButton";


function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  // Load todos when app starts
  useEffect(() => {
    const savedTodos = getAllTodos();
    setTodos(savedTodos);
  }, []);

  // Add new todo
  const handleAddTodo = () => {
    try {
      const newTodo = createTodo(input);
      setTodos((prev) => [newTodo, ...prev]);
      setInput("");
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete todo
  const handleDelete = (id) => {
    const updated = deleteTodo(id);
    setTodos(updated);
  };

  // Toggle complete
  const handleToggle = (id) => {
    const updated = toggleTodoStatus(id);
    setTodos(updated);
  };

 return (
  <div className="app-container">
    <div className="todo-card">
      <h1 className="title">🎙️Ashawa Todo App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="todo-input"
        />

        <button onClick={handleAddTodo} className="add-btn">
          Add
        </button>

        {/* Voice Button */}
        <VoiceButton onVoiceResult={(text) => setInput(text)} />
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span
              className={`todo-text ${todo.completed ? "completed" : ""}`}
            >
              {todo.text}
            </span>

            <div className="actions">
              <button
                onClick={() => handleToggle(todo.id)}
                className="complete-btn"
              >
                {todo.completed ? "Undo" : "Complete"}
              </button>

              <button
                onClick={() => handleDelete(todo.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
}

export default App;