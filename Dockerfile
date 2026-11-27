FROM node:24.22.3-alpine AS development

ARG PORT
ARG SALT_ROUNDS
ARG AUTH_STRATEGY=local
ARG SECRET_KEY

ENV APP_PORT=$PORT
ENV LOG_LEVEL=$LOG_LEVEL

WORKDIR /app

ADD package.json /app/package.json
ADD package-lock.json /app/package-lock.json

RUN npm ci

ADD  . /app

RUN npm run build

EXPOSE $ARG_PORT

CMD [ "npm", "run", "dev" ]