# Docker & Kubernetes

## Docker

### Build the image

```bash
docker build -t playwright_ts_project:latest .
```

### Run tests in a container

```bash
docker run --rm --ipc=host --init playwright_ts_project:latest
```

- `--ipc=host` is recommended for Chromium (see [Playwright Docker docs](https://playwright.dev/docs/docker)).
- `--init` helps avoid zombie processes.

Run a subset of tests:

```bash
docker run --rm --ipc=host --init playwright_ts_project:latest npx playwright test src/tests/ui/
```

### Docker Compose (local)

```bash
docker compose build
docker compose run --rm playwright
```

Reports are written to `./playwright-report` and `./test-results` on the host via volumes.

---

## Kubernetes

### 1. Build and push your image

Use your own registry (e.g. Docker Hub, GCR, ECR, ACR):

```bash
docker build -t your-registry/playwright-tests:latest .
docker push your-registry/playwright-tests:latest
```

### 2. Update the image in manifests

Edit `k8s/playwright-job.yaml` and `k8s/playwright-cronjob.yaml` and set `image` to your image (e.g. `your-registry/playwright-tests:latest`).

### 3. Run as a one-off Job

```bash
kubectl apply -f k8s/playwright-job.yaml
kubectl get jobs
kubectl logs job/playwright-tests -f
```

### 4. Optional: scheduled runs (CronJob)

```bash
kubectl apply -f k8s/playwright-cronjob.yaml
```

Default schedule is daily at 2 AM. Change `schedule` in `k8s/playwright-cronjob.yaml` as needed (cron format).

### Notes

- **hostIPC**: The Job/CronJob use `hostIPC: true` so Chromium can run correctly in the cluster.
- **Resources**: Adjust `resources` in the manifests if tests need more CPU/memory.
- **Reports**: To persist HTML reports, add a PVC and mount it to `/app/playwright-report`, or use a sidecar/object storage to upload results.
