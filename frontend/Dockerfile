FROM node:18-alpine AS build

WORKDIR /app
COPY app/ .
RUN npm install && npm run build

FROM nginx:alpine
RUN apk add --no-cache curl
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80