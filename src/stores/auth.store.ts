import { LoginRequest, User } from '@/interfaces/auth.interface';
import {create} from 'zustand';
import authService from "@/services/auth.service";

interface IAuthStore {
    user: User | null;
    loading: boolean;
    isAuthenticated: boolean;
    setAuthenticated: (value: boolean) => void;
    bootAuth(): Promise<void>;
    login: (payload: LoginRequest) => void;
    register: (payload: any) => void;
    logout: () => void;
}

const useAuthStore = create<IAuthStore>((set, get) => ({
    user: null,
    loading: true,
    isAuthenticated: false,
    setAuthenticated: (value) => set({ isAuthenticated: value }),
    bootAuth: async () => {
        try {
            const user = await authService.getMe();
            set({ user, isAuthenticated: true });
        }catch (error) {
            console.error('Error booting auth:', error);
        }
        finally {
            set({ loading: false });
        }

    },
    login: async (payload) => {

    },

    register: async (payload) => {

    },

    logout: async () => {

    }

}));

export default useAuthStore;