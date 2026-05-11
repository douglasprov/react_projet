import { useContext } from 'react';
import { CarContext } from '../contexts/CarContext';
import { Box, Typography, Card, CardContent, CircularProgress, Grid } from '@mui/material';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';

export default function ListaModelos() {
  const { modelos, loading, marcaSelecionada } = useContext(CarContext);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (modelos.length === 0) return null;

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" textAlign="center" gutterBottom>
        Modelos de <strong style={{ textTransform: 'capitalize' }}>{marcaSelecionada}</strong> ({modelos.length} encontrados)
      </Typography>
      <Grid container spacing={2}>
        {modelos.map((modelo) => (
          <Grid item xs={6} sm={4} md={3} key={modelo.Model_ID}>
            <Card sx={{ textAlign: 'center', p: 1 }}>
              <CardContent>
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