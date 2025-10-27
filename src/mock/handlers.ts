import { graphql, HttpResponse } from "msw";
interface Todo {
  title: string;
  id: string;
  isCompleted: boolean;
}

let todos: Todo[] = [];

export const handlers = [
  graphql.query("GetTodos", () => {
    return HttpResponse.json({
      data: {
        todos,
      },
    });
  }),
  graphql.mutation("AddTodo", ({ variables: { title } }) => {
    const newTodo = {
      id: new Date().toString(),
      title,
      isCompleted: false,
    };

    todos.push(newTodo);

    return HttpResponse.json({
      data: {
        addTodo: newTodo,
      },
    });
  }),
  graphql.mutation(
    "MarkTodoCompleted",
    ({ variables: { markTodoCompletedId } }) => {
      const todo = todos.find((todo) => todo.id === markTodoCompletedId);

      todo!.isCompleted = true;

      return HttpResponse.json({
        data: {
          markTodoCompleted: todo,
        },
      });
    }
  ),

  graphql.mutation("DeleteTodo", ({ variables: { deleteTodoId } }) => {
    const todoIndex = todos.findIndex((todo) => todo.id === deleteTodoId);

    const todo = todos[todoIndex];

    todos = todos.filter((todo) => todo.id !== deleteTodoId);

    return HttpResponse.json({
      data: {
        deleteTodo: todo,
      },
    });
  }),
];
