import { ApolloClient } from '@apollo/client';
import { client } from './client';

test('el cliente Apollo está configurado', () => {
  expect(client).toBeInstanceOf(ApolloClient);
});
