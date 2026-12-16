FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM alpine
COPY --from=build /app/dist /app/dist
CMD ["sh", "-c", "rm -rf /frontend/* && cp -r /app/dist/. /frontend/"]