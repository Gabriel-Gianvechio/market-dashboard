import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function MarketCard({ title, table }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchData() {
    try {
      const result = await api.getMarket(table);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
    // Refresh a cada 30s para mostrar dados atualizados pelo scheduler
    const id = setInterval(fetchData, 30_000);
    return () => clearInterval(id);
  }, [table]);

  const latest = data.length > 0 ? data[0] : null;

  return (
    <div className="market-card">
      <h3>{title}</h3>
      {loading && <p>Carregando...</p>}
      {error && <p className="error">{error}</p>}

      {latest && (
        <div className="summary">
          <span className="summary-name">{latest.name}</span>
          <span className="summary-value">{latest.value}</span>
        </div>
      )}

      {data.length > 0 && (
        <table>
          <thead>
            <tr><th>Nome</th><th>Valor</th><th>Data/Hora</th></tr>
          </thead>
          <tbody>
            {data.slice(0, 10).map((row, i) => (
              <tr key={row.id || i}>
                <td>{row.name}</td>
                <td>{row.value}</td>
                <td>{new Date(row.timestamp).toLocaleTimeString('pt-BR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {data.length === 0 && !loading && <p>Nenhum dado disponivel ainda</p>}
    </div>
  );
}
