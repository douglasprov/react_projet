import { useContext, useState, useMemo } from 'react';
import { CarContext } from '../contexts/CarContext';
import { Box, Typography, CircularProgress, Grid, TextField } from '@mui/material';
import CarCard from './CarCard';

export default function ListaModelos() {
  const { modelos, loading, marcaSelecionada } = useContext(CarContext);
  const [filtro, setFiltro] = useState('');

  // useMemo: filtra e ordena (lista pode ter centenas de itens).
  // Só recalcula quando 'modelos' ou 'filtro' mudam.
  const modelosFiltrados = useMemo(() => {
    const termo = filtro.trim().toLowerCase();
    return modelos
      .filter((m) => m.Model_Name.toLowerCase().includes(termo))
      .sort((a, b) => a.Model_Name.localeCompare(b.Model_Name));
  }, [modelos, filtro]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, mt: 4 }}>
        <CircularProgress />
        <Typography variant="body2" color="text.secondary">Buscando modelos...</Typography>
      </Box>
    );
  }

  if (modelos.length === 0) return null;

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" textAlign="center" gutterBottom>
        Modelos de{' '}
        <strong style={{ textTransform: 'capitalize' }}>{marcaSelecionada}</strong>{' '}
        ({modelosFiltrados.length} de {modelos.length})
      </Typography>

      <TextField
        label="Filtrar modelos"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        placeholder="Ex: Corolla"
        size="small"
        fullWidth
        sx={{ maxWidth: 400, mx: 'auto', display: 'block', mb: 3 }}
      />

      {modelosFiltrados.length === 0 ? (
        <Typography textAlign="center" color="text.secondary">
          Nenhum modelo corresponde a "{filtro}".
        </Typography>
      ) : (
        <Grid container spacing={2}>
          {modelosFiltrados.map((modelo) => (
            <Grid item xs={6} sm={4} md={3} key={modelo.Model_ID}>
              <CarCard nome={modelo.Model_Name} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}