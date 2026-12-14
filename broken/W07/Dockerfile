FROM node:24-slim
WORKDIR /app
COPY package.json server.js ./
USER node
EXPOSE 3007
CMD ["node", "server.js"]
