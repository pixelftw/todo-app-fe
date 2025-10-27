import { useMutation, useQuery } from "@apollo/client/react";
import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  Input,
  VStack,
  HStack,
  VisuallyHidden,
} from "@chakra-ui/react";
import {
  AddTodoDocument,
  DeleteTodoDocument,
  GetTodosDocument,
  MarkTodoCompletedDocument,
  type Todo,
} from "../generated/graphql";
import { useState, type ChangeEvent } from "react";
import { CheckIcon, ListTodoIcon, XIcon } from "lucide-react";
import { MoveIn } from "../components/Button/animations/MoveIn";
import { AnimatePresence } from "motion/react";

interface TodoItemProps {
  todo: Todo;
}

function TodoItem({ todo }: TodoItemProps) {
  const [markTodoAsCompleted, { loading, client }] = useMutation(
    MarkTodoCompletedDocument
  );

  const [deleteTodo, { loading: loadingDelete }] =
    useMutation(DeleteTodoDocument);

  function handleMarkTodoAsCompleted() {
    console.log(todo.id, "IDDD_");
    markTodoAsCompleted({ variables: { markTodoCompletedId: todo.id } }).then(
      () => {
        client.refetchQueries({ include: ["GetTodos"] });
      }
    );
  }

  function handleDeleteTodo() {
    deleteTodo({ variables: { deleteTodoId: todo.id } }).then(() => {
      client.refetchQueries({ include: ["GetTodos"] });
    });
  }

  return (
    <Box
      bg="whiteAlpha.100"
      border="1px solid"
      borderRadius="lg"
      alignItems="center"
      w="full"
      backdropFilter="blur(6px)"
      _hover={{ bg: "whiteAlpha.200", transition: "0.2s ease" }}
      display="flex"
      justifyContent="space-between"
      p="4"
    >
      <Text
        textDecoration={todo.isCompleted ? "line-through" : "none"}
        color={todo.isCompleted ? "green.600/60" : "whiteAlpha.800"}
        fontSize="lg"
        data-testid={`todo-${todo.id}`}
        data-completed={todo.isCompleted ? "true" : "false"}
      >
        {todo.title}
      </Text>
      <Box spaceX={1}>
        <Button
          onClick={handleMarkTodoAsCompleted}
          disabled={loading || todo.isCompleted}
          bg="green.600/20"
          aria-label="Mark Done"
        >
          <VisuallyHidden>Mark Done</VisuallyHidden>
          <CheckIcon />
        </Button>
        <Button
          onClick={handleDeleteTodo}
          aria-label="Delete Me"
          bg="red.600/20"
          disabled={loadingDelete}
        >
          <XIcon />
        </Button>
      </Box>
    </Box>
  );
}

function TodoItemList() {
  const { data } = useQuery(GetTodosDocument);

  return (
    <VStack spaceY={1} align="stretch">
      <AnimatePresence mode="popLayout">
        {data?.todos.map((todo, i) => (
          <MoveIn
            key={todo.id}
            exit="exit"
            layout
            layoutId={todo.id}
            initial="from"
            animate="to"
            transition={{ delay: i * 0.05 }}
          >
            <TodoItem key={todo.id} todo={todo} />
          </MoveIn>
        ))}
      </AnimatePresence>
    </VStack>
  );
}

function AddTodo() {
  const [title, setTitle] = useState<string>("");

  const [addTodo, { loading, client }] = useMutation(AddTodoDocument);

  function handleSave() {
    if (!title.trim()) return;
    addTodo({
      variables: {
        title,
      },
    }).then(() => {
      client.refetchQueries({ include: ["GetTodos"] });
      setTitle("");
    });
  }

  return (
    <HStack spaceX={1}>
      <Input
        placeholder="What needs to be done?"
        onKeyDown={(e) => e.key === "Enter" && handleSave()}
        value={title}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setTitle(e.target.value)
        }
        bg="whiteAlpha.100"
        color="white"
        border="1px solid"
        borderColor="whiteAlpha.300"
        borderRadius="lg"
        _placeholder={{ color: "whiteAlpha.500" }}
        size="lg"
      />
      <Button
        onClick={handleSave}
        loading={loading}
        px={8}
        size="lg"
        borderRadius="lg"
        bg="green.600/20"
        color="white"
        shadow="md"
      >
        Add
      </Button>
    </HStack>
  );
}

export function TodoApp() {
  return (
    <Box as="section" bg="gray.900" minH="100vh">
      <Box
        as="header"
        bg="blackAlpha.800"
        pos="sticky"
        zIndex={10}
        top="0"
        px={16}
        py={6}
        backdropFilter="blur(6px)"
        borderBottom="1px solid"
        borderColor="whiteAlpha.200"
      >
        <Heading
          as="h1"
          display="flex"
          alignItems="center"
          gap={2}
          fontSize="2xl"
          color="white"
          fontWeight="bold"
        >
          <ListTodoIcon />
          Todo List
        </Heading>
      </Box>

      <Container py={10} maxW="lg">
        <VStack
          spaceY={4}
          align="stretch"
          _open={{
            animation: "fade-in 1200ms ease-out",
          }}
        >
          <AddTodo />
          <TodoItemList />
        </VStack>
      </Container>
    </Box>
  );
}
