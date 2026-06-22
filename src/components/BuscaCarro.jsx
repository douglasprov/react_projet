import { useState, useContext, useMemo, useCallback } from 'react';
import { CarContext } from '../contexts/CarContext';
import { TextField, Button, Box, Alert, Paper, Typography } from '@mui/material';

export default function BuscaCarro() {
  // Estados locais
  const [marca, setMarca] = useState('');
  const [ano, setAno] = useState('');
  const [touched, setTouched] = useState({}); // Campos que o usuário já interagiu
  const [erroLocal, setErroLocal] = useState('');

  // Contexto
  const { buscarModelos, erro, limparErro } = useContext(CarContext);

  // 🔥 C7: useMemo para validação em tempo real
  const validacao = useMemo(() => {
    const erros = {};

    // Validação da marca
    if (touched.marca) {
      if (!marca.trim()) {
        erros.marca = 'Marca é obrigatória';
      } else if (marca.trim().length < 2) {
        erros.marca = 'Digite pelo menos 2 caracteres';
      } else if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(marca.trim())) {
        erros.marca = 'Use apenas letras e espaços';
      }
    }

    // Validação do ano (se preenchido)
    if (touched.ano && ano.trim()) {
      const anoNum = Number(ano);
      if (isNaN(anoNum) || !Number.isInteger(anoNum)) {
        erros.ano = 'Digite um ano válido (ex: 2020)';
      } else if (anoNum < 1900 || anoNum > 2026) {
        erros.ano = 'Ano deve estar entre 1900 e 2026';
      } else if (anoNum < 1900 || anoNum > new Date().getFullYear() + 1) {
        erros.ano = `Ano deve estar entre 1900 e ${new Date().getFullYear() + 1}`;
      }
    }

    return erros;
  }, [marca, ano, touched]);

  // Callback para validar o formulário completo (C4)
  const validarFormulario = useCallback(() => {
    // Marca todos os campos como "touched"
    setTouched({ marca: true, ano: true });
    
    // Verifica se há erros
    const erros = validacao;
    if (erros.marca) {
      setErroLocal(erros.marca);
      return false;
    }
    if (erros.ano) {
      setErroLocal(erros.ano);
      return false;
    }
    
    setErroLocal('');
    return true;
  }, [validacao]);

  // Handler para mudança nos campos
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'marca') {
      setMarca(value);
      // Limpa erro da API quando começa a digitar novamente
      if (erro && limparErro) limparErro();
    } else if (name === 'ano') {
      setAno(value);
    }
    
    // Marca como touched apenas se já foi interagido antes
    if (touched[name]) {
      // A validação acontece automaticamente via useMemo
    }
  };

  // Handler para quando o campo perde o foco (blur)
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    // Mostra erro imediato se houver
    if (validacao[name]) {
      setErroLocal(validacao[name]);
    } else {
      setErroLocal('');
    }
  };

  // Submit do formulário (C4)
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Força validação completa
    const isValid = validarFormulario();
    if (!isValid) return;

    // Monta parâmetros da busca
    const params = { marca: marca.trim() };
    if (ano.trim()) {
      params.ano = ano.trim();
    }
    
    buscarModelos(params);
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" component="h1" gutterBottom align="center">
        🚗 Buscar Modelos
      </Typography>
      
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        
        {/* Campo Marca */}
        <TextField
          label="Marca do carro *"
          name="marca"
          variant="outlined"
          value={marca}
          onChange={handleChange}
          onBlur={handleBlur}
          error={!!validacao.marca}
          helperText={validacao.marca || 'Ex: Toyota, Ford, Volkswagen'}
          placeholder="Digite a marca"
          required
          fullWidth
        />

        {/* Campo Ano (opcional) */}
        <TextField
          label="Ano (opcional)"
          name="ano"
          variant="outlined"
          value={ano}
          onChange={handleChange}
          onBlur={handleBlur}
          error={!!validacao.ano}
          helperText={validacao.ano || 'Deixe em branco para buscar todos os anos'}
          placeholder="Ex: 2020"
          fullWidth
        />

        {/* C5: Mensagem de erro ANTES do envio */}
        {erroLocal && !validacao.marca && !validacao.ano && (
          <Alert severity="warning" onClose={() => setErroLocal('')}>
            {erroLocal}
          </Alert>
        )}

        {/* C5: Mensagem de erro DEPOIS do envio (da API) */}
        {erro && (
          <Alert severity="error" onClose={limparErro}>
            {erro}
          </Alert>
        )}

        <Button 
          type="submit" 
          variant="contained" 
          color="primary"
          size="large"
          fullWidth
          sx={{ mt: 1 }}
        >
          Buscar Modelos
        </Button>
      </Box>
    </Paper>
  );
}