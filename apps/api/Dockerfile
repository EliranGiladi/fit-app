# ---- Stage 1: build the NestJS API with Nx ----
FROM node:24-alpine AS build
WORKDIR /app
ENV NODE_ENV=development

# Workspace root files
COPY package.json package-lock.json nx.json tsconfig.base.json tsconfig.json tsconfig.node.json prisma.config.ts ./
COPY apps ./apps
COPY libs ./libs

# Install all deps (build tools live in devDependencies)
RUN npm ci

# Prisma Client is generated from the schema, then the API bundle is built
RUN npx prisma generate
RUN npx nx run api:build --skip-nx-cache

# ---- Stage 2: slim runtime ----
# The bundle externalizes its node_modules dependencies (require at runtime),
# so install the workspace's production dependencies from the root lockfile.
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
# --legacy-peer-deps: skip auto-install of optional peer deps
# (prisma CLI / react from @prisma/client peers), which bloats the image
RUN npm ci --omit=dev --ignore-scripts --legacy-peer-deps

COPY --from=build /app/apps/api/dist/ ./dist/

EXPOSE 8080
CMD ["node", "dist/main.js"]
