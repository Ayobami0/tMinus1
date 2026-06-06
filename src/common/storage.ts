import * as SecureStore from "expo-secure-store";

export enum AppStoreKeys {
  ONBOARDING_COMPLETE = "isOnboardingComplete",
  AUTH_TOKEN = "authToken",
}

export class AppStore {
  static async getItem(key: AppStoreKeys) {
    return SecureStore.getItemAsync(key);
  }

  static async setItem(key: AppStoreKeys, value: string) {
    return SecureStore.setItemAsync(key, value);
  }

  static async removeItem(key: AppStoreKeys) {
    return SecureStore.deleteItemAsync(key);
  }

  static setItems(items: { key: AppStoreKeys; value: string }[]) {
    return Promise.all(items.map((item) => this.setItem(item.key, item.value)));
  }

  static async removeItems(keys: AppStoreKeys[]) {
    return Promise.all(keys.map((key) => this.removeItem(key)));
  }
}
