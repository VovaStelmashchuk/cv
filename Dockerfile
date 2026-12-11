FROM node:24-alpine AS build
WORKDIR /repo
COPY package.json package-lock.json ./
COPY backend/package.json ./backend/package.json
COPY client/package.json ./client/package.json
RUN npm ci
COPY backend ./backend
COPY client ./client
RUN npm run build
RUN npm prune --omit=dev

FROM node:24-alpine
RUN apk add --no-cache curl
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/backend/package.json ./backend/package.json
COPY --from=build /repo/backend/dist ./backend/dist
COPY --from=build /repo/client/dist ./client/dist
WORKDIR /app/backend
EXPOSE 3000
CMD ["node", "dist/index.js"]
