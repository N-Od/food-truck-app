import { View, Text, Pressable, ScrollView } from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#ffffff" }}
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 48,
        paddingBottom: 40,
      }}
    >
      {/* Header */}
      <View
        style={{
          backgroundColor: "#ffffff",
          borderColor: "#e5e7eb",
          borderWidth: 1,
          borderRadius: 18,
          padding: 18,
        }}
      >
        <Text style={{ color: "#991b1b", fontSize: 30, fontWeight: "900" }}>
          Munching Maniacs BBQ
        </Text>
        <Text style={{ color: "#4b5563", marginTop: 6 }}>
          Slow-smoked flavor on wheels 🔥
        </Text>
      </View>

      {/* About */}
      <View
        style={{
          marginTop: 14,
          backgroundColor: "#ffffff",
          borderColor: "#e5e7eb",
          borderWidth: 1,
          borderRadius: 18,
          padding: 16,
        }}
      >
        <Text style={{ color: "#991b1b", fontWeight: "900" }}>
          What we serve
        </Text>
        <Text style={{ color: "#4b5563", marginTop: 8 }}>
          Pulled pork, ribs, BBQ chicken, and burgers — smoked low and slow.
        </Text>
      </View>

      {/* Featured */}
      <View
        style={{
          marginTop: 14,
          backgroundColor: "#ffffff",
          borderColor: "#e5e7eb",
          borderWidth: 1,
          borderRadius: 18,
          padding: 16,
        }}
      >
        <Text style={{ color: "#991b1b", fontWeight: "900" }}>
          Featured today
        </Text>

        <View
          style={{
            marginTop: 10,
            backgroundColor: "#ffffff",
            borderColor: "#e5e7eb",
            borderWidth: 1,
            borderRadius: 14,
            padding: 12,
          }}
        >
          <Text style={{ color: "#991b1b", fontWeight: "800", fontSize: 16 }}>
            Pulled Pork Sandwich
          </Text>
          <Text style={{ color: "#4b5563", marginTop: 4 }}>
            Hickory smoked • house sauce • toasted bun
          </Text>

          <View style={{ marginTop: 10 }}>
            <View
              style={{
                backgroundColor: "#fee2e2",
                borderRadius: 999,
                paddingVertical: 6,
                paddingHorizontal: 10,
                alignSelf: "flex-start",
              }}
            >
              <Text style={{ color: "#991b1b", fontWeight: "900", fontSize: 12 }}>
                $9
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Button */}
      <Pressable
        onPress={() => router.push("/menu")}
        style={{
          marginTop: 18,
          backgroundColor: "#dc2626",
          borderRadius: 18,
          paddingVertical: 13,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#ffffff", fontWeight: "900", fontSize: 16 }}>
          View Full Menu
        </Text>
      </Pressable>
    </ScrollView>
  );
}