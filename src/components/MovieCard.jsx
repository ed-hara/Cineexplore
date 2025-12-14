import { useNavigate } from 'react-router-dom';
import Tag from './Tag';
import './MovieCard.css';

/**
 * Componente MovieCard - Card de filme reutilizável
 * 
 * @param {Object} props - Propriedades do componente
 * @param {Object} props.filme - Objeto contendo informações do filme
 * @param {number} props.filme.id - ID único do filme
 * @param {string} props.filme.titulo - Título do filme
 * @param {string} props.filme.imagem - URL da imagem do filme
 * @param {string} props.filme.genero - Gênero do filme
 * @param {number} props.filme.nota - Nota do filme
 * @param {number} props.filme.ano - Ano de lançamento
 * @returns {JSX.Element} Componente MovieCard renderizado
 */
export default function MovieCard({ filme }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/filme/${filme.id}`);
  };

  return (
    <article className="movie-card" onClick={handleClick}>
      <div className="movie-card-image">
        <img src={filme.imagem} alt={filme.titulo} />
        <div className="movie-card-overlay">
          <Tag texto={filme.genero} variant="genero" />
          <Tag texto={`⭐ ${filme.nota}`} variant="nota" />
        </div>
      </div>
      <div className="movie-card-content">
        <h3 className="movie-card-title">{filme.titulo}</h3>
        <p className="movie-card-year">{filme.ano}</p>
      </div>
    </article>
  );
}




