import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAccessibility } from '../contexts/AccessibilityContext';
import './Header.css';

/**
 * Componente Header - Cabeçalho fixo com navegação e busca
 * 
 * Demonstra o uso dos hooks useNavigate e useLocation
 * 
 * @returns {JSX.Element} Componente Header renderizado
 */
export default function Header() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { increaseFontSize, decreaseFontSize, canIncrease, canDecrease } = useAccessibility();

  /**
   * Função para lidar com a busca de filmes
   * Redireciona para a página de catálogo com o termo de busca na query string
   */
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/catalogo?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo" onClick={() => navigate('/')}>
          <h1>🎬 CineExplore</h1>
        </div>

        <nav className="header-nav">
          <button
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={() => navigate('/')}
          >
            Home
          </button>
          <button
            className={`nav-link ${location.pathname === '/catalogo' ? 'active' : ''}`}
            onClick={() => navigate('/catalogo')}
          >
            Catálogo
          </button>
        </nav>

        <form className="header-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Buscar filmes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">
            🔍
          </button>
        </form>

        <div className="header-accessibility">
          <button
            className="accessibility-button"
            onClick={decreaseFontSize}
            disabled={!canDecrease}
            title="Diminuir tamanho da fonte"
            aria-label="Diminuir tamanho da fonte"
          >
            A-
          </button>
          <button
            className="accessibility-button"
            onClick={increaseFontSize}
            disabled={!canIncrease}
            title="Aumentar tamanho da fonte"
            aria-label="Aumentar tamanho da fonte"
          >
            A+
          </button>
        </div>
      </div>
    </header>
  );
}



