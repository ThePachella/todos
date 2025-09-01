import React from "react";

interface Props {
  remaining: number;
  filter: "all" | "active" | "completed";
  setFilter: (f: "all" | "active" | "completed") => void;
  clearCompleted: () => void;
}

const TodoFooter: React.FC<Props> = ({ remaining, filter, setFilter, clearCompleted }) => {
  return (
    <div className="footer">
      <span>{remaining} items left</span>
      <div>
        <button onClick={() => setFilter("all")} disabled={filter === "all"}>All</button>
        <button onClick={() => setFilter("active")} disabled={filter === "active"}>Active</button>
        <button onClick={() => setFilter("completed")} disabled={filter === "completed"}>Completed</button>
      </div>
      <button onClick={clearCompleted}>Clear completed</button>
    </div>
  );
};

export default TodoFooter;
