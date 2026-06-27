# Blog Platform with Comments

A complete beginner-friendly full stack blog platform built with React.js, Tailwind CSS, Node.js, Express.js and MySQL.

## Features

- User registration and login
- JWT authentication
- Password hashing with bcryptjs
- Protected profile, dashboard and blog management routes
- Create, edit, delete and view blog posts
- Search blogs and filter by category
- Add comments and delete your own comments
- Dashboard with total blogs, total comments and my posts
- Upload blog images from your computer
- Responsive UI with navbar, footer, cards, loading spinner, pagination, toast notifications and 404 page

## Project Structure

```text
blog-platform/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    uploads/
  frontend/
    src/
      assets/
      components/
      context/
      hooks/
      pages/
  database/
    blog_platform.sql
  README.md
```

## Demo Accounts

Import the SQL file first, then use these accounts:

| Account | Email | Password |
| --- | --- | --- |
| Admin Account | admin@blog.com | password |
| Normal User Account | user@blog.com | password |

## Database Setup

1. Open MySQL Workbench, phpMyAdmin or your MySQL terminal.
2. Import and run:

```text
database/blog_platform.sql
```

This creates the `blog_platform` database, all tables, sample users, sample blogs and sample comments.

## Backend Setup

Open a terminal inside the backend folder:

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Update `.env` if your MySQL username or password is different:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=blog_platform
JWT_SECRET=change_this_to_a_long_secret_key
CLIENT_URL=http://localhost:5173
```

The backend runs at:

```text
http://localhost:5000
```

## Frontend Setup

Open another terminal inside the frontend folder:

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## REST API Endpoints

### Authentication

```text
POST /api/auth/register
POST /api/auth/login
```

### Users

```text
GET /api/users/profile
PUT /api/users/profile
GET /api/users/dashboard
```

### Posts

```text
GET /api/posts
GET /api/posts/:id
POST /api/posts
PUT /api/posts/:id
DELETE /api/posts/:id
```

### Comments

```text
GET /api/comments/:postId
POST /api/comments
DELETE /api/comments/:id
```

## Notes for College Submission

- The backend follows a simple MVC-style folder structure.
- SQL foreign keys use cascade delete, so comments are removed when a post is deleted.
- Only logged-in users can create posts, update profiles and add comments.
- Users can edit/delete only their own blog posts and delete only their own comments.
- Blog images are uploaded from the computer and saved in `backend/uploads`.
