import axios from 'axios';
import Constants from 'expo-constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

const apiUrl = Constants.expoConfig?.extra?.apiUrl;

const client = axios.create({
  baseURL: apiUrl,
  headers: { 
    Accept: 'application/json', 'Content-Type': 'application/json',
  },
  withCredentials: false,
  validateStatus: () => true,
});

client.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('auth_token');
  if (token) {
    (config.headers as any).Authorization = `Bearer ${token}`;
  }
  (config as any)._startTime = Date.now();
  return config;
});

export default client;
