# Blog API

A RESTful Blog API built with **Node.js** and **Express.js**, using a local `posts.json` file for data persistence. Supports full CRUD, search, author filtering, and pagination.

---

## Table of Contents

- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Setup & Installation](#setup--installation)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Query Parameters](#query-parameters)
- [Example Requests](#example-requests)
- [Error Responses](#error-responses)
- [Data Model](#data-model)

---

## Project Structure

```
blog-api/
│
├── controllers/
│   └── postController.js       # Route handler functions
│
├── routes/
│   └── postRoutes.js           # Express router definitions
│
├── services/
│   └── postService.js          # Business logic (CRUD operations)
│
├── utils/
│   └── fileHandler.js          # readPosts() / writePosts() helpers
│
├── data/
│   └── posts.json              # Local JSON storage (auto-created if missing)
│
├── middleware/
│   └── validationMiddleware.js # Input validation for create / update
│
├── index.js                    # Express app entry point
├── package.json
└── README.md
```

---

## Tech Stack

| Tool          | Purpose               |
| ------------- | --------------------- |
| Node.js       | JavaScript runtime    |
| Express.js    | HTTP server & routing |
| fs (built-in) | JSON file storage     |

---

## Setup & Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- npm (comes with Node.js)

### Steps

```bash
# 1. Navigate to the project folder
cd blog-api

# 2. Install dependencies
npm install
```

---

## Running the Server

```bash
# Production / normal start
npm start

# Development mode (auto-restarts on file changes — requires nodemon)
npm run dev
```

The server starts at: **http://localhost:3000**

> To change the port, set the `PORT` environment variable:
>
> ```bash
> PORT=5000 npm start   # macOS / Linux
> $env:PORT=5000; npm start  # Windows PowerShell
> ```

---

## API Endpoints

Base URL: `http://localhost:3000/api`

| Method | Endpoint         | Description             | Status Codes  |
| ------ | ---------------- | ----------------------- | ------------- |
| GET    | `/api/posts`     | Get all posts           | 200           |
| GET    | `/api/posts/:id` | Get a single post       | 200, 404      |
| POST   | `/api/posts`     | Create a new post       | 201, 400      |
| PUT    | `/api/posts/:id` | Update an existing post | 200, 400, 404 |
| DELETE | `/api/posts/:id` | Delete a post           | 204, 404      |
| GET    | `/api/health`    | Health check            | 200           |

---

## Query Parameters

Available on `GET /api/posts`:

| Parameter | Type   | Description                                              | Example            |
| --------- | ------ | -------------------------------------------------------- | ------------------ |
| `search`  | string | Filter posts whose **title** contains the keyword        | `?search=node`     |
| `author`  | string | Filter posts by **exact author name** (case-insensitive) | `?author=John Doe` |
| `page`    | number | Page number (1-based). Use together with `limit`         | `?page=1&limit=2`  |
| `limit`   | number | Number of posts per page. Use together with `page`       | `?page=2&limit=2`  |

Parameters can be combined: `?search=node&author=John Doe&page=1&limit=5`

---

## Example Requests

### GET all posts

```http
GET /api/posts
```

**Response 200:**

```json
{
  "posts": [
    {
      "id": 1,
      "title": "Getting Started with Node.js",
      "content": "...",
      "author": "John Doe",
      "createdAt": "2025-12-11T10:30:00.000Z",
      "updatedAt": "2025-12-11T10:30:00.000Z"
    }
  ],
  "total": 4
}
```

---

### GET all posts with pagination

```http
GET /api/posts?page=1&limit=2
```

**Response 200:**

```json
{
  "posts": [...],
  "pagination": {
    "total": 4,
    "page": 1,
    "limit": 2,
    "totalPages": 2
  }
}
```

---

### GET all posts filtered by author & search

```http
GET /api/posts?author=John Doe&search=node
```

---

### GET a single post

```http
GET /api/posts/1
```

**Response 200:**

```json
{
  "id": 1,
  "title": "Getting Started with Node.js",
  "content": "Node.js is a powerful JavaScript runtime...",
  "author": "John Doe",
  "createdAt": "2025-12-11T10:30:00.000Z",
  "updatedAt": "2025-12-11T10:30:00.000Z"
}
```

---

### POST — create a new post

```http
POST /api/posts
Content-Type: application/json

{
  "title": "My New Post",
  "content": "This is the post content.",
  "author": "Jane Smith"
}
```

> `author` is optional — defaults to `"Anonymous"` if omitted.

**Response 201:**

```json
{
  "id": 5,
  "title": "My New Post",
  "content": "This is the post content.",
  "author": "Jane Smith",
  "createdAt": "2026-01-15T12:00:00.000Z",
  "updatedAt": "2026-01-15T12:00:00.000Z"
}
```

---

### PUT — update a post (partial update supported)

```http
PUT /api/posts/5
Content-Type: application/json

{
  "title": "My Updated Post Title"
}
```

**Response 200:**

```json
{
  "id": 5,
  "title": "My Updated Post Title",
  "content": "This is the post content.",
  "author": "Jane Smith",
  "createdAt": "2026-01-15T12:00:00.000Z",
  "updatedAt": "2026-01-15T13:00:00.000Z"
}
```

---

### DELETE — delete a post

```http
DELETE /api/posts/5
```

**Response:** `204 No Content` (empty body)

---

## Error Responses

### 400 Bad Request — validation failure

```json
{
  "error": "Validation failed",
  "details": ["title is required and must be a non-empty string"]
}
```

### 404 Not Found

```json
{
  "error": "Post not found"
}
```

### 500 Internal Server Error

```json
{
  "error": "Failed to create post"
}
```

---

## Data Model

```json
{
  "id": 1,
  "title": "Post title",
  "content": "Post body text",
  "author": "Author name",
  "createdAt": "2025-12-11T10:30:00.000Z",
  "updatedAt": "2025-12-11T10:30:00.000Z"
}
```

| Field       | Type   | Required | Default        | Notes                            |
| ----------- | ------ | -------- | -------------- | -------------------------------- |
| `id`        | number | auto     | auto-increment | Set automatically on creation    |
| `title`     | string | yes      | —              |                                  |
| `content`   | string | yes      | —              |                                  |
| `author`    | string | no       | `"Anonymous"`  |                                  |
| `createdAt` | string | auto     | current time   | ISO 8601 format, set on creation |
| `updatedAt` | string | auto     | current time   | ISO 8601 format, updated on PUT  |
