#!/bin/bash
source .gitlab/scripts/utils.sh

function npm_install() {
    if [ ! -d node_modules ];then
      # if [ -z "$NPM_REG" ];then
      #   NPM_REG="https://registry.npm.taobao.org"
      # else
      #   NPM_REG="$NPM_REG"
      # fi
      # msg_info "更换仓库源: $NPM_REG"
      # pnpm config set registry $NPM_REG
      # echo "pnpm install 依赖..."
      pnpm install --store-dir .pnpm-store
    fi
    msg_info "node_modules已存在"
}
