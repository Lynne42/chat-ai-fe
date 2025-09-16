// userStore.ts
import { v4 as uuidv4 } from 'uuid';

import { createStore } from './index';
import type { MessageType, SendMessageType, SettingConfigParams } from '@/types/chatAI';
import { MessageRoleType, initialSettingConfigParams } from '@/types/chatAI';

import { transformChatAIContent } from '@/utils/format';

import {
    createIdApi,
    getChatMessageApi,
} from '@/servers/chatAI';

const initialMessage = [{
    role: MessageRoleType.ai,
    content: '您好，这里是电信智能客服助手！我可以帮您查询话费流量、办理套餐、宽带报修等业务。请告诉我您的需求，我会尽快为您解答～',
    uuid: uuidv4(),
    loading: false,
}]

type ChatAIState = {
    currentChatId: string;
    setCurrentChatId: (id: string) => void;
    createChatId: () => Promise<void>;

    configParams: SettingConfigParams;
    setConfigParams: (params: SettingConfigParams) => void,

    content: string;
    setContent: (content: string) => void;

    loading: boolean;
    setLoading: (v: boolean) => void;

    messages: MessageType[];
    sendMessage: (message: SendMessageType, signal: AbortSignal) => Promise<void>;
    setMessages: (messages: MessageType[]) => void;
    appendMessage: (uuid: string, message: MessageType) => void;
    cancelMessage: () => void;
    errorMessage: () => void;
    clearMessage: () => void;
}

export const useChatAIStore = createStore<ChatAIState>(
    (set, get) => ({
        currentChatId: '',
        setCurrentChatId: (id: string) => set({ currentChatId: id }),
        createChatId: async () => {
            try {
                const { chat_id } = await createIdApi()
                set({
                    currentChatId: chat_id,
                })
            } catch (error) {
                //
            }
        },

        configParams: initialSettingConfigParams,
        setConfigParams: (params: SettingConfigParams) => set({
            configParams: params,
        }),

        content: '',
        setContent: (content: string) => set({ content }),

        loading: false,
        setLoading: (v) => set({ loading: v }),

        messages: initialMessage,
        sendMessage: async (info, signal) => {
            const aiuuid = uuidv4();
            set((state: ChatAIState) => ({
                messages: [...state.messages, {
                    ...info,
                    uuid: uuidv4(),
                    role: MessageRoleType.user,
                    content: info.text,

                }, {
                    role: MessageRoleType.ai,
                    uuid: aiuuid,
                    loading: true,
                }]
            }))

            try {
                const otherParams = get().configParams;
                const chatId = get().currentChatId;

                const response = await getChatMessageApi({
                    ...info,
                    ...otherParams,
                    chatId
                }, signal)
                if (!response.body) return;


                transformChatAIContent(response, (backData: any) => {
                    if (backData?.status) {
                        if (backData?.status === 'done') {
                            set({ loading: false })
                        } else if (backData?.status === 'error') {
                            get().errorMessage()
                        }

                    } else if (backData?.content) {
                        get().appendMessage(aiuuid, {
                            content: backData?.content
                        })
                    }
                })
            } catch (error: any) {
                if (error?.isCanceled) {
                    get().cancelMessage()
                } else {
                    set({ loading: false })
                    get().appendMessage(aiuuid, {
                        content: ''
                    })
                }

            }
        },
        setMessages: (messages: MessageType[]) => set({ messages }),
        appendMessage: (uuid: string, message: MessageType) => set((state: ChatAIState) => {
            const lastMessage = state.messages.find(msg => msg.uuid === uuid);
            if (lastMessage && lastMessage.role === MessageRoleType.ai) {
                lastMessage.loading = false;
                lastMessage.content = message.content;
            }
        }),
        cancelMessage: () => set((state: ChatAIState) => {
            const lastMessage = state.messages[state.messages.length - 1];
            if (lastMessage && lastMessage.role === MessageRoleType.ai) {
                if (lastMessage.loading) {
                    lastMessage.loading = false;
                    if (!lastMessage.content) {
                        lastMessage.content = '已取消生成'
                    }
                    set({ loading: false })
                }
            }
        }),
        errorMessage: () => set((state: ChatAIState) => {
            const lastMessage = state.messages[state.messages.length - 1];
            if (lastMessage && lastMessage.role === MessageRoleType.ai) {
                if (lastMessage.loading) {
                    lastMessage.loading = false;
                    if (!lastMessage.content) {
                        lastMessage.content = '发生错误'
                    }
                    set({ loading: false })
                }
            }
        }),
        clearMessage: () => set({
            content: '',
            loading: false,
            messages: initialMessage,
            configParams: initialSettingConfigParams,
        })
    }),
)
