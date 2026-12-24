# ---- Stage 1: build the Vite client ----
FROM node:24-alpine AS build
WORKDIR /app

# Workspace root files (npm workspaces resolve deps for apps/client)
COPY package.json package-lock.json tsconfig.base.json tsconfig.json tsconfig.node.json ./
COPY apps/client ./apps/client
COPY libs ./libs

RUN npm ci

# Vite reads VITE_* from the workspace root (envDir: ../..)
ARG VITE_BACKEND=/api
RUN printf 'VITE_BACKEND=%s\n' "$VITE_BACKEND" > .env

RUN npm run build --workspace client

# ---- Stage 2: nginx with SPA fallback + /api reverse proxy ----
FROM nginx:1.27-alpine
ARG API_URL
COPY apps/client/nginx.conf.template /tmp/default.conf.template
# Bake the API service URL into the nginx config (kept OUT of /etc/nginx/templates
# so the image's runtime envsubst script cannot clobber it)
RUN sed -e "s|__API_URL__|${API_URL}|g" -e "s|__API_HOST__|${API_URL#https://}|g" /tmp/default.conf.template > /etc/nginx/conf.d/default.conf \
  && rm /tmp/default.conf.template \
  && grep -q "__API_URL__" /etc/nginx/conf.d/default.conf && echo "WARNING: API_URL not substituted" && exit 1 || true

COPY --from=build /app/apps/client/dist /usr/share/nginx/html

EXPOSE 80
