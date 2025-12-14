# Apresentação:

Este projeto foi desenvolvido para avaliação do Sprint da disciplina de Desenvolvimento Front-end Avançado.

# CineExplore

Sistema de catálogo de filmes desenvolvido em React com Vite, implementando roteamento, componentização e hooks de navegação.

## Requisitos Implementados

### Componentização (4+ componentes reutilizáveis)

- **Tag.jsx**: Componente para exibir gênero ou nota do filme
- **Loader.jsx**: Componente de feedback visual durante carregamento
- **MovieCard.jsx**: Card completo de filme com aninhamento de componentes
- **Header.jsx**: Cabeçalho fixo com navegação e busca

### Roteamento de Páginas (3 páginas + 404)

- **Home**: Página inicial com filmes em destaque
- **Catalog**: Catálogo completo com busca
- **Details**: Detalhes do filme usando useParams
- **NotFound404**: Página de erro 404

### Hooks de Navegação

- **useParams**: Usado em `Details.jsx` para capturar o ID da URL
- **useNavigate**: Usado em múltiplos componentes para navegação
- **useLocation**: Usado em `Header.jsx` para destacar rota ativa

### Funcionalidades

- Simulação de requisição com delay de 1.5s (useEffect + setTimeout)
- Mensagem condicional "Nenhum filme encontrado" no catálogo
- Busca por query string (`/catalogo?q=termo`)
- Design responsivo com CSS Grid e Flexbox

## Para Executar

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

## 📁 Estrutura do Projeto

```
cineexplore/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   │   ├── Tag.jsx
│   │   ├── Loader.jsx
│   │   ├── MovieCard.jsx
│   │   └── Header.jsx
│   ├── pages/           # Páginas da aplicação
│   │   ├── Home.jsx
│   │   ├── Catalog.jsx
│   │   ├── Details.jsx
│   │   └── NotFound404.jsx
│   ├── data/            # Dados estáticos
│   │   └── db.json
│   ├── App.jsx          # Configuração de rotas
│   └── main.jsx         # Ponto de entrada
├── package.json
└── vite.config.js
```

## Tecnologias Utilizadas

- **React 18**: Biblioteca JavaScript para construção de interfaces
- **Vite**: Build tool e dev server
- **React Router DOM 6**: Roteamento de páginas
- **CSS3**: Estilização responsiva

## Documentação das Funções

Todas as funções e componentes estão documentados com JSDoc, incluindo:

- Descrição da funcionalidade
- Parâmetros recebidos
- Tipo de retorno
- Exemplos de uso quando aplicável

## Design Responsivo

O projeto foi desenvolvido com foco em responsividade:

- Desktop: Layout em grid com múltiplas colunas
- Tablet: Adaptação automática do grid
- Mobile: Layout otimizado para telas pequenas
