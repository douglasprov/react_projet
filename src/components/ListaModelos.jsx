import { useContext } from 'react';
// Importa o contexto para acessar os modelos retornados pela API
import { CarContext } from '../contexts/CarContext';
import { Box, Typography, Card, CardContent, CircularProgress, Grid } from '@mui/material';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';

export default function ListaModelos() {
  // Acessa os dados do contexto global
  const { modelos, loading, marcaSelecionada } = useContext(CarContext);

  // Enquanto carrega, exibe um spinner de loading
  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;

  // Se não há modelos, não renderiza nada
  if (modelos.length === 0) return null;

  return (
    <Box sx={{ mt: 4 }}>
      {/* Título com o nome da marca e total de modelos encontrados */}
      <Typography variant="h5" textAlign="center" gutterBottom>
        Modelos de <strong style={{ textTransform: 'capitalize' }}>{marcaSelecionada}</strong> ({modelos.length} encontrados)
      </Typography>

      {/* Grid responsivo: 2 colunas no mobile, 3 no tablet, 4 no desktop */}
      <Grid container spacing={2}>
        {modelos.map((modelo) => (
          <Grid item xs={6} sm={4} md={3} key={modelo.Model_ID}>
            <Card sx={{ textAlign: 'center', p: 1 }}>
              <CardContent>
                {/* Ícone de carro do MUI Icons */}
                <DirectionsCarIcon color="primary" />
                <Typography variant="body2">{modelo.Model_Name}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}