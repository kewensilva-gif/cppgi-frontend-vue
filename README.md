# CLIFQ Web — Frontend de Gestão de Laboratórios

> Aplicação web em Nuxt 3 (Vue 3) para o sistema CLIFQ — Condomínio de Laboratórios Integrados de Física e Química. Interface para gerenciamento de equipamentos, empréstimos e perfis de usuário.

[![Nuxt 3](https://img.shields.io/badge/Nuxt-3-00DC82?logo=nuxt.js&logoColor=white)](https://nuxt.com/)
[![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

---

## Sumário

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Instalação e Execução](#instalação-e-execução)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Layouts e Rotas](#layouts-e-rotas)
- [Autenticação](#autenticação)
- [Controle de Acesso](#controle-de-acesso)

---

## Sobre o Projeto

O **CLIFQ Web** é o frontend do sistema de gestão de laboratórios que consome a API Laravel (**cppgi-backend-laravel**). A aplicação permite:

- Navegação pública com informações institucionais
- Cadastro e login de usuários
- Visualização e cadastro de equipamentos com imagens
- Solicitação e acompanhamento de empréstimos de equipamentos
- Painel administrativo com gestão completa de empréstimos

---

## Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| **Homepage pública** | Carrossel de banners, seção de notícias, navbar responsiva |
| **Autenticação** | Login, registro (nome, CPF, matrícula, telefone), recuperação de senha |
| **Equipamentos** | Listagem com paginação, detalhes, criação/edição (admin), modal de empréstimo |
| **Empréstimos** | Listagem com status coloridos, ações (aprovar, recusar, retirada, devolução) |
| **Meus Empréstimos** | Visualização dos empréstimos do usuário logado |
| **Perfil** | Visualização e edição de dados pessoais |
| **Sistema de alertas** | Toasts e notificações globais com persistência |
| **Controle por roles** | UI condicional baseada no papel do usuário |

---

## Tecnologias

| Categoria | Tecnologia |
|---|---|
| **Framework** | Nuxt 3 (Vue 3, file-based routing) |
| **Linguagem** | TypeScript / JavaScript |
| **Estado** | Pinia + pinia-plugin-persistedstate |
| **HTTP** | Axios (com suporte a CSRF/Sanctum) |
| **Estilização** | Tailwind CSS 3 + Bootstrap Icons |
| **Auth Backend** | Laravel Sanctum (CSRF cookie + Bearer token) |
| **Build** | Vite (via Nuxt) |

---

## Instalação e Execução

### Pré-requisitos

- Node.js 18+
- Backend CLIFQ API rodando (Laravel, porta 8000 por padrão)

### Setup

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd cppgi-frontend-vue

# Copie o .env
cp .env.example .env
# Configure API_URL no .env (padrão: http://localhost:8000)

# Instale dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em **http://localhost:3000**.

### Build para produção

```bash
npm run build
npm run preview  # Preview local
```

---

## Estrutura de Pastas

```
cppgi-frontend-vue/
├── app.vue                          # Root: NuxtLayout + NuxtPage
├── nuxt.config.ts                   # Config (API URL, plugins, Tailwind)
├── tailwind.config.js               # Cores customizadas, fontes
├── .env.example                     # API_URL
│
├── layouts/
│   ├── default.vue                  # Layout público (header, footer)
│   ├── auth.vue                     # Layout autenticado (sidebar, logout)
│   └── authforms.vue                # Layout de formulários de auth
│
├── pages/
│   ├── index.vue                    # Homepage (carrossel + notícias)
│   ├── login/                       # Tela de login
│   ├── register/                    # Tela de registro
│   ├── forgot-password/             # Recuperação de senha
│   ├── reset-password/              # Reset de senha
│   └── auth/                        # Área protegida
│       ├── index.vue                # Dashboard
│       ├── equipaments/             # CRUD de equipamentos
│       │   ├── index.vue            # Listagem
│       │   ├── create/              # Criação
│       │   ├── edit/                # Edição
│       │   └── show/               # Detalhes
│       ├── loans/                   # Gestão de empréstimos
│       │   ├── index.vue            # Todos os empréstimos (admin)
│       │   ├── my_loans/            # Meus empréstimos
│       │   └── show/               # Detalhes do empréstimo
│       └── profile/                 # Perfil do usuário
│           ├── index.vue            # Visualização
│           └── edit/                # Edição
│
├── components/                      # Componentes reutilizáveis
│   ├── NavBar.vue                   # Navbar responsiva
│   ├── SideBar.vue                  # Sidebar colapsável
│   ├── Carrossel.vue                # Carrossel de imagens
│   ├── Footer.vue                   # Rodapé
│   └── ...
│
├── stores/                          # Pinia stores
│   ├── auth.js                      # Estado de autenticação
│   ├── alerts.js                    # Notificações
│   └── globalsVariables.js          # Estado UI (sidebar, seleções)
│
├── middleware/                       # Route guards
│   ├── auth.js                      # Redireciona para /login se não autenticado
│   └── noAuth.js                    # Redireciona para /auth se já autenticado
│
├── plugins/
│   ├── axios.ts                     # Axios com interceptors (CSRF + Bearer)
│   └── fetch.ts                     # $fetchApi wrapper (SSR-compatible)
│
└── composables/
    └── useToast.js                  # Composable de toast notifications
```

---

## Layouts e Rotas

| Layout | Rotas | Descrição |
|---|---|---|
| `default` | `/`, páginas públicas | Header com navbar, footer, link para login |
| `authforms` | `/login`, `/register`, `/forgot-password` | Card centralizado com logo |
| `auth` | `/auth/*` | Sidebar com menu, área protegida |

---

## Autenticação

A autenticação usa **Laravel Sanctum** com dois mecanismos:

1. **CSRF Cookie** — obtido automaticamente via `GET /sanctum/csrf-cookie`
2. **Bearer Token** — armazenado no Pinia store (persistido em localStorage)

O plugin Axios intercepta todas as requisições para adicionar o token no header `Authorization`.

---

## Controle de Acesso

| Role ID | Nome | Funcionalidades |
|---|---|---|
| 1 | **Admin** | Acesso completo (CRUD equipamentos, gerenciar todos os empréstimos) |
| 2 | **Coordenador** | Criar/editar equipamentos, autorizar empréstimos |
| 3 | **Técnico** | Visualizar equipamentos, solicitar empréstimos |

Elementos da UI (botões, menus) são exibidos condicionalmente com base no `role_id` do usuário.

---

## Variáveis de Ambiente

| Variável | Descrição | Valor padrão |
|---|---|---|
| `API_URL` | URL da API Laravel (backend) | `http://localhost:8000` |

---

<p align="center">
  Feito com Nuxt 3 + Vue 3 + Tailwind CSS
</p>
