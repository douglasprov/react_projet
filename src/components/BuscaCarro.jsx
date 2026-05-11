import { useState, useContext } from 'react';
import { CarContext } from '../contexts/CarContext';
import { TextField, Button, Box, Alert } from '@mui/material';

export default function BuscaCarro() {
  const [marca, setMarca] = useState('');
  const [erroLocal, setErroLocal] = useState('');
  const { buscarModelos, erro } = useContext(CarContext);

  const validar = (valor) => {
    if (!valor.trim()) {
      setErroLocal('O campo marca é obrigatório!');
      return false;
    }
    if (valor.trim().length < 2) {
      setErroLocal('Digite pelo menos 2 caracteres!');
      return false;
    }
    setErroLocal('');
    return true;
  };

  const handleChange = (e) => {
    setMarca(e.target.value);
    validar(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar(marca)) return;
    buscarModelos(marca);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, flexDirection: 'column', alignItems: 'center', mt: 4 }}>
      <TextField
        label="Marca do carro (ex: Toyota)"
        variant="outlined"
        value={marca}
        onChange={handleChange}
        error={!!erroLocal}
        helperText={erroLocal}
        sx={{ width: 300 }}
      />
      {erro && <Alert severity="error">{erro}</Alert>}
      <Button type="submit" variant="contained" color="primary">Buscar</Button>
    </Box>
  );
}