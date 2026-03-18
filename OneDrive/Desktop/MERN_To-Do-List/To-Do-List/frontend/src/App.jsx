import { useState, useEffect } from "react";
import TodoUI from "./TodoUI";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState("");

  const API_URL = "http://localhost:3000/todos";

  // Fetch all todos
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.log(err));
  }, []);

  // Add todo
  const addTodo = () => {
    if (!newTitle) return;

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle }),
    })
      .then(res => res.json())
      .then(todo => {
        setTodos([...todos, todo]);
        setNewTitle("");
      });
  };

  // Toggle complete
  const toggleComplete = (id) => {
    const todo = todos.find(t => t.id === id);

    fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    })
      .then(res => res.json())
      .then(updated => {
        setTodos(todos.map(t => (t.id === id ? updated : t)));
      });
  };

  // Delete todo
  const deleteTodo = (id) => {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() => {
        setTodos(todos.filter(t => t.id !== id));
      });
  };

  return (
    <TodoUI
      todos={todos}
      newTitle={newTitle}
      setNewTitle={setNewTitle}
      addTodo={addTodo}
      toggleComplete={toggleComplete}
      deleteTodo={deleteTodo}
    />
  );
}

export default App;