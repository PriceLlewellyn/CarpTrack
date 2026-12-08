FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY . .
RUN rm -f .env .env.*

EXPOSE 5173

CMD ["npx", "vite", "--host"]