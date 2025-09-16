export const MessageRoleType = {
    user: 'user',
    ai: 'ai',
} as const

export type MessageRoleType = typeof MessageRoleType[keyof typeof MessageRoleType]

export type MessageType = {
    uuid: string;
    role: MessageRoleType;
    content?: string;
    loading?: boolean;
}

export type SendMessageType = {
    text: string;
    uuid?: string;
}

export const provinceConf = {
    '600101': '广东省', '600102': '上海市', '600103': '江苏省', '600104': '浙江省',
    '600105': '福建省', '600201': '四川省', '600202': '湖北省', '600203': '湖南省',
    '600204': '陕西省', '600205': '云南省', '600301': '安徽省', '600302': '广西壮族自治区',
    '600303': '新疆维吾尔自治区', '600304': '重庆市', '600305': '江西省', '600401': '甘肃省',
    '600402': '贵州省', '600403': '海南省', '600404': '宁夏回族自治区', '600405': '青海省',
    '600406': '西藏自治区', '609001': '北京', '609801': '港澳台', '609902': '天津市',
    '609903': '山东省', '609904': '河南省', '609905': '辽宁省', '609906': '河北省',
    '609907': '山西省', '609908': '内蒙古自治区', '609909': '吉林省', '609910': '黑龙江省','153':'集团'
} as const

export const provinceConfig: {label: string, value: string}[] = Object.keys(provinceConf).map(key => ({
    value: key,
    label: provinceConf[key]
}))

export type SettingConfigParams = {
    robot: string;
    dsn: string;
    province_code: keyof typeof provinceConf
}

export const initialSettingConfigParams: SettingConfigParams = {
    robot: '174786721467600001',
    dsn: '',
    province_code: '153',
}

export type SubmitChatMessageParams = SettingConfigParams & {chatId: string, text: string} 

export type SettingConfigForwardRef = {
    getForm: () => unknown;
}