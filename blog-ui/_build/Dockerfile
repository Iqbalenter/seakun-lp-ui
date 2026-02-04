FROM nginx:alpine

ARG NODE_ENV
ARG PORT
ARG NUXT_PUBLIC_API_MASTER_URL
ARG NUXT_PUBLIC_API_AUTH_URL
ARG NUXT_PUBLIC_WEB_BASE_URL

ENV WORKDIR=/usr/app/blog-ui

WORKDIR ${WORKDIR}

# config
COPY ./_build/supervisord/run-supervisorctl.sh ${WORKDIR}/_build/supervisord/
COPY ./_build/supervisord/run-supervisord.sh ${WORKDIR}/_build/supervisord/
COPY ./_build/supervisord/supervisord.conf ${WORKDIR}/_build/supervisord/

##install
RUN apk update \
    && apk upgrade \
    && apk add --no-cache bash \
        nodejs \
        npm \
        supervisor \
        git \
        vim \
    && npm install -g yarn \
    && adduser -D -H -u 1001 -s /bin/bash www-data -G www-data \
    && mkdir -p /var/log/supervisor

#copy file
COPY . ${WORKDIR}

RUN mkdir -p ${WORKDIR}/node_modules

#set env
RUN cd ${WORKDIR} \
    && mv .env.dist .env \
    && sed -e "s,<NODE_ENV>,${NODE_ENV}," -i ${WORKDIR}/.env \
    && sed -e "s,<PORT>,${PORT}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_MASTER_URL>,${NUXT_PUBLIC_API_MASTER_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_AUTH_URL>,${NUXT_PUBLIC_API_AUTH_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<WEB_BASE_URL>,${NUXT_PUBLIC_WEB_BASE_URL}," -i ${WORKDIR}/.env

# instalation blog-ui
RUN yarn install --network-timeout 100000 --network-concurrency 1 \
  && yarn build

# clear cache
RUN yarn cache clean

# nginx
COPY ./_build/nginx/nginx.conf /etc/nginx/
COPY ./_build/nginx/sites-available/default.conf /etc/nginx/sites-available/

RUN rm /etc/nginx/conf.d/default.conf

CMD sh _build/supervisord/run-supervisord.sh

EXPOSE 80