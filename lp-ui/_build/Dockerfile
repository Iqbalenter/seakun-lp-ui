FROM nginx:alpine

ARG NODE_ENV
ARG PORT
ARG API_AUTH_URL
ARG API_MASTER_URL
ARG API_CUSTOMER_URL
ARG API_ORDER_URL
ARG API_USER_URL
ARG ASSETS_URL
ARG API_PAYMENT_URL

ENV WORKDIR=/usr/app/seakun-ui

WORKDIR ${WORKDIR}

# config
COPY ./_build/supervisord/run-supervisorctl.sh ${WORKDIR}/_build/supervisord/
COPY ./_build/supervisord/run-supervisord.sh ${WORKDIR}/_build/supervisord/
COPY ./_build/supervisord/supervisord.conf ${WORKDIR}/_build/supervisord/
#COPY ./_build/cert/seakun.id/apple-app-site-association.json ${WORKDIR}/_build/cert/seakun.id/
#COPY ./_build/cert/seakun.id/assetlinks.json ${WORKDIR}/_build/cert/seakun.id/

##install
RUN apk update \
    && apk upgrade \
    && apk add --no-cache bash \
        # nodejs=20.15.1-r0 --repository=https://dl-cdn.alpinelinux.org/alpine/v3.20/main \
        nodejs=18.20.1-r0 --repository=https://dl-cdn.alpinelinux.org/alpine/v3.18/main \
        yarn \
        supervisor \
        vim \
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
    && sed -e "s,<API_AUTH_URL>,${API_AUTH_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_MASTER_URL>,${API_MASTER_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_CUSTOMER_URL>,${API_CUSTOMER_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_ORDER_URL>,${API_ORDER_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_USER_URL>,${API_USER_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<ASSETS_URL>,${ASSETS_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_PAYMENT_URL>,${API_PAYMENT_URL}," -i ${WORKDIR}/.env

# instalation seakun-ui
# RUN yarn global add node-gyp

RUN yarn \
  && yarn build

# clear cache
RUN yarn cache clean

# nginx
COPY ./_build/nginx/nginx.conf /etc/nginx/
COPY ./_build/nginx/sites-available/default.conf /etc/nginx/sites-available/

RUN rm /etc/nginx/conf.d/default.conf

CMD sh _build/supervisord/run-supervisord.sh

EXPOSE 80
