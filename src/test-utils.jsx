import { MockedProvider } from '@apollo/client/testing';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { createStore } from './store';

// Renderiza un componente con Redux, Apollo (mock) y un router en memoria.
export function renderApp(ui, { route = '/', mocks = [], store = createStore() } = {}) {
  const utils = render(
    <Provider store={store}>
      <MockedProvider mocks={mocks}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </MockedProvider>
    </Provider>
  );
  return { store, ...utils };
}

// Simula una respuesta del backend REST con fetch.
export function mockFetchOk(data) {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, status: 200, json: async () => data });
}

export function mockFetchStatus(status) {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status, json: async () => ({}) });
}

export function mockFetchNetworkError(message = 'Failed to fetch') {
  global.fetch = jest.fn().mockRejectedValue(new Error(message));
}

// Arma la respuesta GraphQL de "booksByGenre" agregando __typename, como lo hace un servidor real.
export function booksResult(books) {
  return {
    data: {
      booksByGenre: books.map((book) => ({
        ...book,
        __typename: 'Book',
        loans: book.loans.map((loan) => ({
          ...loan,
          __typename: 'Loan',
          user: { ...loan.user, __typename: 'User' },
        })),
      })),
    },
  };
}
