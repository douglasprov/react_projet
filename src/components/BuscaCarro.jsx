import { useState, useContext } from 'react';
import { CarContext } from '../contexts/CarContext';
import { TextField, Button, Box, Alert } from '@mui/material';

export default function BuscaCarro() {
  // Estado local para armazenar o valor digitado no campo
  const [marca, setMarca] = useState('');

  // Estado local para erros de validação ANTES do envio
  const [erroLocal, setErroLocal] = useState('');

  // Acessa a função de busca e o erro da API vindos do contexto
  const { buscarModelos, erro } = useContext(CarContext);

  // Função de validação: verifica se o campo está preenchido corretamente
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

  // Valida enquanto o usuário digita (erro ANTES do envio)
  const handleChange = (e) => {
    setMarca(e.target.value);
    validar(e.target.value);
  };

  // Ao submeter o formulário, valida e chama a busca na API
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita o recarregamento da página
    if (!validar(marca)) return; // Interrompe se inválido
    buscarModelos(marca); // Chama a função do contexto
  };

  return (
    // Box com component="form" para capturar o submit
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, flexDirection: 'column', alignItems: 'center', mt: 4 }}>
      
      {/* Campo de texto com validação visual */}
      <TextField
        label="Marca do carro (ex: Toyota)"
        variant="outlined"
        value={marca}
        onChange={handleChange}
        error={!!erroLocal} // Destaca o campo em vermelho se houver erro
        helperText={erroLocal} // Mostra a mensagem de erro abaixo do campo
        sx={{ width: 300 }}
      />

      {/* Mensagem de erro DEPOIS do envio (erro da API) */}
      {erro && <Alert severity="error">{erro}</Alert>}

      <Button type="submit" variant="contained" color="primary">Buscar</Button>
    </Box>
  );
}