import { Typography } from '@mui/material';

export default function Header() {
  return (
    <>
      <Typography variant="h3" color="primary" fontWeight="bold">
        🚗 Car Finder
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        Busque modelos de qualquer marca de carro
      </Typography>
    </>
  );
}