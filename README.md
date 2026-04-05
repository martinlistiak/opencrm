# OpenCRM

A modern, open-source CRM system built with React, Rust, and PostgreSQL.

## Features

- **Candidate Management**: Track and manage job candidates
- **Position Management**: Create and manage job positions
- **Pipeline Management**: Visualize and manage hiring pipelines
- **User Authentication**: Secure login and role-based access control
- **Dashboard**: Analytics and reporting
- **File Uploads**: Resume and document management

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS
- **Backend**: Rust, Axum, SQLx
- **Database**: PostgreSQL 16
- **Containerization**: Docker, Docker Compose

## Quick Start with Docker

The easiest way to get started is using Docker Compose:

### Prerequisites

- Docker and Docker Compose installed on your system
- Git

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/martinlistiak/opencrm.git
   cd opencrm
   ```

2. **Start the application**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:8080
   - Backend API: http://localhost:3000/api
   - PostgreSQL: localhost:5432

4. **Default credentials**
   - Email: admin@opencrm.local
   - Password: admin123

   **⚠️ IMPORTANT**: Change the default password immediately in production!

### Docker Services

The `docker-compose.yml` file includes three services:

1. **postgres**: PostgreSQL 16 database with persistent storage
2. **backend**: Rust backend API server
3. **frontend**: React frontend served via Nginx

### Environment Variables

Copy `.env.docker` to `.env` and modify as needed:

```bash
cp .env.docker .env
```

Key environment variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `POSTGRES_USER` | Database username | `opencrm` |
| `POSTGRES_PASSWORD` | Database password | `opencrm_docker_password` |
| `POSTGRES_DB` | Database name | `opencrm` |
| `JWT_SECRET` | Secret for JWT tokens | `change-this-to-a-random-secret-in-production` |
| `RUST_LOG` | Logging level | `info,opencrm=debug` |

### Health Checks

All services include health checks:

- **PostgreSQL**: Checks database connectivity
- **Backend**: Checks `/api/health` endpoint
- **Frontend**: Checks Nginx availability

### Data Persistence

- **Database data**: Stored in `postgres_data` volume
- **Uploads**: Stored in `backend_uploads` volume

### Stopping the Application

```bash
docker-compose down
```

To remove volumes (⚠️ This will delete all data):

```bash
docker-compose down -v
```

## Development Setup

### Prerequisites

- Node.js 22+ and Yarn
- Rust 1.83+
- PostgreSQL 16

### Backend Setup

```bash
cd backend
cargo build
```

### Frontend Setup

```bash
cd frontend
yarn install
yarn dev
```

### Database Setup

1. Create a PostgreSQL database
2. Copy `.env.example` to `.env` and configure `DATABASE_URL`
3. Run migrations (they run automatically on backend startup)

## API Documentation

The backend provides a RESTful API with the following endpoints:

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user
- `GET /api/positions` - List positions
- `POST /api/positions` - Create position
- `GET /api/candidates` - List candidates
- `POST /api/candidates` - Create candidate
- `GET /api/dashboard/stats` - Get dashboard statistics

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For issues and feature requests, please open an issue on GitHub.