# Use Node LTS
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package.json package-lock.json* ./
RUN npm ci --production || npm install --production

# Bundle app source
COPY . .

ENV PORT=3000
EXPOSE 3000

USER node

CMD ["node", "src/index.js"]