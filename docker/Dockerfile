FROM nginx:1.27.4-alpine-slim

RUN rm /etc/nginx/nginx.conf /etc/nginx/conf.d/default.conf /usr/share/nginx/html/index.html

COPY docker/nginx.conf.docker /etc/nginx/nginx.conf
COPY dist /usr/share/nginx/html

EXPOSE 80
