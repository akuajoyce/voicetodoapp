import { loadTodos, saveTodos } from "../utils/storage";

// Generate a unique ID for each todo
const generateId = () => {
  return Date.now().toString();
};

// Get all todos from storage
export const getAllTodos = () => {
  return loadTodos();
};

// Create a new todo
export const createTodo = (text) => {
  if (!text || text.trim() === "") {
    throw new Error("Todo text cannot be empty");
  }

  const todos = loadTodos();

  const newTodo = {
    id: generateId(),
    text: text.trim(),
    completed: false,
    transcript: "", // voice transcription will be stored here
    createdAt: new Date().toISOString(),
  };

  const updatedTodos = [newTodo, ...todos];
  saveTodos(updatedTodos);

  return newTodo;
};

// Delete a todo by ID
export const deleteTodo = (id) => {
  const todos = loadTodos();
  const updatedTodos = todos.filter((todo) => todo.id !== id);
  saveTodos(updatedTodos);
  return updatedTodos;
};

// Toggle complete/incomplete
export const toggleTodoStatus = (id) => {
  const todos = loadTodos();

  const updatedTodos = todos.map((todo) =>
    todo.id === id
      ? { ...todo, completed: !todo.completed }
      : todo
  );

  saveTodos(updatedTodos);
  return updatedTodos;
};

// Update todo text
export const updateTodoText = (id, newText) => {
  if (!newText || newText.trim() === "") {
    throw new Error("Updated text cannot be empty");
  }

  const todos = loadTodos();

  const updatedTodos = todos.map((todo) =>
    todo.id === id
      ? { ...todo, text: newText.trim() }
      : todo
  );

  saveTodos(updatedTodos);
  return updatedTodos;
};

// Attach voice transcript to a todo
export const addTranscriptToTodo = (id, transcript) => {
  const todos = loadTodos();

  const updatedTodos = todos.map((todo) =>
    todo.id === id
      ? { ...todo, transcript: transcript }
      : todo
  );

  saveTodos(updatedTodos);
  return updatedTodos;
};