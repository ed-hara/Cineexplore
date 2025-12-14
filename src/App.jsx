import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import Header from './components/Header';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Details from './pages/Details';
import NotFound404 from './pages/NotFound404';
import './App.css';

/**
 * Componente principal da aplicação CineExplore
 * 
 * Configura todas as rotas da aplicação usando React Router
 * Inclui o provider de acessibilidade para controle de tamanho de fonte
 * 
 * @returns {JSX.Element} Aplicação renderizada
 */
function App() {
  return (
    <AccessibilityProvider>
      <BrowserRouter>
        <div className="app">
          <Header />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/filme/:id" element={<Details />} />
              <Route path="*" element={<NotFound404 />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AccessibilityProvider>
  );
}

export default App;
