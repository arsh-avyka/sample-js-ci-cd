# sample-js-ci-cd

Sample Node.js (Express) project to demonstrate CI/CD with GitHub Actions + Docker.

Features:
- Basic Express app with two endpoints: `/` and `/health`
- Unit/integration tests via jest + supertest
- Dockerfile for containerized deployment
- GitHub Actions workflow (provided) for:
  - running tests
  - building a Docker image
  - publishing image to GitHub Container Registry (GHCR)
  - optional SSH deploy to a server that pulls and runs the image

Quick start (local):
1. Install dependencies:
   npm ci
2. Run app:
   npm start
3. Run tests:
   npm test

CI/CD and deployment:
- See `.github/workflows/ci-cd.yml` for a full example pipeline.
- To publish to GHCR and/or deploy to a server, set the repository secrets as described in the repository setup section below.

Repository setup and push
1. Create a new repository on your Git hosting (suggested name: `sample-js-ci-cd`).
2. Locally:
   git init
   git add .
   git commit -m "Initial commit - sample-js-ci-cd"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main

Secrets you should set in the repo (GitHub repo -> Settings -> Secrets):
- (Optional) SSH_PRIVATE_KEY — the private key for server deployment (no passphrase preferred for automation).
- (Optional) DEPLOY_HOST — server host or IP.
- (Optional) DEPLOY_USER — user for SSH on server.
- (Optional) DEPLOY_CONTAINER_NAME — container name to run on server (default `sample-js-ci-cd`).
- (Optional) DEPLOY_PORT — host port to map to container (default `80`).
- GHCR: Usually the built-in `GITHUB_TOKEN` can be used to push to GHCR if package permissions are allowed. If not, create a PAT and store it in a secret named GHCR_PAT.

Deployment flow (example):
- CI builds and pushes image tag ghcr.io/<owner>/<repo>:<sha>.
- If SSH deploy secrets are present, CI SSHes to DEPLOY_HOST and runs commands to pull and restart the container.

Customize for other hosts (Heroku/Render/DigitalOcean App Platform) by replacing the SSH steps with provider-specific actions or API calls.