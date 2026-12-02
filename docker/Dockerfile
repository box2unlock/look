###############################################################################
# base image (debian 13 trixie)
###############################################################################

FROM debian:13-slim

# fail RUN on any error, including the left side of a pipe (dash has no pipefail)
SHELL ["/bin/bash", "-eo", "pipefail", "-c"]

###############################################################################
# build arguments & environment variables
###############################################################################

ARG NODE_VERSION=26

ENV DEBIAN_FRONTEND=noninteractive
ENV TERM=xterm

###############################################################################
# source code
###############################################################################

COPY . /app
WORKDIR /app

###############################################################################
# dependencies
###############################################################################

RUN apt-get update && apt-get dist-upgrade -y && apt-get install -y -qq \
    apt-transport-https \
    lsb-release \
    ca-certificates \
    gnupg \
    procps \
    iputils-ping \
    git \
    curl \
    wget \
    zip \
    unzip && \
    \
###############################################################################
# node
###############################################################################
    \
    mkdir -p /etc/apt/keyrings && \
    curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg && \
    echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_${NODE_VERSION}.x nodistro main" > /etc/apt/sources.list.d/nodesource.list && \
    apt-get update && apt-get dist-upgrade -y && apt-get install -y -qq nodejs && \
    \
###############################################################################
# apt-cache
###############################################################################
    \
    apt-get -y autoremove && apt-get clean && rm -rf /var/lib/apt/lists/* /tmp/* /var/tmp/* && \
    \
###############################################################################
# start-container.sh
###############################################################################
    \
    chmod +x /app/docker/start-container.sh && ln -sf /app/docker/start-container.sh /usr/bin/start-container

###############################################################################
# run
###############################################################################

EXPOSE 80/tcp

CMD ["start-container"]
