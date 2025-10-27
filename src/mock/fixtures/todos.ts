export interface Todo {
  id: string;
  todo: string;
  isDone: boolean;
}

export const mockTodos: Todo[] = [
  {
    id: "1",
    isDone: false,
    todo: "Learn Go Language",
  },
  {
    id: "2",
    isDone: false,
    todo: "Fix Dashboard issues",
  },
];
