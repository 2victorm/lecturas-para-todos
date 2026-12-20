import { gql } from '@apollo/client';

export const GET_BOOKS_BY_GENRE = gql`
  query GetBooksByGenre($genre: String!) {
    booksByGenre(genre: $genre) {
      id
      title
      author
      isbn
      totalCopies
      loanedCopies
      availableCopies
      loans {
        id
        loanDate
        returnDate
        user {
          id
          name
        }
      }
    }
  }
`;
