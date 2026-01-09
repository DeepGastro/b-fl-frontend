FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# 빌드 시점에 GCP 외부 IP를 환경변수로 주입 가능
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]