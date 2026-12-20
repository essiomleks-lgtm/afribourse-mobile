import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PUSH_TOKEN_KEY = 'expo_push_token';

// Configuration du comportement des notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const pushNotificationService = {
  // Enregistrer le token push
  async registerForPushNotifications(): Promise<string | null> {
    if (!Device.isDevice) {
      return null;
    }

    // Vérifier les permissions
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      return null;
    }

    // Obtenir le token Expo Push
    const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
    
    if (!projectId) {
      return null;
    }
    const token = await Notifications.getExpoPushTokenAsync({ projectId });
    // Configuration spécifique Android
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Notifications par défaut',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#164997',
        sound: 'notification_sound.wav',
        enableVibrate: true,
        enableLights: true,
        bypassDnd: true,
        showBadge: true,
      });
    }

    // Mémorisé pour le retirer du serveur à la déconnexion
    await AsyncStorage.setItem(PUSH_TOKEN_KEY, token.data).catch(() => {});
    return token.data;
  },

  /** Dernier jeton Expo enregistré sur cet appareil. */
  async getStoredToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(PUSH_TOKEN_KEY);
    } catch {
      return null;
    }
  },

  // Écouter les notifications reçues (app au premier plan)
  addNotificationReceivedListener(callback: (notification: Notifications.Notification) => void) {
    return Notifications.addNotificationReceivedListener(callback);
  },

  // Écouter les clics sur les notifications
  addNotificationResponseReceivedListener(callback: (response: Notifications.NotificationResponse) => void) {
    return Notifications.addNotificationResponseReceivedListener(callback);
  },

  // Récupérer le dernier clic si l'app a été ouverte depuis une notification
  async getLastNotificationResponse() {
    return await Notifications.getLastNotificationResponseAsync();
  },

  async clearLastNotificationResponse() {
    await Notifications.clearLastNotificationResponseAsync();
  },

  // Planifier une notification locale (pour tests)
  async scheduleLocalNotification(title: string, body: string, data?: any) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data,
        sound: true,
        badge: 1,
      },
      trigger: null, // Immédiatement
    });
  },

  // Gérer le badge count
  async getBadgeCount(): Promise<number> {
    return await Notifications.getBadgeCountAsync();
  },

  async setBadgeCount(count: number) {
    await Notifications.setBadgeCountAsync(count);
  },

  // Effacer toutes les notifications
  async clearAllNotifications() {
    await Notifications.dismissAllNotificationsAsync();
  },

  // Annuler toutes les notifications programmées
  async cancelAllScheduledNotifications() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }
}

export default pushNotificationService;
