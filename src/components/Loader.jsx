import './Loader.css';

/**
 * Componente Loader - Exibe feedback visual de carregamento
 * 
 * @returns {JSX.Element} Componente Loader renderizado
 */
export default function Loader() {
  return (
    <div className="loader-container">
      <div className="loader-spinner"></div>
      <p className="loader-text">Carregando...</p>
    </div>
  );
}




