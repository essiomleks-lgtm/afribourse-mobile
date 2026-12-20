import notificationApi from "@/api/notification.api";

const notificationService = {
    savePushToken: async (pushToken: string): Promise<any> => {
        return await notificationApi.savePushToken(pushToken);
    }
}

export default notificationService;