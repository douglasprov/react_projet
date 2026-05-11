import { createContext, useState, useMemo } from 'react';

export const CarContext = createContext();

export function CarProvider({ children }) {
  const [modelos, setModelos] = useState([]);
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  const [marcaSelecionada, setMarcaSelecionada] = useState('');

  const modelosMemo = useMemo(() => modelos, [modelos]);

  const buscarModelos = async (marca) => {
    if (!marca.trim()) {
      setErro('Digite o nome de uma marca!');
      return;
    }
    setErro('');
    setLoading(true);
    try {
      const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformake/${marca}?format=json`);
      const data = await res.json();
      if (data.Results.length === 0) throw new Error('Marca não encontrada!');
      setModelos(data.Results);
      setMarcaSelecionada(marca);
    } catch (e) {
      setErro(e.message);
      setModelos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <CarContext.Provider value={{ modelos: modelosMemo, erro, loading, marcaSelecionada, buscarModelos }}>
      {children}
    </CarContext.Provider>
  );
}