import ErrorScreen from "@/components/fallback/error-screen";
import useAuthStore from "@/stores/auth.store";
import useBootStore from "@/stores/boot.store";
import checkUpdate from "@/utils/update-check";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import {ErrorBoundary} from "react-error-boundary";


export default function RootLayout() {
  const {user} = useAuthStore();
  const {bootApp} = useBootStore();

  useEffect(() => {
    checkUpdate();
  }, []);

  useEffect(() => {
    if(user?.id){
      bootApp();
    }
  }, [user?.id])

  return (
    <ErrorBoundary FallbackComponent={ErrorScreen}>
      <StatusBar style="auto" />
      <Stack screenOptions={{headerShown: false}} />
    </ErrorBoundary>
  );
}
