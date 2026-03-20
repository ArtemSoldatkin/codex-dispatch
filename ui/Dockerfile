FROM node:22-alpine

WORKDIR /app/ui

COPY ui/package.json ui/package-lock.json ./
RUN npm install

COPY ui ./

EXPOSE 5173

CMD ["sh", "-c", "npm run dev -- --host ${UI_BIND_HOST:-0.0.0.0} --port ${UI_PORT:-5173}"]
