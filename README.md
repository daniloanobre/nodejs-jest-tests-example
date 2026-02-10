# Node.js API with Docker and Tests

Example API with Node.js, Express, Docker and Jest for automated testing.

## How to run

### With Docker (Recommended)

```bash
# Build and start the container
docker-compose up --build

# Or in detached mode (background)
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the container
docker-compose down
```

### Without Docker

```bash
# Install dependencies
npm install

# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## Tests

### With Docker (Recommended)

```bash
# Run tests
docker-compose run --rm -e NODE_ENV=test api npm test

# Tests in watch mode (reruns on save)
docker-compose run --rm -e NODE_ENV=test api npm run test:watch

# Tests with coverage
docker-compose run --rm -e NODE_ENV=test api npm run test:coverage
```

### Without Docker

```bash
# Run tests
npm test

# Tests in watch mode (reruns on save)
npm run test:watch

# Tests with coverage
npm run test:coverage
```

## Documentation

Generate JSDoc documentation from code comments.

### With Docker

```bash
# Generate documentation
docker-compose run --rm api npm run docs

# Generate and serve documentation on http://localhost:8080
docker-compose run --rm api npm run docs:serve
```

**Note:** After running `docs:serve`, access the documentation at http://localhost:8080
Press `Ctrl+C` to stop the server.

### Without Docker

```bash
# Generate documentation
npm run docs

# Generate and serve documentation
npm run docs:serve
```

Documentation will be generated in the `docs/` folder.

## Endpoints

### GET /api/users
Returns list of users

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "João Silva",
      "email": "joao@example.com"
    }
  ],
  "count": 3
}
```

### POST /api/users
Creates a new user

**Body:**
```json
{
  "name": "New User",
  "email": "new@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Usuário criado com sucesso",
  "data": {
    "id": 1707577200000,
    "name": "New User",
    "email": "new@example.com"
  }
}
```

### GET /health
API health check

## Technologies

- Node.js 20
- Express
- Jest + Supertest
- JSDoc + Docdash (Documentation)
- Nodemon
- Docker
