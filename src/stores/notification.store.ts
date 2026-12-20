import pushNotificationService from '@/services/push-notification.service';
import notificationService from '@/services/notification.service';
import {create} from 'zustand';

interface INotificationStore {
    loading: boolean;
    pushToken: string | null;
    bootNotification: () => Promise<void>;
    registerPushToken: () => Promise<void>;
    setupNotificationListeners: () => Promise<void>;
}

const useNotificationStore = create<INotificationStore>((set, get) => ({
    loading: true,
    pushToken: null,
    bootNotification: async () => {
        try {
            Promise.all([
                get().registerPushToken(),
                get().setupNotificationListeners(),
            ]);
        } finally {
            set({loading: false});
        }
    },
    registerPushToken: async () => {
        const token = await pushNotificationService.registerForPushNotifications();
        set({ pushToken: token });
        // Envoyer le token au backend
        if (token) {
            try {
                await notificationService.savePushToken(token);
            } catch (error) {
            }
        }
    },

    setupNotificationListeners: async () => {

    }
    
}));

export default useNotificationStore;