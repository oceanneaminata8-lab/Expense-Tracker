FROM node:20 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG API_URL
RUN sed -i "s|https://your-production-api.com/api|$API_URL|g" src/environments/environment.prod.ts
RUN npm run build

FROM node:20-slim
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm install --omit=dev
EXPOSE 4000
CMD ["npm", "run", "serve:ssr:FRONT-END"]


