# syntax=docker/dockerfile:1

FROM node:24.14.1-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY packages/sakuraui ./packages/sakuraui
RUN --mount=type=secret,id=ca,required=false \
    --mount=type=cache,target=/root/.npm \
    NODE_EXTRA_CA_CERTS=/run/secrets/ca npm ci

FROM node:24.14.1-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
COPY --from=deps /app/packages/sakuraui ./packages/sakuraui
ARG API_URL
ARG APP_ORIGIN
ARG SITE_URL
ARG SEO_INDEXING=true
ARG GOOGLE_SITE_VERIFICATION
ARG BING_SITE_VERIFICATION
ENV NEXT_TELEMETRY_DISABLED=1 \
    API_URL=$API_URL \
    APP_ORIGIN=$APP_ORIGIN \
    SITE_URL=$SITE_URL \
    SEO_INDEXING=$SEO_INDEXING \
    GOOGLE_SITE_VERIFICATION=$GOOGLE_SITE_VERIFICATION \
    BING_SITE_VERIFICATION=$BING_SITE_VERIFICATION
RUN --mount=type=secret,id=ca,required=false \
    NODE_EXTRA_CA_CERTS=/run/secrets/ca npx next build

FROM node:24.14.1-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    NODE_OPTIONS=--use-system-ca
RUN addgroup -S nextjs && adduser -S nextjs -G nextjs
COPY --from=build --chown=nextjs:nextjs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nextjs /app/.next/static ./.next/static
COPY --from=build --chown=nextjs:nextjs /app/public ./public
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
