import { Tabs } from "expo-router";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";

import { HapticTab } from "@/components/haptic-tab";

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  const active = "#fbbf24";   // gold
  const inactive = "#fde68a"; // light gold

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,

        // Make label + icons use the same colors automatically
        tabBarActiveTintColor: active,
        tabBarInactiveTintColor: inactive,

        tabBarStyle: {
          backgroundColor: "#7c2d12",
          borderTopColor: "#b45309",
          borderTopWidth: 2,
          height: 64 + insets.bottom,
          paddingTop: 10,
          paddingBottom: Math.max(insets.bottom, 10),
          paddingHorizontal: 6,
        },

        tabBarLabelStyle: {
          fontWeight: "900",
          fontSize: 13,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size ?? 26} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="menu"
        options={{
          title: "Menu",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="menu" size={size ?? 26} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}