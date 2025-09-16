import React from 'react';
import { Sender } from '@ant-design/x';
import { useChatAIStore } from '@/stores/chatAI';
import { message } from 'antd';

interface Props {
    onRequest: (value: string) => void;
    onCancelRequest: () => void;
    [x: string]: unknown
}
const MessageSend: React.FC<Props> = ({
    onRequest,
    onCancelRequest,
}) => {
    const loading = useChatAIStore.use.loading();
    const setLoading = useChatAIStore.use.setLoading();
    const content = useChatAIStore.use.content();
    const setContent = useChatAIStore.use.setContent();

    return (
        <Sender
            loading={loading}
            value={content}
            autoSize={{ minRows: 1, maxRows: 6 }}
            placeholder="请输入您想咨询的问题"
            onChange={setContent}
            onSubmit={(nextContent) => {
                onRequest(nextContent);
            }}
            onCancel={() => {
                setLoading(false);
                onCancelRequest()
                message.error('已取消');
            }}
        />
    );
};
export default MessageSend;