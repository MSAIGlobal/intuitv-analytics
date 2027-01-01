# CPU-only MSAI Host release; native ARM64 build.
FROM node:22-bookworm-slim AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --include=dev --no-audit --no-fund

FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS=--max-old-space-size=3072
ENV NEXT_PUBLIC_API_URL=https://api.intuitv.app \
    NEXT_PUBLIC_WS_URL=wss://api.intuitv.app/ws \
    NEXT_PUBLIC_FRONTEND_NAME=intuitv-analytics \
    NEXT_PUBLIC_ENABLE_REALTIME=true \
    NEXT_PUBLIC_REFRESH_INTERVAL=10000
COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:1.28-alpine AS runtime
ARG SOURCE_VERSION=unknown
LABEL org.opencontainers.image.revision=$SOURCE_VERSION
COPY --chmod=0644 deploy/msai-host-nginx-main.conf /etc/nginx/nginx.conf
COPY --chmod=0644 deploy/msai-host-nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 3000
USER 101:101
# Validate the exact runtime as the unprivileged UID during native build.
RUN nginx -t && test -r /usr/share/nginx/html/index.html
ENTRYPOINT ["nginx", "-g", "daemon off;"]
CMD []
HEALTHCHECK --interval=30s --timeout=5s CMD wget -q -O /dev/null http://127.0.0.1:3000/health || exit 1
