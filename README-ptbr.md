# Market Dashboard

Aplicação fullstack para visualização de dados de mercado em tempo real com autenticação de usuário, rotas protegidas por JWT e pipelines automatizados de ingestão de dados.

## Stack de Tecnologias

| Camada     | Tecnologia                          |
|-----------|-------------------------------------|
| Backend   | Node.js 20, Express, bcrypt, JWT    |
| Frontend  | React 18, React Router, Fetch API   |
| Database  | PostgreSQL 16                       |
| Infra     | Docker, Docker Compose              |

## Funcionalidades

- Registro e login de usuário com autenticação JWT
- Dashboard de dados de mercado — Mercados emergentes, VIX, Futuros
- Agendador em background que gera dados mock em intervalos configuráveis
- Camada pluggable de integração com APIs externas (pronta para fontes reais de dados)
- UI com atualização automática (intervalo de 30s)
- Ambiente de desenvolvimento baseado em Docker

## Estrutura do Projeto

```
.
├── backend/
│   ├── src/
│   │   ├── config/          # Pool de conexões com banco
│   │   ├── controllers/     # Handlers de requisição
│   │   ├── middleware/      # Verificação JWT
│   │   ├── routes/          # Definições de rotas Express
│   │   ├── services/        # Regras de negócio
│   │   └── server.js        # Ponto de entrada
│   ├── db/migrations/        # Migrations SQL
│   ├── .env.example
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/      # Componentes UI reutilizáveis
│   │   ├── context/         # Provider de contexto de autenticação
│   │   ├── pages/           # Componentes de página
│   │   └── services/        # Cliente de API
│   └── public/
├── docker-compose.yml
└── .gitignore
```

## Começando

### Pré-requisitos

- Docker & Docker Compose
- Node.js 18+ (somente frontend; o backend roda dentro do Docker)

### 1. Iniciar backend e banco de dados

```bash
docker compose up --build
```

Isso inicia:
- PostgreSQL na porta `5432`
- API Express na porta `3000`

As migrations rodam automaticamente na primeira inicialização via `docker-entrypoint-initdb.d`.

### 2. Iniciar frontend

```bash
cd frontend
npm install
npm start
```

Abra `http://localhost:3001`. O dev server do CRA faz proxy de requisições `/api` para o backend em `http://localhost:3000`.

### Variáveis de Ambiente

| Variável              | Padrão      | Descrição                                  |
|-----------------------|-------------|--------------------------------------------|
| `NODE_ENV`            | development |                                            |
| `PORT`                | 3000        | Porta do backend                           |
| `DB_HOST`             | localhost   | Host do PostgreSQL                         |
| `DB_PORT`             | 5432        | Porta do PostgreSQL                        |
| `DB_USER`             | postgres    | Usuário do banco                           |
| `DB_PASSWORD`         | postgres    | Senha do banco                             |
| `DB_NAME`             | app_db      | Nome do banco                              |
| `JWT_SECRET`          | *(obrigatório)* | Segredo para assinatura de tokens JWT |
| `FETCH_INTERVAL_MIN`  | 1           | Intervalo de atualização dos dados mock   |

Copie `backend/.env.example` para `backend/.env` para o ambiente de desenvolvimento local.

## Visão da API

### Autenticação

| Método | Endpoint              | Corpo                             | Descrição                |
|--------|-----------------------|-----------------------------------|--------------------------|
| POST   | `/api/users`          | `name, email, phone, username, password` | Registrar um novo usuário |
| POST   | `/api/auth/login`     | `identifier, password`            | Login (email ou username)  |

### Dados de Mercado (rotas públicas)

| Método | Endpoint                        | Descrição                              |
|--------|---------------------------------|----------------------------------------|
| GET    | `/api/market/emergentes`        | Lista todos os dados de mercados emergentes |
| GET    | `/api/market/vix`               | Lista todos os dados do VIX            |
| GET    | `/api/market/futuros`           | Lista todos os dados de futuros        |
| GET    | `/api/market/:table/latest`     | Registro mais recente por tabela       |
| GET    | `/health`                       | Health check                           |

### Rotas Protegidas

| Método | Endpoint              | Descrição                      |
|--------|-----------------------|--------------------------------|
| GET    | `/api/dashboard`      | Informações do usuário autenticado |

Rotas protegidas exigem o header `Authorization: Bearer <token>`.

## Fluxo de Autenticação

1. **Registro** — POST `/api/users` com os dados do usuário. A senha éhasheada com bcrypt (10 rounds) antes de ser salva.
2. **Login** — POST `/api/auth/login` com `identifier` (email ou username) e `password`.
3. **JWT emitido** — A resposta contém um token assinado com validade de 8 horas e payload `{ sub: userId, username }`.
4. **Acesso** — Inclua `Authorization: Bearer <token>` nas requisições subsequentes. O `authMiddleware` valida e decodifica o token antes de chegar aos handlers protegidos.

### Exemplos de Requisições

```bash
# Registro
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"João","email":"joao@exemplo.com","phone":"5511999999999","username":"joaosilva","password":"senha123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"identifier":"joao@exemplo.com","password":"senha123"}'

# Rota protegida
curl http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer <token>"
```

## Integrando Dados Reais de Mercado

O `dataScheduler` atualmente usa dados mock. Para conectar APIs reais:

1. Defina a URL da API em `backend/src/services/dataIngester.js`:
   ```js
   this.vixApi = new ExternalApi('https://sua-api.com/v1');
   ```
2. Descomente a chamada de início do agendador no `server.js`.
3. O ingester buscará e persistirá os dados no intervalo configurado.
