import React from "react";
import { Todo } from "./App";

interface Props {
  todos: Todo[];
  onToggle: (id: number) => void;
}

const TodoList: React.FC<Props> = ({ todos, onToggle }) => {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <label>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
            />
            <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
              {todo.text}
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
