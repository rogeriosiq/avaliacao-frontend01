# GitHub Explorer – React + Vite

Aplicação React que consome a API pública do GitHub para buscar usuários, visualizar dados e repositórios com ordenação e página de detalhes.

## Requisitos
- Node 18+ (recomendado Node 20 para evitar avisos do Vite mais recente)

## Instalação
```bash
npm install
```

## Executar em desenvolvimento
```bash
npm run dev
```

## Testes
```bash
npm test
```

## Funcionalidades
- Busca de usuário pelo login
- Exibição de avatar, seguidores, seguindo, email (quando disponível) e bio
- Listagem de repositórios públicos com ordenação por: estrelas (desc/asc), nome e data de atualização
- Página de detalhes do repositório com nome, descrição, estrelas, linguagem e link externo

## Tecnologias
- React com Hooks e Context API
- Vite
- Tailwind CSS
- React Router
- Axios
- Vitest + Testing Library

## Observações
- Não utiliza Bootstrap nem jQuery
- Layout responsivo (a partir de 320x480)
- Tratamento de loading, erro e estados vazios
