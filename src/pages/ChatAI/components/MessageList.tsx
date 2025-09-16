import React from 'react';
import { UserOutlined } from '@ant-design/icons';
import { type GetProp } from 'antd';

import { Bubble } from '@ant-design/x';


import AiIcon from '@/assets/ai.svg?react'

import { useChatAIStore } from '@/stores/chatAI';

const roles: GetProp<typeof Bubble.List, 'roles'> = {
    ai: {
        placement: 'start',
        avatar: { icon: <AiIcon />, style: { background: 'transparent' } },
        typing: { step: 5, interval: 20 },
        style: {
            maxWidth: '80%',
        },
    },
    user: {
        placement: 'end',
        avatar: { icon: <UserOutlined />, style: { background: '#87d068' } },
    },
};

interface Props {
    [x: string]: unknown;
}
const MessageList: React.FC<Props> = () => {
    const messages = useChatAIStore.use.messages();
    return (
        <Bubble.List
            roles={roles}
            items={messages.map(({ uuid, content, role, loading }) => ({
                key: uuid,
                loading: loading,
                role,
                content,
            }))}
        />
    );
};
export default MessageList;