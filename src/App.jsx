import { CarProvider } from './contexts/CarContext';
import Header from './components/Header';
import BuscaCarro from './components/BuscaCarro';
import ListaModelos from './components/ListaModelos';
import EstadoVazio from './components/EstadoVazio';
import { Container } from '@mui/material';

export default function App() {
  return (
    <CarProvider>
      <Container maxWidth="md" sx={{ textAlign: 'center', py: 4 }}>
        <Header />
        <BuscaCarro />
        <ListaModelos />
        <EstadoVazio />
      </Container>
    </CarProvider>
  );
}