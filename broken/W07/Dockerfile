FROM node:26-slim
WORKDIR /app
COPY package.json server.js ./
USER node
EXPOSE 3007
CMD ["node", "server.js"]
