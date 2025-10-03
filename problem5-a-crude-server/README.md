# CRUD Server with Express.js and TypeScript

A simple CRUD API server built with Express.js, TypeScript, and SQLite using Prisma ORM.

## Features

- Create, Read, Update, and Delete resources
- SQLite database for data persistence
- Input validation using Zod
- Error handling middleware
- Request logging
- Filtering and pagination for list endpoint

## Prerequisites

- Node.js (v14 or higher)
- npm

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
npx prisma migrate dev
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:
```
PORT=3000
DATABASE_URL="file:./dev.db"
```

## Running the Application

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

## API Endpoints

### Create a Resource
- **POST** `/api/resources`
- Body:
```json
{
  "name": "string",
  "description": "string (optional)"
}
```

### List Resources
- **GET** `/api/resources`
- Query Parameters:
  - `name`: Filter by name (optional)
  - `skip`: Number of records to skip (default: 0)
  - `take`: Number of records to take (default: 10)

### Get Resource Details
- **GET** `/api/resources/:id`

### Update Resource
- **PUT** `/api/resources/:id`
- Body:
```json
{
  "name": "string",
  "description": "string (optional)"
}
```

### Delete Resource
- **DELETE** `/api/resources/:id`

## Error Handling

The API returns appropriate HTTP status codes:
- 200: Success
- 201: Created
- 204: No Content (after deletion)
- 400: Bad Request (validation errors)
- 404: Not Found
- 500: Internal Server Error

## Project Structure

```
src/
├── controllers/
│   └── resourceController.ts
├── middleware/
│   ├── errorHandler.ts
│   └── validateResource.ts
├── routes/
│   └── index.ts
├── schemas/
│   └── resourceSchema.ts
└── index.ts
```