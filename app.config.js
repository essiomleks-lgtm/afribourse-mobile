import "@expo/env";
import { config } from "dotenv";
config()

export default {
    expo: {
        name: "AfriBourse",
        description: "Application d’investissement dédiée à la BRVM, la bourse régionale des valeurs mobilières de l’Afrique de l’Ouest.",
        copyright: "© 2026 AfriBourse. Tous droits réservés.",
        slug: "afribourse",
        version: "1.0.0",
        orientation: "portrait",
        icon: "./assets/images/logo.png",
        scheme: "afribourse",
        userInterfaceStyle: "automatic",
        newArchEnabled: true,
        platforms: ["ios", "android"],
        ios: {
            keywords: "BRVM,bourse,investissement,actions,finance,Afrique de l’Ouest",
            category: "FINANCE",
            bundleIdentifier: "com.afribourse.app",
            supportsTablet: true,
            infoPlist: {
                ITSAppUsesNonExemptEncryption: false,
                NSUbiquitousContainers: {
                    "iCloud.com.afribourse.app": {
                        NSUbiquitousContainerIsDocumentScopePublic: true,
                        NSUbiquitousContainerName: "AfriBourse",
                        NSUbiquitousContainerSupportedFolderLevels: "Any"
                    }
                },
                NSUserNotificationsUsageDescription: "Les notifications vous informent des actualités des marchés et des événements importants de votre compte.",
                NSLibraryUsageDescription: "L’accès à votre photothèque permet de sélectionner des documents pour votre compte.",
                NSLibraryAddUsageDescription: "L’application peut enregistrer des documents dans votre photothèque."
            },
            permissions: ["NOTIFICATIONS"],
            associatedDomains: ["applinks:africbourse.com"]
        },
        android: {
            package: "com.afribourse.app",
            category: "FINANCE",
            keywords: "BRVM,bourse,investissement,actions,finance,Afrique de l’Ouest",
            adaptiveIcon: {
                backgroundColor: "#ffffff",
                foregroundImage: "./assets/images/logo-foreground.png",
                backgroundImage: "./assets/images/logo.png",
                monochromeImage: "./assets/images/logo-foreground.png"
            },
            edgeToEdgeEnabled: true,
            predictiveBackGestureEnabled: false,
            enablePngCrunchInReleaseBuilds: false,
            googleServicesFile: "./google-services.json",
            useNextNotificationsApi: true,
            permissions: ["NOTIFICATIONS"],
            intentFilters: [
                {
                    action: "VIEW",
                    autoVerify: true,
                    data: [
                        {
                            scheme: "https",
                            host: "africbourse.com"
                        }
                    ],
                    category: ["BROWSABLE", "DEFAULT"]
                }
            ]
        },
        plugins: [
            "expo-router",
            "expo-asset",
            "expo-font",
            "expo-image",
            "expo-status-bar",
            "@react-native-community/datetimepicker",
            "expo-web-browser",
            "expo-sharing",
            ["expo-camera", { cameraPermission: "Autoriser l’accès à la caméra pour scanner des documents ou des codes liés au compte." }],
            [
                "expo-splash-screen",
                {
                    image: "./assets/images/logo-foreground.png",
                    imageWidth: 200,
                    resizeMode: "contain",
                    backgroundColor: "#ffffff"
                }
            ],
            [
                "expo-notifications",
                {
                    icon: "./assets/images/logo-foreground.png",
                    color: "#ffffff",
                    sounds: ["./assets/notification_sound.wav"] //ajouter un fichier audio à jouer pour les notifications
                }
            ]
        ],
        notification: {
            icon: "./assets/images/logo-foreground.png",
            color: "#ffffff",
            androidMode: "default",
            androidCollapsedTitle: "AfriBourse"
        },
        experiments: {
            typedRoutes: true,
            reactCompiler: true
        },
        updates: {
            enabled: true,
            url: "https://u.expo.dev/22812d76-59d7-4c01-b477-0dcdba858ec6", // URL EAS Update à renseigner.
            checkAutomatically: "ON_LOAD",
            fallbackToCacheTimeout: 0,
            channel: "production"
        },
        extra: {
            apiUrl: process.env.EXPO_PUBLIC_API_URL, // à renseigner
            websiteUrl: "https://africbourse.com",
            supportEmail: "",
            supportUrl: "",
            privacyPolicyUrl: "",
            termsOfServiceUrl: "",
            eas: {
                projectId: "22812d76-59d7-4c01-b477-0dcdba858ec6" // ID du projet EAS à renseigner.
            }
        },
        runtimeVersion: {
            policy: "sdkVersion"
        }
    }
}
