# Etapa de build
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --configuration=local   # esta configuración usa environment.ts

# Etapa de producción con Nginx
FROM nginx:alpine
COPY --from=build /app/dist/callcenter-gestion /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
