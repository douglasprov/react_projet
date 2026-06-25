import { useContext } from 'react';
import { CarContext } from '../contexts/CarContext';
import { Box, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

// Só aparece antes da primeira busca (sem carregar e sem erro)
export default function EstadoVazio() {
  const { modelos, loading, erro } = useContext(CarContext);
  if (loading || erro || modelos.length > 0) return null;

  return (
    <Box sx={{ mt: 6, textAlign: 'center', color: 'text.secondary' }}>
      <SearchIcon sx={{ fontSize: 48, opacity: 0.4 }} />
      <Typography variant="body1">
        Digite uma marca acima para ver os modelos disponíveis.
      </Typography>
    </Box>
  );
}