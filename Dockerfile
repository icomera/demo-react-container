FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --silent
COPY . ./
RUN npm run build

FROM nginx:stable-alpine
RUN addgroup -g 1001 reactgroup && adduser -u 1001 -S reactuser -G reactgroup
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /app/dist /usr/share/nginx/html
RUN chown -R reactuser:reactgroup /usr/share/nginx/html
RUN mkdir -p /var/cache/nginx /var/run /usr/share/nginx/html/tmp
RUN chown -R reactuser:reactgroup \
    /usr/share/nginx/html \
    /var/cache/nginx \
    /var/run \
    /run

USER reactuser

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]