import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useAppDispatch } from "../../store";
import { completeOnboarding } from "../../store/onboardingSlice";
import { Button } from "../../components/Button";

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export const OnboardingScreen3: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();

  const handleComplete = () => {
    dispatch(completeOnboarding());
    // Navigation will automatically switch to auth screens
    // based on the AppNavigator logic
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>✨</Text>
        </View>
        <Text style={styles.title}>Stay Connected</Text>
        <Text style={styles.description}>
          Get real-time updates and never miss important moments
        </Text>
      </View>

      <View style={styles.footer}>
        <Button title="Let's Begin" onPress={handleComplete} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 24,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#FEF3C7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  icon: {
    fontSize: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 16,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 24,
  },
  footer: {
    paddingBottom: 24,
  },
});
