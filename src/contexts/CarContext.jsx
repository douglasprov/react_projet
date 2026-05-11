import { createContext, useState, useMemo } from 'react';

export const CarContext = createContext();

// Provider: componente que envolve a aplicação e fornece os dados para todos os componentes filhos
export function CarProvider({ children }) {
  // Estado que armazena a lista de modelos retornados pela API
  const [modelos, setModelos] = useState([]);

  // Estado que armazena mensagens de erro da API
  const [erro, setErro] = useState('');

  // Estado que controla o carregamento (loading)
  const [loading, setLoading] = useState(false);

  // Estado que armazena o nome da marca buscada
  const [marcaSelecionada, setMarcaSelecionada] = useState('');

  // useMemo: memoriza a lista de modelos para evitar re-renderizações desnecessárias
  const modelosMemo = useMemo(() => modelos, [modelos]);

  // Função assíncrona que busca os modelos na API pelo nome da marca
  const buscarModelos = async (marca) => {
    // Validação: campo não pode estar vazio
    if (!marca.trim()) {
      setErro('Digite o nome de uma marca!');
      return;
    }

    setErro('');
    setLoading(true);

    try {
      // Faz a requisição AJAX para a API da NHTSA passando a marca como parâmetro
      const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformake/${marca}?format=json`);
      const data = await res.json();

      // Se não encontrou resultados, lança um erro
      if (data.Results.length === 0) throw new Error('Marca não encontrada!');

      // Atualiza os estados com os dados retornados
      setModelos(data.Results);
      setMarcaSelecionada(marca);
    } catch (e) {
      // Captura e exibe o erro para o usuário
      setErro(e.message);
      setModelos([]);
    } finally {
      // Sempre desativa o loading ao final
      setLoading(false);
    }
  };

  // Disponibiliza os dados e funções para todos os componentes filhos
  return (
    <CarContext.Provider value={{ modelos: modelosMemo, erro, loading, marcaSelecionada, buscarModelos }}>
      {children}
    </CarContext.Provider>
  );
}