FROM nginx:alpine

ARG BASE_URL
ARG SERVER_NAME
ARG SERVER_BO
ARG SERVER_BLOG

ENV WORKDIR=/usr/app/gateway
ENV SITES=/etc/nginx/sites-available/default.conf

WORKDIR ${WORKDIR}

#copy file
COPY ./_build/supervisord/run-supervisorctl.sh ${WORKDIR}/_build/supervisord/
COPY ./_build/supervisord/run-supervisord.sh ${WORKDIR}/_build/supervisord/
COPY ./_build/supervisord/supervisord.conf ${WORKDIR}/_build/supervisord/
COPY ./_build/cert/seakun.id/fullchain.pem ${WORKDIR}/_build/cert/seakun.id/
COPY ./_build/cert/seakun.id/privkey.pem ${WORKDIR}/_build/cert/seakun.id/
COPY ./_build/cert/seakun.id/apple-app-site-association.json ${WORKDIR}/_build/cert/seakun.id/
COPY ./_build/cert/seakun.id/assetlinks.json ${WORKDIR}/_build/cert/seakun.id/
COPY ./_build/nginx/nginx.conf /etc/nginx/
COPY ./_build/nginx/sites-available/default.conf /etc/nginx/sites-available/

RUN rm /etc/nginx/conf.d/default.conf

#set env
RUN sed -e "s,<BASE_URL>,${BASE_URL}," -i ${SITES} \
    && sed -e "s,<SERVER_NAME>,${SERVER_NAME}," -i ${SITES} \
    && sed -e "s,<SERVER_BO>,${SERVER_BO}," -i ${SITES} \
    && sed -e "s,<SERVER_BLOG>,${SERVER_BLOG}," -i ${SITES}

##install
RUN apk update && \
    apk add --no-cache git \
                       autoconf \
                       automake \
                       build-base \
                       zlib \
                       zlib-dev \
                       jpeg-dev \
                       libpng-dev \
                       nasm \
                       libtool \
                       tzdata \
                       git \
                       vim \
                       supervisor \
    && adduser -D -H -u 1001 -s /bin/bash www-data -G www-data \
    && mkdir -p /var/log/supervisor

CMD sh ${WORKDIR}/_build/supervisord/run-supervisord.sh

EXPOSE 80
