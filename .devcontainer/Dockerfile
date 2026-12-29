FROM mcr.microsoft.com/devcontainers/base:bookworm
RUN apt-get update && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
    xvfb x11-utils xauth x11vnc tigervnc-tools openbox dbus-x11 xterm firefox-esr \
    novnc websockify openssl fonts-dejavu-core libasound2 libgbm1 libdrm2 libxkbcommon0 \
    && ln -sf vnc.html /usr/share/novnc/index.html \
    && curl -fSL --retry 3 https://cdn-zcode.z.ai/zcode/electron/releases/4.2.3/linux-x64/ZCode-4.2.3-linux-x64.deb -o /tmp/zcode.deb \
    && echo '1d7dd15f8325d431b03d3a91591168d7753c9c8322b7a333ae700d601ca8cc0e  /tmp/zcode.deb' | sha256sum -c - \
    && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends /tmp/zcode.deb \
    && test -x /opt/ZCode/zcode && rm -rf /tmp/zcode.deb /var/lib/apt/lists/*
