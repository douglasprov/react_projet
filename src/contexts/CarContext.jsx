import { createContext, useState } from 'react';

export const CarContext = createContext();

export function CarProvider({ children }) {
  const [modelos, setModelos] = useState([]);
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  const [marcaSelecionada, setMarcaSelecionada] = useState('');

  const buscarModelos = async ({ marca, ano }) => {
    if (!marca || !marca.trim()) {
      setErro('Digite o nome de uma marca!');
      setModelos([]);
      return;
    }
    setErro('');
    setLoading(true);
    try {
      const marcaEnc = encodeURIComponent(marca.trim());
      const url = ano
        ? `https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformakeyear/make/${marcaEnc}/modelyear/${encodeURIComponent(ano)}?format=json`
        : `https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformake/${marcaEnc}?format=json`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Erro ao consultar a API. Tente novamente.');
      const data = await res.json();
      if (!data.Results || data.Results.length === 0) {
        throw new Error(
          ano
            ? `Nenhum modelo encontrado para "${marca}" no ano ${ano}.`
            : `Marca "${marca}" não encontrada.`
        );
      }
      setModelos(data.Results);
      setMarcaSelecionada(marca.trim());
    } catch (e) {
      setErro(e.message);
      setModelos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <CarContext.Provider value={{ modelos, erro, loading, marcaSelecionada, buscarModelos }}>
      {children}
    </CarContext.Provider>
  );
}