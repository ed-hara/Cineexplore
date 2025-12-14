import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import filmesData from '../data/db.json';
import './Home.css';

/**
 * Página Home - Página inicial do CineExplore
 * 
 * Exibe os filmes em destaque com simulação de carregamento
 * 
 * @returns {JSX.Element} Página Home renderizada
 */
export default function Home() {
  const [filmes, setFilmes] = useState([]);
  const [filmeDestaque, setFilmeDestaque] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulação de requisição com delay de 1.5 segundos
    setLoading(true);
    setTimeout(() => {
      // Carrega todos os filmes
      const todosFilmes = filmesData.filmes;
      setFilmes(todosFilmes);
      
      // Seleciona um filme aleatório para destaque
      const indiceAleatorio = Math.floor(Math.random() * todosFilmes.length);
      setFilmeDestaque(todosFilmes[indiceAleatorio]);
      
      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="home">
      <section className="home-hero">
        {filmeDestaque && (
          <div className="hero-content">
            <div className="hero-tags">
              <span className="hero-tag">PG 13</span>
              <span className="hero-tag">{filmeDestaque.genero.toUpperCase()}</span>
            </div>
            <h2>{filmeDestaque.titulo}.</h2>
            <p>{filmeDestaque.sinopse}</p>
            <div className="hero-actions">
              <button 
                className="cta-button"
                onClick={() => navigate(`/filme/${filmeDestaque.id}`)}
              >
                DESCRIÇÃO
              </button>
              <a 
                href={filmeDestaque.trailer}
                target="_blank"
                rel="noopener noreferrer"
                className="trailer-link"
              >
                ▶ Assista o Trailer
              </a>
            </div>
          </div>
        )}
      </section>

      <section className="home-destaques">
        <div className="home-destaques-header">
          <h2>Lista</h2>
          <a 
            href="#catalogo" 
            onClick={(e) => {
              e.preventDefault();
              navigate('/catalogo');
            }}
            className="view-more-link"
          >
            VEJA MAIS
          </a>
        </div>
        <div className="movies-grid">
          {filmes
            .filter((filme) => filme.id !== filmeDestaque?.id)
            .slice(0, 12)
            .map((filme) => (
              <MovieCard key={filme.id} filme={filme} />
            ))}
        </div>
      </section>
    </div>
  );
}

