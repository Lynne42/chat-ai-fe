import React, { useEffect, useRef } from 'react';
import { Button, message } from 'antd';
import {
    PlusOutlined,
} from '@ant-design/icons';
import { useChatAIStore } from '@/stores/chatAI';
import { useAutoScroll } from '@/hooks/useAutoScroll';

import MessageList from './components/MessageList';
import MessageSend from './components/MessageSend';
import SettingConfig from './components/SettingConfig';

import {
    type SettingConfigForwardRef,
} from '@/types/chatAI';

import './index.css'

const ChatAI: React.FC = () => {
    const sendControllerRef = useRef<AbortController>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const settingConfigFormRef = useRef<SettingConfigForwardRef>(null);

    const sendMessage = useChatAIStore.use.sendMessage();
    const cancelMessage = useChatAIStore.use.cancelMessage();
    const clearMessage = useChatAIStore.use.clearMessage();
    const createChatId = useChatAIStore.use.createChatId();

    const setContent = useChatAIStore.use.setContent();
    const setLoading = useChatAIStore.use.setLoading();


    const loading = useChatAIStore.use.loading();

    useAutoScroll(scrollContainerRef, loading, [])

    const handleCreate = () => {
        clearMessage();
        createChatId()
    }
    const handleSend = async (value: string) => {
        try {
            await settingConfigFormRef?.current?.getForm().validateFields();
            setLoading(true)
            setContent('')
            sendControllerRef.current = new AbortController();
            sendMessage({
                text: value,
            }, sendControllerRef.current.signal)
        } catch (error) {
            message.error(error?.msg || '发送失败') 
        }
    }
    const handleCancelRequest = () => {
        sendControllerRef.current?.abort();
        cancelMessage();
    }
    useEffect(() => {
        // 新建会话id
        createChatId();
        return () => {
            sendControllerRef.current?.abort();
        }
    }, [])

    return (
        <section className='w-full h-full m-auto overflow-hidden flex flex-col justify-between '>
            <div className='w-full h-full flex-1 overflow-auto ' ref={scrollContainerRef}>
                <div className='py-6 max-w-7xl m-auto w-3/4 h-full'>
                    <MessageList />
                </div>
            </div>
            <div className='message-list shrink-0 py-4 max-w-7xl m-auto w-3/4 flex items-end-safe  gap-4 relative'>
                <div className='shrink-0 text-right absolute left-[-130px] bottom-4'>
                    <Button
                        type='primary'
                        icon={<PlusOutlined />}
                        onClick={handleCreate}
                        className='mb-3 h-[56px]'
                    >
                        新建会话
                    </Button>
                </div>
                <div className='flex-1 flex flex-col gap-4'>
                    <SettingConfig ref={settingConfigFormRef} />
                    <MessageSend
                        onRequest={handleSend}
                        onCancelRequest={handleCancelRequest} />

                </div>

            </div>
        </section>
    );
};
export default ChatAI;