FROM node:20-alpine

WORKDIR /usr/src/app

ENV PORT=5173 \
    NODE_ENV=development

COPY package.json package-lock.json* ./

# Install dependencies if lockfile exists, otherwise fall back to npm install
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY . .

EXPOSE ${PORT}

CMD ["npm", "run", "dev"]
