# Probar Playwright en AWS CodeBuild (gratis)

> **Setup rápido:** ver también [DEPLOYMENT.md](DEPLOYMENT.md)

CodeBuild ofrece **100 minutos de build al mes gratis** (no expiran). Es la forma más sencilla de correr tus tests en AWS sin pagar EKS.

---

## Qué necesitas

1. Cuenta AWS (Free Plan con créditos o Paid con alertas de presupuesto).
2. Tu código en un repositorio: **GitHub**, **GitLab**, **Bitbucket** o **CodeCommit**.
3. El archivo `buildspec.yml` en la raíz del repo (ya incluido en este proyecto).

---

## Paso 1: Subir el código a GitHub (si aún no está)

```bash
cd /Users/isabelvilla/Documents/workspace/playwright_ts_project
git init   # si no es repo git
git add .
git commit -m "Add CodeBuild config for Playwright"
# Crea un repo en GitHub y:
git remote add origin https://github.com/TU_USUARIO/playwright_ts_project.git
git push -u origin main
```

---

## Paso 2: Crear el proyecto en CodeBuild

1. Entra a la consola AWS → busca **CodeBuild** → **Create build project**.

2. **Project name:** `playwright-tests`

3. **Source:**
   - Source provider: GitHub (u otro)
   - Conecta tu cuenta/repo (OAuth o token)
   - Repository: tu repo
   - Branch: `main`
   - **Enable webhooks** (opcional): para correr en cada push

4. **Environment:**
   - Environment image: **Managed image**
   - Operating system: **Ubuntu**
   - Runtime: **Standard**
   - Image: `aws/codebuild/standard:7.0` (o la más reciente)
   - **Compute:** `general1.small` ← entra en el **free tier**
   - Privileged: **desactivado** (con `buildspec.yml` por defecto no hace falta Docker)

5. **Buildspec:**
   - Build specifications: **Use a buildspec file**
   - Buildspec name: `buildspec.yml`

6. **Artifacts (opcional pero recomendado):**
   - Type: **Amazon S3**
   - Bucket: crea uno, ej. `playwright-reports-tu-nombre`
   - Name: `playwright-report`
   - Artifacts packaging: **None**

7. **Logs:** deja CloudWatch activado (verás la salida de los tests).

8. **Create build project**.

---

## Paso 3: Activar alertas de costo (recomendado)

1. AWS → **Billing** → **Budgets** → **Create budget**.
2. Presupuesto de **5–10 USD** con alerta por email.
3. Así evitas sorpresas si sales del free tier.

---

## Paso 4: Lanzar el build

1. En CodeBuild → tu proyecto → **Start build**.
2. Abre **Build logs** y espera (la primera vez tarda más: `npm ci` + instalación de browsers).
3. Si todo va bien verás:

   ```
   3 passed
   ```

4. Si configuraste S3, descarga el reporte HTML desde el bucket en `playwright-report/`.

---

## Variante con Docker

Si quieres usar la misma imagen que en local/K8s:

1. En el proyecto CodeBuild → **Edit** → **Environment**.
2. Activa **Privileged**.
3. Cambia Buildspec name a `buildspec.docker.yml`.
4. Guarda y vuelve a lanzar el build.

**Nota:** el build con Docker consume más minutos (construir la imagen cada vez). Para el free tier conviene `buildspec.yml` (Node directo).

---

## Coste estimado

| Recurso | Free tier |
|---------|-----------|
| CodeBuild `general1.small` | 100 min/mes gratis |
| S3 (reportes) | 5 GB gratis (always free) |
| CloudWatch Logs | Primeros GB bajos gratis |

Un run típico de esta suite: ~5–15 min la primera vez, ~3–8 min después (caché de dependencias en la imagen de build).

---

## Solución de problemas

| Error | Qué hacer |
|-------|-----------|
| **Cannot have more than 0 builds in queue** | Cuenta AWS Free Plan: CodeBuild no permite builds concurrentes. Usa **GitHub Actions** o cambia a **Paid plan** (conservas créditos free tier). |
| `playwright install` falla | Usa imagen `standard:7.0` y Node 20 en el proyecto. |
| Tests timeout | Sube compute a `general1.medium` (ya no es free tier) o reduce browsers en CI. |
| Sin reportes en S3 | Revisa permisos del rol de CodeBuild al bucket S3. |
| GitHub no conecta | Usa un **Personal Access Token** con permiso `repo`. |

### Reducir browsers solo en CI (opcional)

En `playwright.config.ts` puedes usar solo Chromium en CI para ir más rápido:

```ts
projects: process.env.CI
  ? [{ name: 'Chrome', use: { browserName: 'chromium' } }]
  : [ /* Chrome, Firefox, Safari */ ],
```

---

## Comandos útiles (AWS CLI)

Si tienes AWS CLI configurado:

```bash
# Lanzar build manualmente
aws codebuild start-build --project-name playwright-tests

# Ver últimos builds
aws codebuild list-builds-for-project --project-name playwright-tests
```

---

## Siguiente paso

Cuando CodeBuild funcione, puedes:

- Disparar el build en cada **push** (webhook).
- Guardar reportes en **S3** y compartir el HTML.
- Más adelante subir la imagen a **ECR** y probar **ECS** o **EKS** con créditos.
