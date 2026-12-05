# TravelHub

Full-stack travel platform for discovering places, hotels, food and rides, with role-based admin controls.

## Features
- User auth (register, login, forgot/reset password, email verification)
- Role-based access: admin, editor, deleter, user
- CRUD for places, hotels, food, rides and tickets
- Image upload (base64) and search
- Trip planning wizard

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose

## Setup
1. Clone the repo
git clone https://github.com/aryanhere32355/travelhub-fullstack.git
cd travelhub-fullstack

2. Backend

cd backend
npm install
cp .env.example .env # fill in your values
node seeder.js
npm run dev

3. Frontend (new terminal, from project root)

npm install
npm run dev

## Environment Variables
See `backend/.env.example`.

## Roles
| Role | Permissions |
|------|-------------|
| admin | add, edit, delete |
| editor | add |
| deleter | delete |
| user | view only |
