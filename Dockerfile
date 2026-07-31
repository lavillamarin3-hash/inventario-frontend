# hecho por Luis Andres Villamarin Peña

FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

RUN npm install -g http-server

EXPOSE 8080

CMD ["http-server", "dist/inventario-frontend/browser", "-p", "8080"]