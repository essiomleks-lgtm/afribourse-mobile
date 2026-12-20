import authApi from "@/api/auth.api";
import AsyncStorage from '@react-native-async-storage/async-storage';

const authService = {
    getMe: async () => {
        const data = await authApi.getMe();
        return data;
    },

    login: async (email: string, password: string) => {
        const data = await authApi.login(email, password);
        return data;
    },


    logout: async () => {
        const data = await authApi.logout();
        await AsyncStorage.removeItem('auth_token');
        return data;
    }
};

export default authService;