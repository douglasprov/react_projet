import { useState, useContext } from 'react';
import { CarContext } from '../contexts/CarContext';
import { TextField, Button, Box, Alert } from '@mui/material';

export default function BuscaCarro() {
  const [marca, setMarca] = useState('');
  const { buscarModelos, erro } = useContext(CarContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    buscarModelos(marca);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, flexDirection: 'column', alignItems: 'center', mt: 4 }}>
      <TextField
        label="Marca do carro (ex: Toyota)"
        variant="outlined"
        value={marca}
        onChange={(e) => setMarca(e.target.value)}
        sx={{ width: 300 }}
      />
      {erro && <Alert severity="error">{erro}</Alert>}
      <Button type="submit" variant="contained" color="primary">Buscar</Button>
    </Box>
  );
}