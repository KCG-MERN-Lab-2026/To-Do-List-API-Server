function TodoUI({
  todos,
  newTitle,
  setNewTitle,
  addTodo,
  toggleComplete,
  deleteTodo,
}) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>To-Do List</h1>

      {/* Input */}
      <div>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Enter task"
        />
        <button onClick={addTodo}>Add</button>
      </div>

      {/* List */}
      <div style={{ marginTop: "20px" }}>
        {todos.map((todo) => (
          <div key={todo.id} style={{ marginBottom: "10px" }}>
            <span
              onClick={() => toggleComplete(todo.id)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px",
              }}
            >
              {todo.title}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoUI;