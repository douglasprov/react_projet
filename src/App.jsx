import { CarProvider } from './contexts/CarContext';
import BuscaCarro from './components/BuscaCarro';
import ListaModelos from './components/ListaModelos';
import { Typography, Container } from '@mui/material';

export default function App() {
  return (
    // CarProvider envolve tudo para que os componentes filhos acessem o contexto
    <CarProvider>
      <Container maxWidth="md" sx={{ textAlign: 'center', py: 4 }}>

        <Typography variant="h3" color="primary" fontWeight="bold">🚗 Car Finder</Typography>
        <Typography variant="subtitle1" color="text.secondary">Busque modelos de qualquer marca de carro</Typography>
        <BuscaCarro />
        <ListaModelos />
        
      </Container>
    </CarProvider>
  );
}