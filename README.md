# Fleet Management API

Backend for a fleet management module: **vehicles**, **models**, **brands**, and **users**, with JWT authentication, Redis caching, RabbitMQ messaging, and a migration-versioned schema. Built as a take-home backend assessment.

## Tech stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 18+ |
| Framework | NestJS 11 |
| ORM | TypeORM |
| Database | SQL Server |
| Cache | Redis |
| Messaging | RabbitMQ |
| Auth | JWT |
| Tests | Jest |
| Local infra | Docker Compose |

## Architecture

- **Domain modules** (`vehicles`, `models`, `brands`, `users`, `auth`) following NestJS modular architecture, with a generic `BaseService` for CRUD and pagination.
- **Global JWT authentication**: every route is protected by default; only login is public (`@Public` decorator).
- **Redis cache** on vehicle queries (list and detail), with configurable TTL and automatic invalidation on create, update, and delete.
- **RabbitMQ messaging**: creating, updating, or deleting a vehicle publishes an event (`vehicle.created` / `vehicle.updated` / `vehicle.deleted`) that is consumed asynchronously, with manual ACK and a _dead-letter queue_ for failures.
- **Migrations** as the source of truth for the schema (`synchronize` disabled).
- **Metadata** `created_at`, `updated_at`, and `created_by` on every entity.
- Extra security: `helmet`, CORS restricted to `localhost`, rate limiting (`@nestjs/throttler`), and payload validation (`ValidationPipe` with `whitelist`).

## Prerequisites

- [Node.js](https://nodejs.org) 18 or later
- [Docker](https://www.docker.com) and Docker Compose

## Getting started

### 1. Install dependencies

    npm install

### 2. Configure environment variables

    cp .env.example .env

> Set a value for `JWT_SECRET`. The other values are ready for local use.

### 3. Start the infrastructure (SQL Server, Redis, RabbitMQ)

    docker compose up -d

This also runs the `sqlserver-init` service, which **creates the `fleet_management` database automatically** once SQL Server is healthy.

### 4. Run the migrations

    npm run migration:run

### 5. Seed initial data

    npm run seed

Creates the default user (from `SEED_USER_EMAIL` / `SEED_USER_PASSWORD`) and the brand → model → vehicle catalog from [`seed_vehicles.json`](./seed_vehicles.json).

### 6. Start the API

    npm run start:dev

The API runs on `http://localhost:3000` (configurable via `PORT`).

### 7. Authenticate and call the API

    curl -X POST http://localhost:3000/auth/login \
      -H "Content-Type: application/json" \
      -d '{"email":"<SEED_USER_EMAIL>","password":"<SEED_USER_PASSWORD>"}'

    curl http://localhost:3000/vehicles \
      -H "Authorization: Bearer <YOUR_TOKEN>"

## Environment variables

| Group | Variable | Description |
|---|---|---|
| App | `NODE_ENV` | Runtime environment |
| App | `PORT` | API port (default `3000`) |
| Database | `DB_HOST` / `DB_PORT` | SQL Server host and port |
| Database | `DB_USER` / `DB_PASSWORD` | Database credentials |
| Database | `DB_NAME` | Database name (`fleet_management`) |
| JWT | `JWT_SECRET` | Token signing secret |
| JWT | `JWT_EXPIRES_IN` | Token lifetime (e.g. `1d`) |
| Redis | `REDIS_HOST` / `REDIS_PORT` / `REDIS_PASSWORD` | Redis connection |
| Redis | `REDIS_CACHE_TTL` | Cache TTL in seconds |
| RabbitMQ | `RABBITMQ_USER` / `RABBITMQ_PASSWORD` | RabbitMQ credentials |
| RabbitMQ | `RABBITMQ_URI` | AMQP connection URI |
| Seed | `SEED_USER_EMAIL` / `SEED_USER_PASSWORD` | Credentials of the seeded user |

## CORS

CORS allows only `http://localhost:<PORT>` (same port as `PORT`, default `3000`), with methods `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, and `OPTIONS`, headers `Content-Type` and `Authorization`, and `credentials: true`. To allow other origins, adjust `enableCors` in [`src/main.ts`](./src/main.ts).

## Docker services

| Service | Port | Notes |
|---|---|---|
| SQL Server | `1433` | Main database |
| Redis | `6379` | Cache |
| RabbitMQ | `5672` | Messaging (AMQP) |
| RabbitMQ (UI) | `15672` | Management UI (`fleet` / `fleet`) |

## Migrations

The schema is versioned with TypeORM migrations (`synchronize` disabled).

    npm run migration:run       # apply pending migrations
    npm run migration:revert    # revert the last migration
    npm run migration:show      # show migration status
    npm run migration:generate -- src/config/database/migrations/<Name>

## Tests

    npm run test        # unit tests
    npm run test:cov    # coverage
    npm run test:e2e    # end-to-end tests

## Endpoints

Every route except login requires `Authorization: Bearer <token>`.

| Method | Route | Description |
|---|---|---|
| `POST` | `/auth/login` | Authentication (public) |
| `GET` | `/vehicles` | List vehicles (paginated: `?page=&limit=`) |
| `GET` | `/vehicles/:id` | Vehicle details |
| `POST` | `/vehicles` | Create a vehicle |
| `PATCH` | `/vehicles/:id` | Update a vehicle |
| `DELETE` | `/vehicles/:id` | Delete a vehicle |
| `GET/POST/PATCH/DELETE` | `/models` | Models CRUD |
| `GET/POST/PATCH/DELETE` | `/brands` | Brands CRUD |
| `GET/POST/PATCH/DELETE` | `/users` | Users CRUD |

## API documentation (Postman)

A Postman collection is available at the project root: [`Fleet-Management.postman_collection.json`](./Fleet-Management.postman_collection.json). It comes preconfigured with a `baseUrl` variable, a login request that stores the JWT in `{{token}}` automatically, and automatic capture of created IDs (`brandId`, `modelId`, `vehicleId`, `userId`) so requests can be chained.

> **Why no Swagger/OpenAPI:** interactive docs were not part of the assessment requirements, so `@nestjs/swagger` was left out to keep dependencies lean. It can be added later without architectural changes.

## Project structure

    src/
    ├── app.module.ts
    ├── main.ts
    ├── common/          # base service, base entity, shared DTOs and utilities
    ├── config/
    │   ├── database/    # TypeORM module, data source, seed and migrations
    │   ├── redis/       # cache module and service
    │   └── rabbitmq/    # messaging module
    └── modules/
        ├── auth/        # login, JWT guard and decorators
        ├── users/
        ├── brands/
        ├── models/
        └── vehicles/

## Scripts

| Script | Description |
|---|---|
| `npm run start:dev` | Start the API in watch mode |
| `npm run build` | Build the project |
| `npm run seed` | Seed initial data |
| `npm run migration:run` | Apply migrations |
| `npm run migration:revert` | Revert the last migration |
| `npm run migration:generate -- <path>` | Generate a new migration |
| `npm run schema:drop` | Drop the whole database schema |
| `npm run test` | Run tests |
| `npm run lint` | Run the linter |
