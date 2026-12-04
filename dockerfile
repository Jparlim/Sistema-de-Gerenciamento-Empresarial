FROM node:22-trixie-slim

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npx prisma generate

RUN npm run build

EXPOSE 8888

<<<<<<< HEAD
CMD ["npm", "start"]
=======
CMD ["npm", "run", "start"]
>>>>>>> 0d4b0ca4c08c0ba367ca691f44ecd55af948e48a
