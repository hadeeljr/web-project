# PIXEL REALM

Pixel Realm is a 2D game discovery and management web application built with React, Node.js, Express, and MongoDB. It features a cyberpunk-inspired arcade design.


## Features

### Authentication
- User registration and login.
- Passwords hashed with bcrypt.
- Session-based authentication using cookies.
- Logout functionality.

### Game management
- View the shared collection of games.
- Add games when logged in.
- Edit and delete only games owned by the logged-in user.
- Store game records in MongoDB.
- Display each game's owner.

### Search and interface
- Search games by title.
- Filter games by genre.
- Sort the game collection.
- Responsive layout.
- Loading, success, and error feedback.


## Technologies

**Frontend**
- React
- JavaScript
- React Router
- HTML and CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- express-session
- connect-mongo

**Hosting and tools**
- MongoDB Atlas
- Render
- GitHub


## Local setup

### 1. Clone the repository

```bash
git clone https://github.com/hadeeljr/web-project.git
cd web-project
```

### 2. Install frontend dependencies

From the project root:

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory with the following variables:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
CLIENT_URL=http://localhost:5173
```

Create a separate `.env` file in the project root for the React frontend:

```env
VITE_API_URL=http://localhost:5000
```

Use your own MongoDB connection string and a private session secret. Do not commit `.env` files or real credentials to GitHub.

### 5. Start the backend

From the `server` directory:

```bash
npm run dev
```

### 6. Start the frontend

Open a second terminal, return to the project root, and run:

```bash
npm run dev
```

Open the local address printed by Vite, usually:

```text
http://localhost:5173
```


## Environment variables

The application uses these environment-variable names:

| Variable | Location | Purpose |
|---|---|---|
| `PORT` | `server/.env` | Port used by the Express server |
| `NODE_ENV` | `server/.env` | Selects the development or production environment |
| `MONGO_URI` | `server/.env` | MongoDB connection string |
| `SESSION_SECRET` | `server/.env` | Secret used to sign the session |
| `CLIENT_URL` | `server/.env` | Frontend origin allowed by the backend's CORS configuration |
| `VITE_API_URL` | Project-root `.env` | Base URL of the backend API used by the React app |


## API endpoints

The API uses the `/api` base path.


### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/auth/register` | Register a user |
| `POST` | `/api/auth/login` | Log in |
| `POST` | `/api/auth/logout` | Log out |
| `GET` | `/api/auth/me` | Get the currently authenticated user |


### Games

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/games` | Get all games |
| `GET` | `/api/games/:id` | Get one game |
| `POST` | `/api/games` | Add a game |
| `PUT` | `/api/games/:id` | Update a game |
| `DELETE` | `/api/games/:id` | Delete a game |


### Authorization

- Users must be logged in to add games.
- Only the owner of a game can update or delete it.
- Ownership is verified by the backend.
- Each game stores a reference to its owner.


## Database

Pixel Realm uses MongoDB Atlas with Mongoose.

- **Users:** username, email, hashed password, and timestamps.
- **Games:** title, genre, year, rating, image, owner reference, and timestamps.


## Deployment

- **Frontend (Render Static Site):** [(https://pixel-realm-8g27.onrender.com)]
- **Backend (Render Web Service):** https://pixel-realm-api-1k6x.onrender.com
- **Database:** MongoDB Atlas.

Update the frontend URL after the Static Site deployment is finalized.


### IMPORTANT NOTE – Browser Cookies

## Pixel Realm uses session-based authentication. Third-party cookies must be enabled in your browser for login sessions to work correctly when accessing the deployed application.

## If third-party cookies are blocked, you may experience login issues or be logged out after refreshing the page.


### Team Contributions

## Shared Contributions
- Both team members collaborated throughout the project, working together from the initial setup to the final implementation.
- Discussed the project structure, planned features, solved problems, and reviewed the implementation during team meetings.

## Member 1 

**shahrazad khanfar — 2431643**
- Created and organized the routes folder.
- Implemented the middleware required for authentication and route protection.

## Member 2
**hadeel jarrar — 2431380**
- Created and configured the main server file (`server.js`).
- Tested the backend API endpoints using Postman.
- Verified server responses and API functionality.

