# Blog APP

A simple **RESTful Blog API** built with **Node.js and Express.js**.  
This project implements full **CRUD operations**, basic **input validation**, and **file-based persistence** using a local `posts.json` file.

The API follows **REST design principles**, returns proper **HTTP status codes**, and supports optional **search, filtering, and pagination**.

---

# Features

- Create a new blog post
- Get all blog posts
- Get a single post by ID
- Update an existing post
- Delete a post
- Data persistence using a local JSON file
- Input validation
- Search posts by title
- Filter posts by author
- Pagination support

---

# Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – Web framework
- **File System (fs module)** – Data persistence
- **JSON** – Request and response format

---

# Project Structure

```
blog-api/
│
├── controllers/
│   └── postController.js
│
├── routes/
│   └── postRoutes.js
│
├── services/
│   └── postService.js
│
├── utils/
│   └── fileHandler.js
│
├── middleware/
│   └── validationMiddleware.js
│
├── data/
│   └── posts.json
│
├── index.js
├── package.json
└── README.md
```

---

# Setup & Installation

## Prerequisites

- Node.js (v16 or higher)
- npm

## Install dependencies

```bash
npm install
```

---

# Running the Project

Start the server:

```bash
node index.js
```

Server runs at:

```
http://localhost:3000
```

Base API URL:

```
http://localhost:3000/api
```

---

# API Endpoints

| Method | Endpoint | Description |
|------|------|------|
| GET | `/api/posts` | Get all posts |
| GET | `/api/posts/:id` | Get post by ID |
| POST | `/api/posts` | Create new post |
| PUT | `/api/posts/:id` | Update post |
| DELETE | `/api/posts/:id` | Delete post |

---

# Example Requests

## Get all posts

```
GET /api/posts
```

Response:

```json
{
  "posts": []
}
```

---

## Get single post

```
GET /api/posts/1
```

Response:

```json
{
"id":1,
"title":"My First Post",
"content":"Hello World",
"author":"John Doe",
"createdAt":"2025-12-11T10:30:00Z",
"updatedAt":"2025-12-11T10:30:00Z"
}
```

---

## Create post

```
POST /api/posts
```

Request body:

```json
{
"title":"My New Post",
"content":"This is the content",
"author":"Jane Doe"
}
```

Response:

```
201 Created
```

---

## Update post

```
PUT /api/posts/1
```

---

## Delete post

```
DELETE /api/posts/1
```

Response:

```
204 No Content
```

---

# Query Parameters

These can be used with `GET /api/posts`.

| Parameter | Description |
|------|------|
| search | Search posts by title |
| author | Filter posts by author |
| page | Page number |
| limit | Number of results per page |

Example:

```
/api/posts?search=node&page=1&limit=5
```

---

# Error Responses

### 400 Bad Request

```json
{
"error":"Title and content are required"
}
```

### 404 Not Found

```json
{
"error":"Post not found"
}
```

---

# Data Model

```json
{
"id":1,
"title":"Post Title",
"content":"Post Content",
"author":"Author Name",
"createdAt":"2025-12-11T10:30:00Z",
"updatedAt":"2025-12-11T10:30:00Z"
}
```

| Field | Type | Description |
|------|------|------|
| id | Number | Auto generated ID |
| title | String | Post title |
| content | String | Post content |
| author | String | Author name |
| createdAt | Date | Created timestamp |
| updatedAt | Date | Updated timestamp |

---

# Time Spent

Approximately **2–3 hours** to complete the project including:

- API implementation
- File storage logic
- Testing endpoints
- Writing documentation

---

# Future Improvements

If more time were available, the following improvements could be added:

- Authentication & user accounts
- Unit tests (Jest)
- Request validation using Joi/Zod
- Database integration (MongoDB/PostgreSQL)
- Swagger/OpenAPI documentation
- Docker container support
- Frontend interface for the API

---

# Testing the API

You can test the API using:

- Postman
- Insomnia
- curl
- VS Code REST Client

Example:

```bash
curl http://localhost:3000/api/posts
```

---

# Author

Rajesh Kumar Yadav  
Computer Science Engineering Student
