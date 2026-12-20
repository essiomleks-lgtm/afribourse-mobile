import Constants from 'expo-constants';
import * as Updates from 'expo-updates';

async function checkUpdate() {
  if (Constants.appOwnership === 'expo' || !Updates.isEnabled) return;

  try {
    const update = await Updates.checkForUpdateAsync();
    if (update.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  } catch {
    // Une absence de réseau ne doit pas empêcher l'application de démarrer.
  }
}

export default checkUpdate;