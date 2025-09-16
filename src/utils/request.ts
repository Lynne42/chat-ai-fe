import axios, {
    type AxiosInstance,
    type InternalAxiosRequestConfig,
    type AxiosResponse
} from 'axios'
import { message } from 'antd';


// 用于默认请求
const axiosRequest: AxiosInstance = axios.create({
    timeout: 10000,
    withCredentials: true,
});

// error code 处理
const errorCodeHandler = (status: number) => {
    switch (status) {
        case 401:
            break;
        case 403:
            break;
        default:
    }
}

// 请求拦截器
axiosRequest.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem('accessToken')
        if (token && config.headers) {
            config.headers = config.headers || {} as Record<string, string>;
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

axiosRequest.interceptors.response.use(
    (response: AxiosResponse) => {
        const { data } = response;
        if (data.code !== 0) {
            console.error('接口错误：', data.message)
            errorCodeHandler(data.code);
            return Promise.reject(data)
        }
        return data.data
    },
    (error) => {
        if (error.response) {
            errorCodeHandler(error.response.status);
        } else if (error.code === 'ECONNABORTED') {
            message.error('请求超时, 请稍后再试')
        }
        return Promise.reject(error)
    }
)

export default axiosRequest;


// 用于流式请求
export async function fetchStreamRequest(
    url: string,
    data: Record<string, unknown>,
    headers?: Record<string, unknown> | undefined = { 'Content-Type': 'application/json' },
    config?: RequestInit,
) {
    // const token = localStorage.getItem('accessToken');
    const _headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream, application/json',
        ...headers,
        // Authorization: `Bearer ${token}`,
    };

    const requestData = {
        ...data,
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: _headers,
            body: JSON.stringify(requestData),
            ...config,
        });
        console.log(33, response)

        if (!response.ok || !response.body) {
            if (response?.json && response.headers.get('content-type')?.includes('application/json')) {
                const jsonData = await response.json();
                (response as any).data = jsonData;
            }
            throw response;
        }

        return response;
    } catch (error: any) {
        console.log(44, error);

        if (error?.name === 'AbortError') {
            return Promise.reject({ isCanceled: true, error });
        }

        // ✅ 其他错误才提示
        setTimeout(() => {
            message.warning(error?.message || error?.data?.message);
            errorCodeHandler(error?.status);
        }, 0);

        throw error;
    }
}