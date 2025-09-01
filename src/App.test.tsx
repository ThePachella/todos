import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
import { describe, it, expect } from "vitest";

describe("ToDo App", () => {
  it("добавление новой задачи", () => {
    render(<App />);
    const input = screen.getByPlaceholderText("What needs to be done?");
    fireEvent.change(input, { target: { value: "Протестировать" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(screen.getByText("Протестировать")).toBeInTheDocument();
  });

  it("отмечаем задачу как выполненную", () => {
    render(<App />);
    const input = screen.getByPlaceholderText("What needs to be done?");
    fireEvent.change(input, { target: { value: "Протестировать" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);

    // теперь ищем ближайший li
    const todoItem = screen.getByText("Протестировать").closest("li");
    expect(todoItem).toHaveClass("completed");
  });
});
