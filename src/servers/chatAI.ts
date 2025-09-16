import { fetchStreamRequest } from '@/utils/request';
import { v4 as uuidv4 } from 'uuid';
import { 
    type SubmitChatMessageParams,
} from '@/types/chatAI';

const defaultChatMessageParams = {
    text: "", // 用户输入框替换
    robot: "", // 根据用户输入框替换
    model: "",
    business: "企微",
    chatId: '', // 前端生成替换
    history_required: true,
    user: {
        dsn: '', // 用户输入替换
        phone: '',
        province_code: '', // 用户表单选择替换
        city_code: "",
        channel: "",
        emotion_recognize: false,
        debug: false,
        evaluation: false,
        hallCode: "",
    },
    params: "",  
}

const formatChatMessageParams = (info: SubmitChatMessageParams) => {
    const { text, chatId, robot, ...other } = info;
    return {
        ...defaultChatMessageParams,
        text,
        chatId,
        robot,
        user: {
            ...defaultChatMessageParams.user,
            ...other,
        }
    }
}


// 创建会话id
export const createIdApi = async () => {
    return {
        chat_id: uuidv4()
    }
    // try {
    //     const data = await axiosRequest.request({
    //         url: '',
    //         method: 'POST'
    //     })
    //     return data
    // } catch (error) {
    //     message.error(error?.msg || '创建会话id失败')
    // }
}

// 提交会话
export const getChatMessageApi = async (params: SubmitChatMessageParams, signal: AbortSignal) => {
    const nowParams = formatChatMessageParams(params);
    const response = await fetchStreamRequest(
        '/api/openapi/llm/router/distribute',
        nowParams,
        {},
        {
            signal,
        }
    );
    return response;
}