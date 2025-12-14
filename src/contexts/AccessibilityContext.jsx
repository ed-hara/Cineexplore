import { createContext, useContext, useState, useEffect } from 'react';

/**
 * Contexto de Acessibilidade
 * 
 * Gerencia o tamanho da fonte global da aplicação
 * Permite aumentar ou diminuir o tamanho da fonte para melhorar a acessibilidade
 * 
 * @type {React.Context}
 */
const AccessibilityContext = createContext();

/**
 * Hook personalizado para acessar o contexto de acessibilidade
 * 
 * @returns {Object} Objeto contendo fontSize e funções para alterá-lo
 */
export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility deve ser usado dentro de AccessibilityProvider');
  }
  return context;
};

/**
 * Provider do contexto de acessibilidade
 * 
 * Gerencia o estado do tamanho da fonte e aplica no documento
 * Salva a preferência no localStorage para persistência
 * 
 * @param {Object} props - Propriedades do componente
 * @param {React.ReactNode} props.children - Componentes filhos
 * @returns {JSX.Element} Provider do contexto
 */
export const AccessibilityProvider = ({ children }) => {
  // Tamanhos de fonte disponíveis (em porcentagem)
  const FONT_SIZES = {
    small: 87.5,    // 14px (base 16px)
    normal: 100,    // 16px (padrão)
    large: 112.5,   // 18px
    xlarge: 125,    // 20px
    xxlarge: 137.5 // 22px
  };

  // Carrega a preferência salva ou usa o tamanho normal
  const [fontSize, setFontSize] = useState(() => {
    const saved = localStorage.getItem('fontSize');
    return saved || 'normal';
  });

  /**
   * Aplica o tamanho da fonte no documento quando o estado muda
   */
  useEffect(() => {
    const size = FONT_SIZES[fontSize];
    document.documentElement.style.fontSize = `${size}%`;
    localStorage.setItem('fontSize', fontSize);
  }, [fontSize]);

  /**
   * Aumenta o tamanho da fonte
   * Avança para o próximo tamanho disponível
   */
  const increaseFontSize = () => {
    const sizes = Object.keys(FONT_SIZES);
    const currentIndex = sizes.indexOf(fontSize);
    if (currentIndex < sizes.length - 1) {
      setFontSize(sizes[currentIndex + 1]);
    }
  };

  /**
   * Diminui o tamanho da fonte
   * Volta para o tamanho anterior disponível
   */
  const decreaseFontSize = () => {
    const sizes = Object.keys(FONT_SIZES);
    const currentIndex = sizes.indexOf(fontSize);
    if (currentIndex > 0) {
      setFontSize(sizes[currentIndex - 1]);
    }
  };

  /**
   * Reseta o tamanho da fonte para o padrão
   */
  const resetFontSize = () => {
    setFontSize('normal');
  };

  const value = {
    fontSize,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    canIncrease: fontSize !== 'xxlarge',
    canDecrease: fontSize !== 'small'
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};


