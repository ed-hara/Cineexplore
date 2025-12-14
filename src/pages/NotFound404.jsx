import { useNavigate } from 'react-router-dom';
import './NotFound404.css';

/**
 * Página NotFound404 - Página de erro 404
 * 
 * Exibida quando o usuário acessa uma rota inexistente
 * 
 * @returns {JSX.Element} Página NotFound404 renderizada
 */
export default function NotFound404() {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <div className="not-found-content">
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Página não encontrada</h2>
        <p className="not-found-message">
          A página que você está procurando não existe ou foi movida.
        </p>
        <div className="not-found-actions">
          <button onClick={() => navigate('/')} className="home-button">
            Ir para Home
          </button>
          <button onClick={() => navigate('/catalogo')} className="catalog-button">
            Ver Catálogo
          </button>
        </div>
      </div>
    </div>
  );
}




