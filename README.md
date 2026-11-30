# NoteWell

A simple notes app built with MariaDB, Express, React and Node.js. Users register, sign in, and create, edit and delete their own notes.

- **Backend:** Express 5, mysql2, bcrypt, JSON Web Tokens
- **Frontend:** React, Vite, Tailwind CSS v4

## Requirements

- Node.js 20 or newer
- MariaDB 10.5 or newer (or MySQL 8)

## 1. Create the database

### Using phpMyAdmin

1. In cPanel, open **MySQL Databases**. Create a database and a user, then add the user to the database with **All Privileges**. On cPanel the names are prefixed with your account name, for example `account_notewell`.
2. Open **phpMyAdmin** and click the new database in the left sidebar.
3. Open the **Import** tab, click **Choose File**, and select `backend/sql/schema.sql`.
4. Click **Import** (or **Go**) at the bottom of the page.
5. The `users` and `notes` tables now appear in the sidebar.

Instead of importing the file, you can also open the **SQL** tab, paste the contents of `schema.sql`, and click **Go**.

### Using the command line

```bash
mariadb -u <user> -p <database> < backend/sql/schema.sql
```

## 2. Configure the backend

Fill in every value in `backend/.env`. Use `backend/.env.example` as the list of variables:

| Variable      | Description                                         |
| ------------- | --------------------------------------------------- |
| `DB_HOST`     | Database host, usually `localhost`                  |
| `DB_PORT`     | Database port, usually `3306`                       |
| `DB_USER`     | Database user                                       |
| `DB_PASSWORD` | Database user's password                            |
| `DB_NAME`     | Database name                                       |
| `JWT_SECRET`  | A long random string used to sign login tokens      |
| `PORT`        | Port the API listens on (use `5000` for local dev)  |

You can generate a JWT secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

`backend/.env` is listed in `.gitignore`. Never commit it.

## 3. Run locally

Start the API:

```bash
cd backend
npm install
npm run dev
```

In a second terminal, start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). During development Vite forwards every `/api` request to `http://localhost:5000`. If you set `PORT` to something else, change the proxy `target` in `frontend/vite.config.js` to match.

## API

All `/api/notes` routes require an `Authorization: Bearer <token>` header.

| Method | Route                | Description                              |
| ------ | -------------------- | ---------------------------------------- |
| POST   | `/api/auth/register` | Register with `{ email, password }`      |
| POST   | `/api/auth/login`    | Log in with `{ email, password }`        |
| GET    | `/api/notes`         | List your notes                          |
| POST   | `/api/notes`         | Create a note: `{ title, content? }`     |
| PUT    | `/api/notes/:id`     | Update one of your notes                 |
| DELETE | `/api/notes/:id`     | Delete one of your notes                 |

## 4. Deploy to cPanel

### Build the frontend

```bash
cd frontend
npm install
npm run build
```

This creates `frontend/dist/`, a static site containing `index.html` and an `assets/` folder.

1. In cPanel, open **File Manager** and go to `public_html`, or to a subfolder if the app should live at a sub-path.
2. Upload the **contents** of `frontend/dist/` (not the `dist` folder itself). An easy way is to zip them, upload the zip, and use **Extract**.

The build uses relative asset paths, so it works both at the domain root and in a subfolder.

### Run the backend

The frontend calls the API at `/api` on the same domain, so the Node.js app must be reachable at `https://yourdomain.com/api`.

1. Upload the `backend/` folder (without `node_modules`) to a folder outside `public_html`, for example `~/notewell-backend`.
2. In cPanel, open **Setup Node.js App** and click **Create Application**:
   - **Node.js version:** 20 or newer
   - **Application root:** `notewell-backend`
   - **Application URL:** `yourdomain.com/api`
   - **Application startup file:** `src/server.js`
3. Create `backend/.env` on the server with your production values. Alternatively, add the same variables under **Environment variables** in the Node.js app screen.
4. Click **Run NPM Install**, then **Restart** the app.
5. Check it works: opening `https://yourdomain.com/api/notes` in a browser should return `{"message":"Authentication required"}`.
