# --- base ---
FROM node:18-bullseye AS base
WORKDIR /app

# --- deps: instala dev deps para compilar ---
FROM base AS deps
RUN apt-get update && apt-get install -y --no-install-recommends dumb-init \
  && rm -rf /var/lib/apt/lists/*
COPY package*.json ./
RUN npm ci   # incluye devDependencies (tsc, etc.)

# --- build: compila TS a build/ ---
FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Debe existir en package.json: "build": "tsc -p tsconfig.json"
RUN npm run build

# --- production: solo runtime (prod deps) ---
FROM node:18-bullseye AS production
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /usr/bin/dumb-init /usr/bin/dumb-init
COPY --from=build /app/build ./build
COPY package*.json ./
RUN npm ci --omit=dev

EXPOSE 8000
CMD ["dumb-init","node","build/index.js"]
