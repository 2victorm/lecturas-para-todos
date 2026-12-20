import { screen } from '@testing-library/react';
import { renderApp } from '../../test-utils';
import Footer from './Footer';
import Header from './Header';
import Hero from './Hero';
import QuickLinks from './QuickLinks';

describe('organismos de la página', () => {
  test('Header muestra el nombre y la navegación principal', () => {
    renderApp(<Header />);
    const nav = screen.getByRole('navigation', { name: 'Navegación principal' });
    expect(nav).toHaveTextContent('InicioUsuariosLibros');
    expect(screen.getByRole('link', { name: 'Libros' })).toHaveAttribute('href', '/libros');
  });

  test('Footer muestra sus tres columnas', () => {
    renderApp(<Footer />);
    expect(screen.getByText('Biblioteca')).toBeInTheDocument();
    expect(screen.getByText('Catálogo')).toBeInTheDocument();
    expect(screen.getByText('Proyecto académico')).toBeInTheDocument();
  });

  test('Hero ofrece los dos accesos principales', () => {
    renderApp(<Hero />);
    expect(screen.getByRole('heading', { name: 'Lecturas para Todos' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ver usuarios/i })).toHaveAttribute('href', '/usuarios');
  });

  test('QuickLinks lista cuatro accesos rápidos', () => {
    renderApp(<QuickLinks />);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByRole('link', { name: 'Libros de misterio' })).toHaveAttribute(
      'href',
      '/libros/Misterio'
    );
  });
});
