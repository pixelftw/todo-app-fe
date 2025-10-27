import { ChakraProvider } from "@chakra-ui/react";
import theme from "./theme";
import { TodoApp } from "./modules";
import { ApolloProvider } from "@apollo/client/react";
import { client } from "./apolloClient";



function App() {
  return (
    <ApolloProvider client={client}>
      <ChakraProvider value={theme}>
        <TodoApp />
      </ChakraProvider>
    </ApolloProvider>
  );
}

export default App;
