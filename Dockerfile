FROM reg.real-ai.cn/public/nginx:1.24.0
COPY  dist/ /opt/fe/fluent_chat_fe
COPY /nginx/nginx.conf.template /

ENV PROXY_PASS ""

CMD envsubst '$PROXY_PASS' < /nginx.conf.template > /etc/nginx/nginx.conf && \
  cat /etc/nginx/nginx.conf && nginx -g 'daemon off;'
