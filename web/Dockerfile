FROM nginx:1.27-alpine
RUN apk add --no-cache openssl

RUN rm /etc/nginx/conf.d/default.conf
COPY default.conf /etc/nginx/conf.d/default.conf

RUN mkdir -p /etc/nginx/certs

ARG DOMAIN=localhost
RUN if [ ! -f /etc/nginx/certs/fullchain.pem ] || [ ! -f /etc/nginx/certs/privkey.pem ]; then \
      openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
        -keyout /etc/nginx/certs/privkey.pem \
        -out /etc/nginx/certs/fullchain.pem \
        -subj "/CN=${DOMAIN}"; \
    fi
RUN mkdir -p /var/www/uploads/uploads /var/www/uploads/products
EXPOSE 443