# backend/Dockerfile
FROM node:20-alpine

WORKDIR /app

# Copy only necessary files first for caching
COPY package*.json ./

RUN npm install

# Copy rest of the backend
COPY . .

EXPOSE 4000

CMD ["npm", "start"]
