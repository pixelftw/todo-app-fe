import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "../App";

describe("Todo App", () => {
  beforeEach(() => {
    render(<App />);
  });

  afterEach(() => cleanup());

  it("should render an input field with placeholder `What needs to be done?`", () => {
    expect(
      screen.getByPlaceholderText("What needs to be done?")
    ).toBeInTheDocument();
  });

  it("should render the Add Todo button", () => {
    expect(screen.getByRole("button", { name: /add/i })).toBeInTheDocument();
  });

  it("should change the input value when user types", () => {
    const input = screen.getByPlaceholderText("What needs to be done?");
    fireEvent.change(input, { target: { value: "Write test cases" } });
    expect(input).toHaveValue("Write test cases");
  });

  it("should add todo to the list and make the input field empty after submission (via button)", async () => {
    const input = screen.getByPlaceholderText("What needs to be done?");
    const addButton = screen.getByRole("button", { name: /add/i });

    fireEvent.change(input, { target: { value: "Write test cases" } });
    expect(input).toHaveValue("Write test cases");

    fireEvent.click(addButton);

    const newTodo = await screen.findByText("Write test cases");
    expect(newTodo).toBeInTheDocument();

    expect(input).toHaveValue("");
  });

  it('should add todo when pressing "Enter" and reset input', async () => {
    const input = screen.getByPlaceholderText("What needs to be done?");
    fireEvent.change(input, { target: { value: "Learn Go Lang" } });
    expect(input).toHaveValue("Learn Go Lang");

    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
    await waitFor(() => {
      expect(input).toHaveValue("");
    });

    const newTodo = await screen.findByText("Learn Go Lang");
    expect(newTodo).toBeInTheDocument();
  });

  it("should delete a todo when clicking the delete button", async () => {
    const input = screen.getByPlaceholderText("What needs to be done?");
    const addButton = screen.getByRole("button", { name: /add/i });

    fireEvent.change(input, { target: { value: "Delete Todo Test" } });
    fireEvent.click(addButton);

    const todoItem = await screen.findByText("Delete Todo Test");
    expect(todoItem).toBeInTheDocument();

    const deleteButtons = screen.getAllByRole("button", { name: /delete me/i });
    fireEvent.click(deleteButtons[0]);

    await waitFor(() => {
      expect(screen.queryByText("Delete Todo Test")).not.toBeInTheDocument();
    });
  });

  it("should mark todo as done and show line-through", async () => {
    const input = screen.getByPlaceholderText("What needs to be done?");
    const addButton = screen.getByRole("button", { name: /add/i });

    // Add a todo
    fireEvent.change(input, { target: { value: "Finish Tests" } });
    fireEvent.click(addButton);

    const checkButton = await screen.findAllByRole("button", {
      name: /mark done/i,
    });

    fireEvent.click(checkButton[0]);

    const todoItem = await screen.findByText(`Finish Tests`);
    expect(todoItem).toHaveAttribute("data-completed", "true");
  });
});
