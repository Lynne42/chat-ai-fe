#!/bin/bash
source .gitlab/scripts/utils.sh
source .gitlab/scripts/common.sh

function image_deploy() {
    add_ssh_key
    DOCKER_IMAGE_TAG=$DOCKER_IMAGE:$CI_COMMIT_SHA
    list=$1
    first_iteration=true
    first_server_conf=()

    for element in ${list}; do
        server_conf=($(handle_server $element))
        user=${server_conf[0]}
        ip=${server_conf[1]}
        port=${server_conf[2]}
        ssh -n -p ${port} ${user}@${ip} "echo $DOCKER_IMAGE_TAG && docker pull $DOCKER_IMAGE_TAG"

        if [ "$first_iteration" = true ]; then
            first_iteration=false
            first_server_conf=("${server_conf[@]}")
        fi
    done

    if [ ${#first_server_conf[@]} -gt 0 ]; then
        k_user=${first_server_conf[0]}
        k_ip=${first_server_conf[1]}
        k_port=${first_server_conf[2]}
        ssh -n -p ${k_port} ${k_user}@${k_ip} "kubectl set image $KUBECTL_IMAGE '*=$DOCKER_IMAGE_TAG' -n $KUBECTL_NAMESPACE"
    fi
}
