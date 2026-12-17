# FlyRank Containerized Task API

A RESTful Task Management API built using **Node.js, Express.js, PostgreSQL, and Docker Compose**.

This project demonstrates how to containerize an Express application and PostgreSQL database, connect them through Docker Compose, and persist data using Docker volumes.

## Tech Stack

- Node.js
- Express.js
- PostgreSQL 17
- node-postgres (`pg`)
- Docker
- Docker Compose

## Features

- Complete CRUD operations for tasks.
- PostgreSQL database running inside Docker.
- Automatic database and table initialization.
- Three sample tasks seeded only when the table is empty.
- Parameterized SQL queries.
- Input validation and appropriate HTTP status codes.
- Persistent database storage using Docker volumes.
- One-command application startup using Docker Compose.
- Database health check before API startup.

## Project Structure

```text
flyrank-containerized-api/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── repositories/
│   │   └── taskRepository.js
│   ├── routes/
│   │   └── taskRoutes.js
│   └── server.js
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── compose.yaml
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone https://github.com/geom9876q-prog/flyrank-containerized-api.git
cd flyrank-containerized-api
```

### 2. Configure environment variables

Create a `.env` file using `.env.example` as a reference.

```env
DATABASE_URL=postgres://postgres:dev@localhost:5433/tasks
PORT=4002
```

The `.env` file is ignored by Git.

### 3. Start the application

Run:

```bash
docker compose up --build
```

Docker Compose starts both the Express API and PostgreSQL database.

The API is available at:

`http://localhost:4002`

### 4. Stop the application

```bash
docker compose down
```

Database data persists using the named Docker volume.

To remove the database volume as well:

```bash
docker compose down -v
```

**Warning:** The last command permanently removes the Compose-managed database volume and its data.

## API Endpoints

Base URL: `http://localhost:4002`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API and database connectivity |
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Example Requests

### Create a task

```http
POST /tasks
Content-Type: application/json
```

```json
{
  "title": "Learn Docker"
}
```

### Retrieve all tasks

```bash
curl -i http://localhost:4002/tasks
```

### Update a task

```http
PUT /tasks/1
Content-Type: application/json
```

```json
{
  "title": "Master PostgreSQL",
  "done": true
}
```

### Delete a task

```http
DELETE /tasks/1
```

## Database

PostgreSQL runs inside a Docker container using the official PostgreSQL 17 image.

The `tasks` table contains:

| Column | Type | Description |
|---|---|---|
| id | SERIAL | Primary key |
| title | TEXT | Task title |
| done | BOOLEAN | Task completion status |

The application automatically creates the table if it does not exist and inserts three sample tasks only when the table is empty.

## Docker Architecture

The application uses two Docker Compose services:

- **api:** Node.js and Express application.
- **db:** PostgreSQL database.

The API connects to PostgreSQL using the Compose service hostname `db` rather than `localhost`.

A named Docker volume called `taskdata` ensures that database records survive container restarts.

## Persistence Testing

Database persistence was verified by:

1. Creating tasks through the API.
2. Stopping the application.
3. Running `docker compose down`.
4. Starting the application again using `docker compose up --build`.
5. Confirming that previously created tasks remained available.

## Security

- Database credentials are supplied through environment variables.
- `.env` is excluded from Git.
- `.env.example` provides placeholder configuration.
- `.dockerignore` prevents local secrets and dependencies from entering the Docker build context.
- SQL queries use parameterized inputs.

## Project

Developed as part of the FlyRank AI Backend Internship — Containerize Your Stack assignment.