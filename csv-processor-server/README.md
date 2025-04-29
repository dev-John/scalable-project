# 💻 CSV Processor Server

## 📋 Requirements

- Node.js (version 20.10.0 or higher)
- Docker and Docker Compose

## 📦 Installation

1. Install NPM dependencies

```bash
  npm install
```

2. Set docker containers up

```bash
  docker compose up -d
```

3. Run database migrations

```bash
  npm run db:migrate
```

4. Run the server

```bash
  npm run start:dev
```

## 📜 Documentation

After running the server, open the browser on `http://localhost:3000/api/docs` to see the Swagger documentation.
