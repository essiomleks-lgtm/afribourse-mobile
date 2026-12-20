import {create} from 'zustand';
import useNotificationStore from './notification.store';

interface IBootStore {
    loading: boolean;
    setLoading: (value: boolean) => void;
    bootApp: () => Promise<void>;
}

const useBootStore = create<IBootStore>((set, get) => ({
    loading: false,
    setLoading: (value) => set({ loading: value }),
    bootApp: async () => {
        Promise.all([
            useNotificationStore.getState().bootNotification(),
        ]);
        set({ loading: false });
    }
}));

export default useBootStore;