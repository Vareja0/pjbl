# Sistema de Gerenciamento de Eventos Acadêmicos

Uma aplicação CRUD full-stack para gerenciamento de eventos acadêmicos (palestras, seminários, workshops, conferências, etc.).

**Aluno:** Riscala Miguel Fadel Neto  
**Curso:** Ciência da Computação 5A

---

## Tecnologias

- **Frontend:** React 18 + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **Banco de dados:** MySQL 8

---

## Executando com Docker (recomendado)

### Pré-requisitos

- [Docker](https://docs.docker.com/get-docker/) e [Docker Compose](https://docs.docker.com/compose/install/) instalados

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/Vareja0/pjbl.git
cd pjbl

# 2. Inicie todos os serviços (banco de dados, backend, frontend)
docker compose up --build
```

Pronto. Os arquivos SQL em `sql/` são importados automaticamente na primeira execução.

| Serviço   | URL                       |
|-----------|---------------------------|
| Frontend  | http://localhost          |
| Backend   | http://localhost:3001/api |

Para parar:

```bash
docker compose down
```

Para parar e remover o volume do banco de dados (reset completo):

```bash
docker compose down -v
```

---

## Executando sem Docker

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18+
- MySQL 8 rodando localmente

### 1. Configuração do banco de dados

Conecte-se à sua instância MySQL e importe o dump:

```bash
mysql -u root -p < dump.sql
```

### 2. Backend

```bash
cd server

# Instale as dependências
npm install

# Crie o arquivo de ambiente
cp .env.example .env
```

Edite `server/.env` com suas credenciais do MySQL:

```env
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=academic_events
CLIENT_ORIGIN=http://localhost:5173
```

Inicie o servidor:

```bash
# Desenvolvimento (reload automático)
npm run dev

# Produção
npm start
```

A API estará disponível em `http://localhost:3001/api`.

### 3. Frontend

Abra um novo terminal:

```bash
cd client

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

---

## Endpoints da API

| Método | Endpoint          | Descrição                                        |
|--------|-------------------|--------------------------------------------------|
| GET    | /api/events       | Lista todos os eventos (suporta `?page=&limit=`) |
| GET    | /api/events/:id   | Retorna um evento específico                     |
| POST   | /api/events       | Cria um evento                                   |
| PUT    | /api/events/:id   | Atualiza um evento                               |
| DELETE | /api/events/:id   | Remove um evento                                 |

---

## Estrutura do Projeto

```
pjbl/
├── client/          # Frontend React (Vite)
├── server/          # Backend Express
├── sql/
│   ├── 01_schema.sql   # Criação do banco e tabelas
│   └── 02_seed.sql     # Dados de exemplo (8–15 registros)
├── dump.sql             # Dump completo do banco de dados
├── docker-compose.yml
└── README.md
```
