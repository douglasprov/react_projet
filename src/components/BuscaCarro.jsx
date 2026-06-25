import { useState, useContext } from 'react';
import { CarContext } from '../contexts/CarContext';
import { TextField, Button, Box, Alert, Paper, Typography } from '@mui/material';

const ANO_ATUAL = new Date().getFullYear();

export default function BuscaCarro() {
  const [marca, setMarca] = useState('');
  const [ano, setAno] = useState('');
  const [erros, setErros] = useState({});

  const { buscarModelos, erro, loading } = useContext(CarContext);

  // Função pura: recebe os valores e devolve os erros (vazio = ok)
  const validar = (m, a) => {
    const e = {};
    if (!m.trim()) {
      e.marca = 'Marca é obrigatória';
    } else if (m.trim().length < 2) {
      e.marca = 'Digite pelo menos 2 caracteres';
    } else if (!/^[a-zA-ZÀ-ÿ\s-]+$/.test(m.trim())) {
      e.marca = 'Use apenas letras, espaços ou hífen';
    }
    if (a.trim()) {
      const n = Number(a);
      if (!Number.isInteger(n) || n < 1900 || n > ANO_ATUAL + 1) {
        e.ano = `Ano deve ser um número entre 1900 e ${ANO_ATUAL + 1}`;
      }
    }
    return e;
  };

  const handleBlur = () => setErros(validar(marca, ano));

  const handleSubmit = (e) => {
    e.preventDefault();
    const novosErros = validar(marca, ano);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    const params = { marca: marca.trim() };
    if (ano.trim()) params.ano = ano.trim();
    buscarModelos(params);
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom align="center">
        Buscar Modelos
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Marca do carro *"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          onBlur={handleBlur}
          error={!!erros.marca}
          helperText={erros.marca || 'Ex: Toyota, Ford, Volkswagen'}
          placeholder="Digite a marca"
          fullWidth
        />
        <TextField
          label="Ano (opcional)"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          onBlur={handleBlur}
          error={!!erros.ano}
          helperText={erros.ano || 'Deixe em branco para buscar todos os anos'}
          placeholder="Ex: 2020"
          fullWidth
        />
        {erro && <Alert severity="error">{erro}</Alert>}
        <Button type="submit" variant="contained" color="primary" size="large" fullWidth disabled={loading} sx={{ mt: 1 }}>
          {loading ? 'Buscando...' : 'Buscar Modelos'}
        </Button>
      </Box>
    </Paper>
  );
}