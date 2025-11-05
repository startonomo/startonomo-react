# Etapa 1 - Build do projeto
FROM node:20-alpine AS build

WORKDIR /app

# Copia apenas arquivos de dependência
COPY package*.json ./

# Log para depuração
RUN echo "=== Verificando arquivos copiados ===" && ls -la

# Instala dependências
RUN npm install || (echo "❌ Falha no npm install" && exit 1)

# Copia o restante do projeto
COPY . .

# Build do app
RUN npm run build

# Etapa 2 - Servir o app
FROM node:20-alpine
WORKDIR /app

COPY --from=build /app ./

EXPOSE 3000
CMD ["npm", "run", "preview"]
