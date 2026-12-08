FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY prisma ./prisma/
COPY prisma7.config.ts ./
RUN NODE_TLS_REJECT_UNAUTHORIZED=0 DATABASE_URL="postgresql://x:x@localhost:5432/x" npx prisma generate --config prisma7.config.ts

COPY . .

EXPOSE 3000

CMD ["npm", "run", "start:dev"]