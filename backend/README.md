# Agenda de Contatos - Backend API

Backend REST API for the Contact Management System (Agenda de Contatos).

## Project Overview

This is a Node.js/Express backend application built with TypeScript, providing a RESTful API for managing contacts with database persistence.

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: Microsoft SQL Server
- **Validation**: Zod
- **Security**: Helmet, CORS

## Project Structure

```
src/
├── api/                    # API controllers (feature implementations)
├── routes/                 # Route definitions
│   └── v1/                # API version 1
│       ├── externalRoutes.ts  # Public routes
│       └── internalRoutes.ts  # Protected routes
├── middleware/            # Express middleware
├── services/              # Business logic services
├── utils/                 # Utility functions
│   ├── database/         # Database utilities
│   ├── response/         # Response helpers
│   └── zodValidation/    # Validation schemas
├── constants/            # Application constants
├── instances/            # Service instances
├── config/               # Configuration
└── server.ts             # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- SQL Server instance available
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Set up database:
- Execute SQL scripts from `database/` folder
- Update database credentials in `.env`

### Development

Run development server with hot reload:
```bash
npm run dev
```

The API will be available at `http://localhost:3000/api/v1`

### Build

Build for production:
```bash
npm run build
```

### Production

Run production server:
```bash
npm start
```

## API Documentation

### Base URL

- Development: `http://localhost:3000/api/v1`
- Production: `https://your-domain.com/api/v1`

### Health Check

```
GET /health
```

Returns server health status.

### API Versioning

The API uses URL path versioning:
- `/api/v1/external/*` - Public endpoints
- `/api/v1/internal/*` - Protected endpoints (require authentication)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|----------|
| NODE_ENV | Environment mode | development |
| PORT | Server port | 3000 |
| DB_SERVER | Database server | localhost |
| DB_PORT | Database port | 1433 |
| DB_USER | Database user | sa |
| DB_PASSWORD | Database password | - |
| DB_NAME | Database name | agenda_contatos |
| CORS_ORIGINS | Allowed CORS origins | localhost:3000,localhost:5173 |

## Development Guidelines

### Code Standards

- Use TypeScript strict mode
- Follow ESLint configuration
- Use 2-space indentation
- Maximum line length: 120 characters
- Use single quotes for strings

### Naming Conventions

- Files: camelCase (e.g., `userService.ts`)
- API routes: kebab-case (e.g., `/contact-category`)
- Functions: camelCase with action verbs
- Constants: UPPER_SNAKE_CASE
- Types/Interfaces: PascalCase

### Database Integration

- All database operations use stored procedures
- Use `dbRequest` utility for database calls
- Implement proper error handling
- Follow multi-tenancy patterns with `idAccount`

## Testing

Test files are colocated with source files:
- Unit tests: `*.test.ts`
- Integration tests: `*Integration.ts`

## Error Handling

The API uses standardized error responses:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": {}
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Contributing

1. Create feature branch from `main`
2. Implement changes following code standards
3. Add tests for new functionality
4. Submit pull request with description

## License

ISC

## Support

For issues and questions, please create an issue in the repository.