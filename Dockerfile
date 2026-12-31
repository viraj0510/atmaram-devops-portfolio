
FROM node:24-alpine AS build

WORKDIR /site

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

ARG NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
ENV NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=${NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY}
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build && node scripts/check.mjs

FROM nginxinc/nginx-unprivileged:stable-alpine

COPY --from=build /site/out /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=4s --retries=3 CMD wget -qO- http://127.0.0.1:8080/health.json || exit 1
