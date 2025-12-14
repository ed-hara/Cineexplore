import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import filmesData from '../data/db.json';
import './Catalog.css';

/**
 * Página Catalog - Catálogo completo de filmes com busca
 * 
 * Implementa busca por query string e exibe mensagem quando não há resultados
 * 
 * @returns {JSX.Element} Página Catalog renderizada
 */
export default function Catalog() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  useEffect(() => {
    // Simulação de requisição com delay de 1.5 segundos
    setLoading(true);
    setTimeout(() => {
      let filmesFiltrados = filmesData.filmes;

      // Filtra filmes se houver termo de busca
      if (query) {
        filmesFiltrados = filmesData.filmes.filter((filme) =>
          filme.titulo.toLowerCase().includes(query.toLowerCase()) ||
          filme.genero.toLowerCase().includes(query.toLowerCase()) ||
          filme.diretor.toLowerCase().includes(query.toLowerCase())
        );
      }

      setFilmes(filmesFiltrados);
      setLoading(false);
    }, 1500);
  }, [query]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="catalog">
      <div className="catalog-header">
        <h1>Catálogo de Filmes</h1>
        {query && (
          <p className="search-info">
            Resultados para: <strong>"{query}"</strong>
          </p>
        )}
      </div>

      {filmes.length === 0 ? (
        <div className="no-results">
          <p className="no-results-message">Nenhum filme encontrado</p>
          {query && (
            <p className="no-results-hint">
              Tente buscar por outro termo ou explore nosso catálogo completo.
            </p>
          )}
        </div>
      ) : (
        <div className="movies-grid">
          {filmes.map((filme) => (
            <MovieCard key={filme.id} filme={filme} />
          ))}
        </div>
      )}
    </div>
  );
}




