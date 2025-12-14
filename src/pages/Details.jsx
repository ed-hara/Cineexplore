import { useParams, useNavigate } from 'react-router-dom';
import filmesData from '../data/db.json';
import Tag from '../components/Tag';
import './Details.css';

/**
 * Página Details - Detalhes completos de um filme
 * 
 * Demonstra o uso do hook useParams para capturar o ID da URL
 * 
 * @returns {JSX.Element} Página Details renderizada
 */
export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Busca o filme pelo ID no JSON
  const filme = filmesData.filmes.find((f) => f.id === parseInt(id));

  if (!filme) {
    return (
      <div className="details-error">
        <h2>Filme não encontrado</h2>
        <p>O filme que você está procurando não existe.</p>
        <button onClick={() => navigate('/catalogo')} className="back-button">
          Voltar ao Catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="details">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Voltar
      </button>

      <div className="details-container">
        <div className="details-image">
          <img src={filme.imagem} alt={filme.titulo} />
        </div>

        <div className="details-content">
          <div className="details-header">
            <h1>{filme.titulo}</h1>
            <div className="details-tags">
              <Tag texto={filme.genero} variant="genero" />
              <Tag texto={`⭐ ${filme.nota}`} variant="nota" />
            </div>
          </div>

          <div className="details-info">
            <div className="info-item">
              <strong>Ano:</strong> {filme.ano}
            </div>
            <div className="info-item">
              <strong>Diretor:</strong> {filme.diretor}
            </div>
            <div className="info-item">
              <strong>Duração:</strong> {filme.duracao}
            </div>
          </div>

          <div className="details-sinopse">
            <h2>Sinopse</h2>
            <p>{filme.sinopse}</p>
          </div>

          <div className="details-elenco">
            <h2>Elenco Principal</h2>
            <ul>
              {filme.elenco.map((ator, index) => (
                <li key={index}>{ator}</li>
              ))}
            </ul>
          </div>

          {filme.trailer && (
            <div className="details-trailer">
              <a
                href={filme.trailer}
                target="_blank"
                rel="noopener noreferrer"
                className="trailer-button"
              >
                ▶ Assistir Trailer
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}




