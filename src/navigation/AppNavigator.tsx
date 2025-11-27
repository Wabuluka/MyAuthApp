import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAppDispatch, useAppSelector } from "../store";
import { loadStoredAuth } from "../store/authSlice";
import {
  loadOnboardingStatus,
  completeOnboarding,
} from "../store/onboardingSlice";

// Screens
import { OnboardingScreen1 } from "../screens/onboarding/OnboardingScreen1";
import { OnboardingScreen2 } from "../screens/onboarding/OnboardingScreen2";
import { OnboardingScreen3 } from "../screens/onboarding/OnboardingScreen3";
import { LoginScreen } from "../screens/auth/LoginScreen";
import { RegisterScreen } from "../screens/auth/RegisterScreen";
import { ForgotPasswordScreen } from "../screens/auth/ForgotPasswordScreen";
import { HomeScreen } from "../screens/HomeScreen";

const Stack = createNativeStackNavigator();

export const AppNavigator: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { completed: onboardingCompleted } = useAppSelector(
    (state) => state.onboarding
  );

  useEffect(() => {
    dispatch(loadStoredAuth());
    dispatch(loadOnboardingStatus());
  }, [dispatch]);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        {!onboardingCompleted ? (
          <>
            <Stack.Screen
              name="Onboarding1"
              component={OnboardingScreen1}
              initialParams={{
                onNext: () => {},
              }}
            />
            <Stack.Screen name="Onboarding2" component={OnboardingScreen2} />
            <Stack.Screen
              name="Onboarding3"
              component={OnboardingScreen3}
              initialParams={{
                onComplete: () => dispatch(completeOnboarding()),
              }}
            />
          </>
        ) : !isAuthenticated ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen
              name="ForgotPassword"
              component={ForgotPasswordScreen}
            />
          </>
        ) : (
          <Stack.Screen name="Home" component={HomeScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
