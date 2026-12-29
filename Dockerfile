# Stage 1: Build static React bundle
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve static files on BOTH port 80 and 5173 (matches deployment.yaml & svc.yaml)
FROM nginx:1.27-alpine
LABEL org.opencontainers.image.source="https://github.com/Haleimo/react-app-cicd"
COPY --from=build /app/dist /usr/share/nginx/html
RUN printf 'server {\n    listen 80;\n    listen 5173;\n    root /usr/share/nginx/html;\n    index index.html;\n    location / {\n        try_files $uri /index.html;\n    }\n}\n' > /etc/nginx/conf.d/default.conf
EXPOSE 80 5173
CMD ["nginx", "-g", "daemon off;"]
