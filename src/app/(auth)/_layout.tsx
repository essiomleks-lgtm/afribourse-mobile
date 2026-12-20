import LoadingScreen from '@/components/loading/loading-screen';
import useAuthStore from '@/stores/auth.store';
import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';

export default function AuthLayout() {
    const { loading} = useAuthStore();

    if (loading) {
        return (
            <LoadingScreen />
        )
    }
    return (
        <Stack 
        screenOptions={{
            headerShown: false,
            contentStyle: styles.screenContent
        }} 
        />
    );

}

const styles = StyleSheet.create({
    screenContent: {
        backgroundColor: '#fff',
        flex: 1,
    }
})