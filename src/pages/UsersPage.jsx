import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CardGrid from '../components/atoms/CardGrid';
import Container from '../components/atoms/Container';
import EmptyMessage from '../components/atoms/EmptyMessage';
import ErrorMessage from '../components/atoms/ErrorMessage';
import Loading from '../components/atoms/Loading';
import PageTitle from '../components/atoms/PageTitle';
import UserCard from '../components/organisms/UserCard';
import { fetchUsers } from '../store/usersSlice';

export default function UsersPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <Container as="section" className="py-8">
      <PageTitle>Usuarios y libros prestados</PageTitle>

      {status === 'failed' && <ErrorMessage message={error} />}
      {(status === 'idle' || status === 'loading') && <Loading text="Cargando usuarios..." />}
      {status === 'succeeded' && items.length === 0 && (
        <EmptyMessage text="No hay usuarios registrados." />
      )}
      {status === 'succeeded' && items.length > 0 && (
        <CardGrid>
          {items.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </CardGrid>
      )}
    </Container>
  );
}
