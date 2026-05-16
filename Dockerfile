# syntax=docker/dockerfile:1
# 多应用镜像：构建时用 APP_PKG / APP_DIR 指定 workspace 包与目录名
# 例：docker build --build-arg APP_PKG=@ctlsite/web --build-arg APP_DIR=web -t ctlsite-web .

FROM node:20-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# lockfile v6 对应 pnpm 9；勿用 corepack 默认拉取的 pnpm 11（需 Node 22+，在 Node 20 会报 node:sqlite 等错误）
ARG PNPM_VERSION=9.15.4

FROM base AS deps
ARG PNPM_VERSION=9.15.4
RUN apk add --no-cache libc6-compat
COPY .npmrc pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY apps/web/package.json ./apps/web/
COPY apps/product/package.json ./apps/product/
COPY packages/shared/package.json ./packages/shared/
COPY packages/ui/package.json ./packages/ui/
COPY packages/i18n/package.json ./packages/i18n/
RUN corepack enable && corepack prepare pnpm@${PNPM_VERSION} --activate && pnpm install --frozen-lockfile

FROM base AS builder
ARG PNPM_VERSION=9.15.4
ARG APP_PKG=@ctlsite/web
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY .npmrc pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY apps ./apps
COPY packages ./packages
RUN corepack enable && corepack prepare pnpm@${PNPM_VERSION} --activate && pnpm --filter "${APP_PKG}" run build

FROM node:20-alpine AS runner
WORKDIR /app
ARG APP_DIR=web
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV APP_DIR=${APP_DIR}

COPY --from=builder /app/apps/${APP_DIR}/public ./apps/${APP_DIR}/public
COPY --from=builder /app/apps/${APP_DIR}/.next/static ./apps/${APP_DIR}/.next/static
COPY --from=builder /app/apps/${APP_DIR}/.next/standalone ./

EXPOSE 3000
CMD ["sh", "-c", "node apps/$APP_DIR/server.js"]
