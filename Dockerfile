# Node base + Playwright browsers (works without Microsoft's image)
FROM node:20-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Install browsers with the project's Playwright so paths match at runtime
RUN npx playwright install --with-deps

COPY . .

CMD ["npx", "playwright", "test"]
