import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  LoginCredentials,
  SignupCredentials,
  User,
} from "../../types/authIndex";

const STORAGE_KEYS = {
  USER: "@user",
  TOKEN: "@token",
  ONBOARDING: "@onboarding_completed",
};

class AuthService {
  // simulate API calls for login
  async login(credentials: LoginCredentials): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.email && credentials.password.length >= 6) {
          const user: User = {
            id: "1",
            name: credentials.email.split("@")[0],
            email: credentials.email,
            token: "mock-jwt-token" + Date.now(),
          };
          resolve(user);
        } else {
          reject(new Error("Invalid email or password"));
        }
      }, 1500);
    });
  }

  // Simulate API call for signup
  async signup(credentials: SignupCredentials): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (
          credentials.email &&
          credentials.password.length >= 6 &&
          credentials.name
        ) {
          const user: User = {
            id: "1",
            email: credentials.email,
            name: credentials.name,
            token: "mock-jwt-token-" + Date.now(),
          };
          resolve(user);
        } else {
          reject(new Error("Invalid signup data"));
        }
      }, 1500);
    });
  }

  // Store user data
  async storeUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, user.token);
    } catch (error) {
      throw new Error("Failed to store user data");
    }
  }

  // Get stored user
  async getStoredUser(): Promise<User | null> {
    try {
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      return null;
    }
  }

  // Check onboarding status
  async hasCompletedOnboarding(): Promise<boolean> {
    try {
      const completed = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING);
      return completed === "true";
    } catch (error) {
      return false;
    }
  }

  // Set onboarding as completed
  async setOnboardingCompleted(): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING, "true");
    } catch (error) {
      throw new Error("Failed to update onboarding status");
    }
  }

  // Clear all stored data
  async logout(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER);
      await AsyncStorage.removeItem(STORAGE_KEYS.TOKEN);
    } catch (error) {
      throw new Error("Failed to logout");
    }
  }
}

export default new AuthService();
