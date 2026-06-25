# Deployment Guide

How to run Playwright tests in Docker, Kubernetes, AWS CodeBuild, and GitHub Actions.

---

## Docker

```bash
docker build -t playwright_ts_project:latest .
docker run --rm --ipc=host --init playwright_ts_project:latest
```

Or with Docker Compose (saves reports to `./playwright-report`):

```bash
docker compose build
docker compose run --rm playwright
```

---

## Kubernetes (Docker Desktop)

1. Enable Kubernetes in Docker Desktop (Settings → Kubernetes).
2. Build the image: `docker build -t playwright_ts_project:latest .`
3. Run the Job:

```bash
kubectl apply -f k8s/playwright-job.yaml
kubectl logs job/playwright-tests -f
kubectl delete job playwright-tests   # cleanup
```

Optional scheduled runs: `kubectl apply -f k8s/playwright-cronjob.yaml`

---

## AWS CodeBuild (free tier: 100 min/month)

1. Push repo to GitHub.
2. Create CodeBuild project:
   - Source: GitHub repo
   - Environment: Ubuntu, Standard, `general1.small`
   - Buildspec: `buildspec.yml`
   - Privileged: **off**
3. Set a billing budget alert ($5–10).
4. Start build and check logs.

For Docker-based builds, use `buildspec.docker.yml` and enable **Privileged** mode.

See [CODEBUILD_AWS.md](CODEBUILD_AWS.md) for detailed console steps.

### CodeBuild error: "Cannot have more than 0 builds in queue"

This happens on **AWS Free Plan** accounts — CodeBuild concurrent builds are limited to 0.

**Fix:** Upgrade to a **Paid plan** in AWS Billing (you still keep free tier credits), or use **GitHub Actions** (`.github/workflows/playwright.yml`) which is free for public repos.

---

## GitHub Actions

CI runs automatically on push/PR to `main`. Workflow: `.github/workflows/playwright.yml`

---

## Notes

- `hostIPC: true` in K8s manifests helps Chromium run correctly in containers.
- `ignoreHTTPSErrors: true` in config avoids WebKit TLS issues in CI/Docker.
- UI login tests against a real login form are skipped until you point `baseURL` to your app.
