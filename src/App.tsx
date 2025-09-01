import React, { useState } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

type Filter = "all" | "active" | "completed";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const addTodo = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newTodo.trim()) {
      setTodos([
        ...todos,
        { id: Date.now(), text: newTodo.trim(), completed: false },
      ]);
      setNewTodo("");
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const itemsLeft = todos.filter((t) => !t.completed).length;

  return (
    <div>
      <h1>todos</h1>
      <div className="todoapp">
        <input
          className="new-todo"
          placeholder="What needs to be done?"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyDown={addTodo}
        />

        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className={todo.completed ? "completed" : ""}
            >
              <input
                type="checkbox"
                className="toggle"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <label>{todo.text}</label>
            </li>
          ))}
        </ul>

        {todos.length > 0 && (
          <div className="footer">
            <span>{itemsLeft} items left</span>
            <div className="filters">
              <button
                onClick={() => setFilter("all")}
                className={filter === "all" ? "selected" : ""}>
                All
              </button>
              <button
                onClick={() => setFilter("active")}
                className={filter === "active" ? "selected" : ""}>
                Active
              </button>
              <button
                onClick={() => setFilter("completed")}
                className={filter === "completed" ? "selected" : ""}>
                Completed
              </button>
          </div>
            <button className="clear-completed" onClick={clearCompleted}>
              Clear completed
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
