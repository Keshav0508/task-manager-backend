Task Manager – Full Stack Application
This is a simple full-stack task management application built as part of a technical assessment.
The goal was to demonstrate end-to-end development including backend APIs, database design, frontend integration, authentication, and deployment readiness.
The application allows users to manage tasks and notes in a secure, user-specific way.

Backend Tech Stack:
Node.js
Express.js
JWT for authentication
bcrypt for password hashing

Database:
PostgreSQL

Database Schema:
Users-
id (primary key)
email
password (hashed)

Tasks-
id (primary key)
title
description
status (Pending / Completed)
user_id (foreign key → users)

Notes-
id (primary key)
text
task_id (foreign key → tasks)
user_id (foreign key → users)
created_at

Each task and note is scoped to a user to ensure data isolation.

API Overview:
Auth-
POST /api/auth/signup – Register a user
POST /api/auth/login – Login and receive JWT

Tasks-
GET /api/tasks – Get all tasks for logged-in user
POST /api/tasks – Create a task
PATCH /api/tasks/:id/complete – Mark task as completed
DELETE /api/tasks/:id – Delete a task

Notes-
GET /api/notes/:taskId – Get notes for a task
POST /api/notes/:taskId – Add note to a task

Author
Built by Keshav Gupta as part of a full-stack assessment.

