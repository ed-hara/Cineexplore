import './Tag.css';

/**
 * Componente Tag - Exibe uma tag com texto estilizado
 * 
 * @param {Object} props - Propriedades do componente
 * @param {string} props.texto - Texto a ser exibido na tag
 * @param {string} [props.variant] - Variante da tag ('genero' | 'nota' | 'default')
 * @returns {JSX.Element} Componente Tag renderizado
 */
export default function Tag({ texto, variant = 'default' }) {
  return (
    <span className={`tag tag-${variant}`}>
      {texto}
    </span>
  );
}




