# BREACOUT – Genesis 6.0

Treasure-hunt web app with four tracks: The Citadel, The Sovereign, The Nexus and The Frontier.

## Links

| What | Link |
|---|---|
| Website (players) | https://vbvkr.github.io/BREACOUT |
| Admin dashboard | https://vbvkr.github.io/BREACOUT/admin |
| Backend API | https://breacout-backend-ten.vercel.app |

## Project structure

- `BREACOUT-6-frontend` – Next.js site, deployed to GitHub Pages
- `BREACOUT-6-backend` – Express + Prisma API, deployed on Vercel
- Database – PostgreSQL on Neon

## Deployment

Pushing to `main` redeploys both automatically:
- Frontend: GitHub Actions (`.github/workflows/deploy.yml`)
- Backend: Vercel

## Running the backend locally

Create `BREACOUT-6-backend/.env` from `.env.example`, then:

    cd BREACOUT-6-backend
    npm install
    npx -y node@24 app.js

The backend needs Node 24. Node 25 and newer crash it.
