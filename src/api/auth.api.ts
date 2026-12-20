import client from "@/config/api-client.config";

const authApi = {
    getMe: async () => {
        const response = await client.get('/auth/me');
        return response.data;
    },
    
    login: async (email: string, password: string) => {
        const response = await client.post('/auth/login', { email, password });
        return response.data;
    },

    logout: async () => {
        const response = await client.post('/auth/logout');
        return response.data;
    }
}

export default authApi;