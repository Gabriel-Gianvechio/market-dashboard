import { useAuth } from '../context/AuthContext';
import MarketCard from '../components/MarketCard';

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>Bem-vindo, {user?.name}!</h2>
        <button onClick={logout} className="btn-logout">Sair</button>
      </header>
      <div className="market-grid">
        <MarketCard title="Emergentes" table="emergentes" />
        <MarketCard title="VIX" table="vix" />
        <MarketCard title="Futuros" table="futuros" />
      </div>
    </div>
  );
}
