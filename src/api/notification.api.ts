import client from '@/config/api-client.config';
import { Platform } from 'expo';

const notificationApi = {
    savePushToken: async (pushToken: string): Promise<any> => {
        const {data} = await client.post(`/notifications/push/expo-token`, { 
            push_token: pushToken,
            platform: Platform.OS
        });
        return data;
    }
}

export default notificationApi;