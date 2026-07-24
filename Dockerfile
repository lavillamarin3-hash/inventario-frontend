FROM nginx:alpine

COPY dist/inventario-frontend/browser /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]