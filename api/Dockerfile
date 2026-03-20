FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

WORKDIR /app/api
COPY api/package.json api/package-lock.json ./
RUN npm install --ignore-scripts

WORKDIR /app
COPY db ./db
COPY api ./api

WORKDIR /app/api
RUN npm run prisma:generate
RUN npm run build

EXPOSE 3000

CMD ["sh", "-c", "npm run prisma:push && npm run start"]
