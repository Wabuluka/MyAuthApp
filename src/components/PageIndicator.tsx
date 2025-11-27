import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated } from "react-native";

interface PageIndicatorProps {
  currentPage: number;
  totalPages: number;
}

export const PageIndicator: React.FC<PageIndicatorProps> = ({
  currentPage,
  totalPages,
}) => {
  const animations = useRef(
    Array.from({ length: totalPages }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    animations.forEach((anim, index) => {
      Animated.timing(anim, {
        toValue: index === currentPage ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    });
  }, [currentPage]);

  return (
    <View style={styles.container}>
      {animations.map((anim, index) => {
        const width = anim.interpolate({
          inputRange: [0, 1],
          outputRange: [8, 24],
        });

        const backgroundColor = anim.interpolate({
          inputRange: [0, 1],
          outputRange: ["#E5E7EB", "#6366F1"],
        });

        return (
          <Animated.View
            key={index}
            style={[
              styles.indicator,
              {
                width,
                backgroundColor,
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  indicator: {
    height: 8,
    borderRadius: 4,
  },
});
