# MicroDash API

The backend API for MicroDash, a customizable dashboard platform built with Node.js, Express, and Drizzle ORM.

## Features

- User authentication (JWT)
- Dashboard management
- Widget CRUD operations
- PostgreSQL database
- Swagger API documentation

## Tech Stack

- Node.js
- Express.js
- TypeScript
- Drizzle ORM
- PostgreSQL
- JWT Authentication
- bcrypt
- CORS

## Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Set up PostgreSQL database

3. Create environment file `.env`:
   ```
   PORT=4040
   JWT_SECRET=your-secret-key
   PGUSER=your-db-user
   PGHOST=localhost
   PGDATABASE=microdash
   PGPASSWORD=your-db-password
   PGPORT=5432
   ```

4. Run database migrations:
   ```bash
   pnpm migrate:push
   ```

5. Start development server:
   ```bash
   pnpm dev
   ```

6. API will be available at [http://localhost:4040](http://localhost:4040)

7. API documentation at [http://localhost:4040/api-docs](http://localhost:4040/api-docs)

## Build

```bash
pnpm build
pnpm start
```

## Scripts

- `pnpm dev` - Start development server with nodemon
- `pnpm build` - Build TypeScript
- `pnpm start` - Start production server
- `pnpm migrate:generate` - Generate migrations
- `pnpm migrate:push` - Push migrations to database

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Dashboards
- `GET /api/dashboard/list` - Get user's dashboards
- `POST /api/dashboard/create` - Create new dashboard
- `PATCH /api/dashboard/:id` - Update dashboard

### Widgets
- `GET /api/widget/:dashboardId/widgets` - Get widgets for dashboard
- `POST /api/widget/:dashboardId/widgets` - Create widget
- `PATCH /api/widget/:dashboardId/widgets/:widgetId` - Update widget
- `DELETE /api/widget/:dashboardId/widgets/:widgetId` - Delete widget

## Database Schema

- Users: id, name, email, password, created_at, updated_at
- Dashboards: id, user_id, name, theme_settings, is_public, created_at, updated_at
- Widgets: id, dashboard_id, type, position_x, position_y, width, height, z_index, data, created_at, updated_at

## Project Structure

```
src/
├── config/       # Configuration files
├── controllers/  # Route controllers
├── middleware/   # Express middleware
├── routes/       # API routes
├── services/     # Business logic
├── types/        # TypeScript types
└── drizzle/      # Database schema and migrations
```