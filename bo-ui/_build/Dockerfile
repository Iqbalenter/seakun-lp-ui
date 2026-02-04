FROM nginx:1.27.1-alpine

ARG NODE_ENV
ARG PORT
ARG API_AUTH_URL
ARG API_MASTER_URL
ARG API_CUSTOMER_URL
ARG API_ORDER_URL
ARG API_USER_URL
ARG ASSETS_URL
ARG API_CHAT_URL
ARG API_PAYMENT_URL
ARG API_NOTIFICATION_URL
ARG API_MEDIA_URL
ARG WEB_BASE_URL
ARG BLOG_BASE_URL
ARG SOCKET_CHAT_URL
ARG API_GATEWAY_URL
ENV WORKDIR=/usr/app/bo-ui
ENV NODE_ENV_DEV=development

WORKDIR ${WORKDIR}

# config
COPY ./_build/supervisord/run-supervisorctl.sh ${WORKDIR}/_build/supervisord/
COPY ./_build/supervisord/run-supervisord.sh ${WORKDIR}/_build/supervisord/
COPY ./_build/supervisord/supervisord.conf ${WORKDIR}/_build/supervisord/

##install
RUN apk update \
    && apk upgrade \
    && apk add --no-cache bash \
        nodejs=20.15.1-r0 --repository=https://dl-cdn.alpinelinux.org/alpine/v3.20/main \
        yarn \
        supervisor \
        vim \
        git \
    && adduser -D -H -u 1001 -s /bin/bash www-data -G www-data \
    && mkdir -p /var/log/supervisor

#copy file
COPY ./config ${WORKDIR}/config
COPY ./src ${WORKDIR}/src
COPY ./stories ${WORKDIR}/stories
COPY ./test ${WORKDIR}/test
COPY ./.babelrc ${WORKDIR}/
COPY ./.editorconfig ${WORKDIR}/
COPY ./.env.dist ${WORKDIR}/
COPY ./.eslintignore ${WORKDIR}/
COPY ./.eslintrc.js ${WORKDIR}/
COPY ./.huskyrc.json ${WORKDIR}/
COPY ./.prettierrc ${WORKDIR}/
COPY ./jest.config.js ${WORKDIR}/
COPY ./jsconfig.json ${WORKDIR}/
COPY ./nuxt.config.js ${WORKDIR}/
COPY ./package.json ${WORKDIR}/

RUN mkdir -p ${WORKDIR}/node_modules

#set env
RUN cd ${WORKDIR} \
    && mv .env.dist .env \
    && sed -e "s,<NODE_ENV>,${NODE_ENV_DEV}," -i ${WORKDIR}/.env \
    && sed -e "s,<PORT>,${PORT}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_MASTER_URL>,${API_MASTER_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_CUSTOMER_URL>,${API_CUSTOMER_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_ORDER_URL>,${API_ORDER_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_USER_URL>,${API_USER_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<ASSETS_URL>,${ASSETS_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_CHAT_URL>,${API_CHAT_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_PAYMENT_URL>,${API_PAYMENT_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_NOTIFICATION_URL>,${API_NOTIFICATION_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_MEDIA_URL>,${API_MEDIA_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<WEB_BASE_URL>,${WEB_BASE_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<BLOG_BASE_URL>,${BLOG_BASE_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<SOCKET_CHAT_URL>,${SOCKET_CHAT_URL}," -i ${WORKDIR}/.env \
    && sed -e "s,<API_GATEWAY_URL>,${API_GATEWAY_URL}," -i ${WORKDIR}/.env


# instalation *
RUN yarn install --production=false \
&& yarn build:staging

# clear cache
RUN yarn cache clean

#set env
RUN cd ${WORKDIR} \
    && sed -e "s/<NODE_ENV>/${NODE_ENV}/" -i ${WORKDIR}/.env

# RUN rm -rf node_modules && \
#   NODE_ENV=production yarn install \
#   --prefer-offline \
#   --pure-lockfile \
#   --non-interactive \
#   --production=true

# nginx
COPY ./_build/nginx/nginx.conf /etc/nginx/
COPY ./_build/nginx/sites-available/default.conf /etc/nginx/sites-available/

RUN rm /etc/nginx/conf.d/default.conf

CMD sh _build/supervisord/run-supervisord.sh

EXPOSE 80