FROM nginx:alpine
COPY docs/ /usr/share/nginx/html/
COPY default.conf.template /etc/nginx/templates/default.conf.template
ENV PORT=8000
EXPOSE 8000
CMD ["sh", "-c", "export PORT=${PORT:-8000}; envsubst '$PORT' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf && exec nginx -g 'daemon off;'"]
