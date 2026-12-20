import { View, Text, StyleSheet, Pressable } from 'react-native';
import type { FallbackProps } from 'react-error-boundary';


export default function ErrorScreen({ error, resetErrorBoundary }: FallbackProps) {
    return (
        <View style={styles.container}>
        <View style={styles.errorBox}>
            <Text style={styles.errorTitle}>Erreur</Text>
            <Text style={styles.errorMessage}>
            Quelque chose s'est mal passé. Veuillez réessayer.
            </Text>
            <View style={styles.buttons}>
            <Pressable 
                style={[styles.button, styles.buttonPrimary]}
                onPress={resetErrorBoundary}
            >
                <Text style={styles.buttonText}>Réessayer</Text>
            </Pressable>
            </View>
        </View>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 24,
  },
  errorBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#EF4444',
    marginBottom: 12,
  },
  errorMessage: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
    lineHeight: 20,
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#164997',
  },
  buttonSecondary: {
    backgroundColor: '#E5E7EB',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  buttonTextSecondary: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
});
