# Mini Project 1: Image Post Feed

A small full-stack app for posting an image with a caption and viewing everything posted in a feed. React on the frontend, an Express API on the backend, MongoDB for storage, and ImageKit for hosting the uploaded images.

## Features

- Create a post with an image and a caption
- Images are uploaded to ImageKit; only the returned URL is stored in MongoDB
- Feed page showing all posts as image cards with captions
- Client-side routing between Home, Create Post, and Feed

## Tech Stack

**Frontend:** React 19, Vite, React Router, Axios, Tailwind CSS v4

**Backend:** Node.js, Express 5, Mongoose, Multer (in-memory uploads), ImageKit SDK, dotenv, CORS

## Project Structure

```
miniproject1/
├── backend/
│   ├── server.js                      # Entry point: loads env, connects DB, listens on 3000
│   └── src/
│       ├── app.js                     # Express app and routes
│       ├── db/db.js                   # MongoDB connection
│       ├── models/post.model.js       # Post schema (image, caption)
│       └── services/storage.service.js # ImageKit upload helper
└── frontend/
    └── src/
        ├── App.jsx                    # Routes
        └── pages/
            ├── Home.jsx
            ├── Createpost.jsx
            └── Feed.jsx
```

## Getting Started

### Prerequisites

- Node.js
- A MongoDB database (local or Atlas)
- An ImageKit account and its private key

### Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Start the server:

```bash
node server.js
```

It runs on `http://localhost:3000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite serves the app on `http://localhost:5173` by default. The frontend calls the API at `http://localhost:3000`, so start the backend first.

## API

| Method | Endpoint      | Description                                                        |
| ------ | ------------- | ------------------------------------------------------------------ |
| POST   | `/createpost` | Multipart form with `image` (file) and `caption` (text). Returns 201 with the created post. |
| GET    | `/feed`       | Returns all posts.                                                 |

Post shape:

```json
{
  "_id": "...",
  "image": "https://ik.imagekit.io/...",
  "caption": "..."
}
```

## Routes

| Path           | Page                         |
| -------------- | ---------------------------- |
| `/`            | Home, with links to the other pages |
| `/createpost`  | Upload form                  |
| `/feed`        | All posts                    |

## Known Limitations

- API URL (`http://localhost:3000`) is hardcoded in the frontend, and the port is hardcoded in the backend
- No authentication; anyone can post
- No validation or error handling on the server (a request without an image will fail)
- Uploaded files are always named `image.jpg` in ImageKit
- Feed is not paginated or sorted

## Possible Next Steps

- Move the API base URL and port into environment variables
- Add input validation and error responses on `/createpost`
- Sort the feed newest-first and paginate it
- Add user accounts and per-user posts
