import { useEffect, forwardRef, useImperativeHandle } from 'react';
import { Form, Select, Input } from 'antd';
import {
    provinceConfig,
    type SettingConfigParams,
    initialSettingConfigParams,
    type SettingConfigForwardRef,
} from '@/types/chatAI';

import { useChatAIStore } from '@/stores/chatAI';


interface Props {
    [x: string]: unknown
}

const SettingConfig = forwardRef<SettingConfigForwardRef, Props>((props, ref) => {
    const [form] = Form.useForm();

    const configParams = useChatAIStore.use.configParams();
    const setConfigParams = useChatAIStore.use.setConfigParams();

    const onValuesChange = (_, allValues: SettingConfigParams) => {
        setConfigParams(allValues);
    }

    useEffect(() => {
        const params = form.getFieldsValue();
        if (JSON.stringify(params) !== JSON.stringify(configParams)) {
            form.setFieldsValue(configParams)
        }
    }, [configParams, form])

    useImperativeHandle(ref, () => ({
        getForm: () => {
            return form
        },
    }));

    return (
        <Form<SettingConfigParams>
            form={form}
            name="horizontal_login"
            layout="inline"
            className='setting-config-form'
            initialValues={initialSettingConfigParams}
            onValuesChange={onValuesChange}
        >
            <Form.Item
                name="robot"
                rules={[{ required: true, message: '请输入应用编码' }]}
            >
                <Input placeholder="输入应用编码" />
            </Form.Item>
            <Form.Item
                name="dsn"
                rules={[{ required: true, message: '请输入用户标识' }]}
            >
                <Input placeholder="输入用户标识" />
            </Form.Item>
            <Form.Item
                name="province_code"
                rules={[{ required: true, message: '请选择省份' }]}
            >
                <Select
                    style={{ width: '200px' }}
                    placeholder="省份"
                    options={provinceConfig} />
            </Form.Item>

        </Form>
    );
});
export default SettingConfig;