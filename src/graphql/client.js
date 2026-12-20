import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

// Cliente Apollo: las consultas GraphQL van al endpoint /graphql (interceptado por MSW).
export const client = new ApolloClient({
  link: new HttpLink({ uri: '/graphql' }),
  cache: new InMemoryCache(),
});
