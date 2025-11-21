# ============================
# Stage 1 – Build do Vite
# ============================
FROM node:20-alpine AS build

WORKDIR /app

# Copiar package.json e package-lock.json primeiro para cache
COPY package*.json ./

# Instalar TODAS as dependências (inclui bootstrap e react-router-dom)
RUN npm install

# Copiar o restante do projeto
COPY . .

# Construir o projeto (gera a pasta dist/)
RUN npm run build



# ============================
# Stage 2 – Servindo no Nginx
# ============================
FROM nginx:alpine

# Remover página default do nginx
RUN rm -rf /usr/share/nginx/html/*

# Copiar os arquivos gerados pelo Vite
COPY --from=build /app/dist /usr/share/nginx/html

# Copiar configuração customizada (correção para SPA com React Router)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
