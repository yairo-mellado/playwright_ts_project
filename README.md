# Playwright TypeScript Project

Automation framework with Playwright, TypeScript, Page Object Model, and API tests.

## Quick start

```bash
npm install
npm run install-browsers
npm test
npm run report          # open HTML report
```

## Project structure

```
src/
  api/          # API client (BaseAPI)
  pages/        # Page objects (BasePage, LoginPage)
  tests/
    api/        # API tests (postman-echo.com)
    ui/           # UI tests (demo site)
k8s/            # Kubernetes Job manifests
.github/        # GitHub Actions CI
buildspec.yml   # AWS CodeBuild
Dockerfile      # Container image for Docker/K8s
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:ui` | UI tests only |
| `npm run test:api` | API tests only |
| `npm run test:headed` | Run with visible browser |
| `npm run docker:build` | Build Docker image |
| `npm run docker:run` | Run tests in Docker |
| `npm run docker:compose` | Run tests via Docker Compose |

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for Docker, Kubernetes (Docker Desktop), AWS CodeBuild, and GitHub Actions.

## Git setup

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USER/playwright_ts_project.git
git push -u origin main
```
