# BookNook

An online bookstore where users can buy, rent and gift books, read them online, and get book recommendations. It also supports searching for a book from an image and includes an admin panel for managing books and orders.

[Visit BookNook](https://vinay-beast.github.io/new/) | [Old frontend](https://vinay-beast.github.io/new/legacy/)

## Built with

React, Vite and Tailwind CSS on the frontend, with a Node.js and Express backend. Supabase hosts the PostgreSQL database. Firebase handles Google sign-in, Azure stores files and handles OCR, Groq powers the book assistants, and Razorpay handles payments.

## Folders

| Folder | Contents |
| --- | --- |
| `frontend-react/` | Main React frontend |
| `frontend/` | Older HTML, CSS and JavaScript frontend |
| `backend/` | Express API |

## Run locally

Use Node.js 22 and install the dependencies:

```sh
npm --prefix frontend-react ci
npm --prefix backend ci
```

Set your backend credentials in `backend/.env`. For local development, set `VITE_API_URL=http://localhost:5000/api` in `frontend-react/.env`.

Start the backend and frontend in separate terminals:

```sh
npm run dev:backend
npm run dev
```

## Build and hosting

```sh
npm run build
npm run preview
```

The build puts both frontends in `dist/`. GitHub Actions publishes them to GitHub Pages. The backend runs on Render from the `backend/` folder, using `npm ci` to install dependencies and `npm start` to run the server.
