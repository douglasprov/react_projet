import { Card, CardContent, Typography } from '@mui/material';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';

export default function CarCard({ nome }) {
  return (
    <Card sx={{ textAlign: 'center', p: 1, height: '100%' }}>
      <CardContent>
        <DirectionsCarIcon color="primary" />
        <Typography variant="body2">{nome}</Typography>
      </CardContent>
    </Card>
  );
}