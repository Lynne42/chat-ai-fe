#!/bin/bash
source .gitlab/scripts/utils.sh

function code_check(){
    if [ -z "$PROJECT_PREFIX" ];then
        SONAR_PROJECT="default-${CI_PROJECT_NAME}-${CI_COMMIT_BRANCH}"
    else
        SONAR_PROJECT="${PROJECT_PREFIX}-${CI_PROJECT_NAME}-${CI_COMMIT_BRANCH}"
    fi

    msg_info "开始静态代码检查"
    sonar-scanner \
    -Dsonar.projectKey=${SONAR_PROJECT} \
    -Dsonar.sources=. \
    -Dsonar.host.url=${SONAR_SERVER} \
    -Dsonar.login=${SONAR_LOGIN_TOKEN}
    msg_info "静态代码检查完毕，请登录 http://sonar.realai-inc.cn 查看结果"
}
