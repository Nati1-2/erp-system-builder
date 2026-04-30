FROM node:20-alpine

WORKDIR /app

COPY telegram-bot/package*.json ./
RUN npm ci --omit=dev

COPY telegram-bot/ ./

CMD ["npm", "start"]
