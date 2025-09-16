type Callback = (obj: {
    status?: 'done' | 'cancel' | 'error',
    content?: string;
    error?: unknown;
}) => void
export const transformChatAIContent = async (response: unknown, callback: Callback) => {
    try {
        const reader = response?.body?.getReader();
        const decoder = new TextDecoder('utf-8');
        let buffer = "";
        while (true) {
            const { done, value } = await reader.read();
            console.log('222done', done)
            if (done) {
                callback({
                    'status': 'done'
                })
                break;
            };
            buffer += decoder.decode(value, { stream: true });
            if (!buffer) continue;

            let boundary = buffer.indexOf("\n");
            while (boundary !== -1) {
                const chunk = buffer.slice(0, boundary).trim();
                buffer = buffer.slice(boundary + 1);

                if (chunk) {
                    try {
                        const jsonContent = JSON.parse(chunk);
                        if (Number(jsonContent.errorCode) === 0) {
                            const content = jsonContent?.biz?.list?.[0]?.content;
                            if (content) {
                                callback({ content });
                            }
                        }
                    } catch (e) {
                        console.warn("不完整的 JSON，继续等待", chunk);
                    }
                }
                boundary = buffer.indexOf("\n");
            }
        }
    } catch (error) {
        console.log(999, error)
        if (error?.name === 'AbortError') {
            callback({
                status: 'cancel',
            })
            return;
        }
        callback({
            status: 'error',
            error,
        })

        console.error('transformStream error:', error);
        throw error;
    }
}