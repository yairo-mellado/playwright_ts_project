# How to run Playwright tests with Kubernetes

Choose one path: **local cluster** (Docker Desktop, kind, minikube) or **remote cluster** (GKE, EKS, AKS) with a container registry.

---

## Docker Desktop Kubernetes (recomendado para empezar)

Si usas **Docker Desktop**, puedes activar Kubernetes integrado y ejecutar los tests sin registry.

### 1. Activar Kubernetes en Docker Desktop

1. Abre **Docker Desktop**.
2. Ve a **Settings** (engranaje) → **Kubernetes**.
3. Marca **Enable Kubernetes**.
4. Pulsa **Apply & Restart** y espera a que el clúster esté listo (icono de Kubernetes en verde).

### 2. Comprobar que `kubectl` funciona

```bash
kubectl cluster-info
kubectl get nodes
```

### 3. Construir la imagen y lanzar el Job

Desde la raíz del proyecto:

```bash
docker build -t playwright_ts_project:latest .
kubectl apply -f k8s/playwright-job.yaml
kubectl logs job/playwright-tests -f
```

Cuando termine, el Job mostrará el resultado de los tests. Para borrar el Job:

```bash
kubectl delete job playwright-tests
```

---

## Option A: Local Kubernetes (Docker Desktop, kind, minikube)

Use this when your cluster runs on your machine and you don't want to push images to a registry.

### 1. Build the image

```bash
docker build -t playwright_ts_project:latest .
```

### 2. Make the image available to the cluster

**Docker Desktop Kubernetes**  
Images built on the same machine are usually already available. Skip to step 3.

**kind**
```bash
kind load docker-image playwright_ts_project:latest
```

**minikube**
```bash
eval $(minikube docker-env)
docker build -t playwright_ts_project:latest .
```

### 3. Run the Job

From the project root:

```bash
kubectl apply -f k8s/playwright-job.yaml
```

### 4. Watch the Job and logs

```bash
# List jobs
kubectl get jobs

# Stream logs (wait for pod to start)
kubectl logs job/playwright-tests -f

# Or find the pod and follow logs
kubectl get pods -l app=playwright-tests
kubectl logs -f <pod-name>
```

### 5. Check result

```bash
# Job status (1/1 means one successful completion)
kubectl get job playwright-tests

# Delete the job when done (optional)
kubectl delete job playwright-tests
```

---

## Option B: Remote cluster (GKE, EKS, AKS) or any cluster with a registry

Use this when the cluster is remote or you want to use a registry.

### 1. Choose a registry and log in

Examples:

- **Docker Hub:** `docker login`
- **Google (GCR):** `gcloud auth configure-docker`
- **AWS (ECR):** `aws ecr get-login-password --region <region> | docker login --username AWS --password-stdin <account>.dkr.ecr.<region>.amazonaws.com`
- **Azure (ACR):** `az acr login --name <acr-name>`

### 2. Build and tag for your registry

Replace `YOUR_REGISTRY` with your registry (e.g. `docker.io/youruser`, `gcr.io/your-project`, `123456789.dkr.ecr.us-east-1.amazonaws.com`).

```bash
docker build -t YOUR_REGISTRY/playwright-tests:latest .
docker push YOUR_REGISTRY/playwright-tests:latest
```

Example for Docker Hub user `johndoe`:

```bash
docker build -t johndoe/playwright-tests:latest .
docker push johndoe/playwright-tests:latest
```

### 3. Set the image in the manifest

Edit `k8s/playwright-job.yaml` and set `image` to your pushed image:

```yaml
containers:
  - name: playwright
    image: YOUR_REGISTRY/playwright-tests:latest   # e.g. johndoe/playwright-tests:latest
    imagePullPolicy: Always
```

### 4. Apply and run

```bash
kubectl apply -f k8s/playwright-job.yaml
kubectl logs job/playwright-tests -f
```

---

## Quick reference

| Step | Command |
|------|--------|
| Build image | `docker build -t playwright_ts_project:latest .` |
| Apply Job | `kubectl apply -f k8s/playwright-job.yaml` |
| Follow logs | `kubectl logs job/playwright-tests -f` |
| Job status | `kubectl get job playwright-tests` |
| Delete Job | `kubectl delete job playwright-tests` |

---

## Troubleshooting

- **ImagePullBackOff** – Cluster can't pull the image. For local clusters, load the image (kind/minikube) or push to a registry and set `image` in the manifest.
- **CreateContainerConfigError / hostIPC** – Some managed clusters restrict `hostIPC: true`. You may need a dedicated node pool or to run on a cluster that allows it.
- **Job stays in Pending** – Check `kubectl describe job playwright-tests` and `kubectl describe pod <pod-name>` for resource or node constraints.
