# CodeLeap Frontend Test

🚀 Live Demo  
https://codeleap-frontend-test-delta.vercel.app/

# CodeLeap Network

A simple CRUD application built with React + Vite that integrates with the CodeLeap test backend.

## Tech Stack

- React 18
- Vite
- React Hooks (useState, useEffect, useContext)
- Fetch API
- CSS (no UI framework)

## Getting Started

### Prerequisites

- Node.js 16+
- npm 7+

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

The output will be in the `dist/` folder.

## Deploying to Vercel

### Option 1 — Vercel CLI

1. Install the Vercel CLI:

```bash
npm install -g vercel
```

2. From the project root, run:

```bash
vercel
```

3. Follow the prompts. Vercel will auto-detect the Vite framework.

### Option 2 — Vercel Dashboard (recommended)

1. Push this project to a GitHub repository.
2. Go to [https://vercel.com](https://vercel.com) and sign in.
3. Click **Add New → Project**.
4. Import your GitHub repository.
5. Vercel will automatically detect Vite. Leave all settings as default.
6. Click **Deploy**.

Your app will be live at a `*.vercel.app` URL within seconds.

## Project Structure

```
src/
  components/
    SignupModal.jsx       — Username entry modal shown on first visit
    CreatePostForm.jsx    — Form to create a new post
    PostCard.jsx          — Displays a single post with edit/delete actions
    EditPostModal.jsx     — Modal to edit a post's title and content
    DeletePostModal.jsx   — Confirmation modal before deleting a post
  services/
    api.js                — All API calls (getPosts, createPost, updatePost, deletePost)
  context/
    UserContext.jsx        — Stores logged-in username globally via React Context
  pages/
    Home.jsx              — Main posts feed page
  styles/
    global.css            — All styles
  App.jsx                 — Root component, controls signup vs main screen
  main.jsx                — Entry point
```

## Features

- Sign up with a username (no backend auth, stored in React state)
- Create posts (title + content)
- View all posts sorted by most recent
- Edit your own posts via a modal
- Delete your own posts with a confirmation modal
- Edit/Delete buttons only appear on posts you created
- Error handling for all API calls
- Loading states on async actions
