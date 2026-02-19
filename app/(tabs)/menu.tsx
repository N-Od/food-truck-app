import { View, Text, Pressable, ScrollView } from "react-native";
import { router } from "expo-router";
import MenuCard from "@/components/MenuCard";

export default function MenuScreen() {
  return (
    <ScrollView
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 48,
        paddingBottom: 40,
      }}
      style={{ flex: 1, backgroundColor: "#ffffff" }}
    >
      <Text style={{ color: "#991b1b", fontSize: 28, fontWeight: "800" }}>
        Munching Maniacs BBQ
      </Text>

      <Text style={{ color: "#4b5563", marginTop: 8 }}>
        Real pit barbecue served hot and messy.
      </Text>

      {/* Menu Items */}
      <View style={{ marginTop: 18, gap: 12 }}>
        <MenuCard
          title="Pulled Pork Sandwich"
          description="Hickory smoked pork, house BBQ sauce, toasted bun"
          price="$9"
        />
        <MenuCard
          title="Barbecue Ribs"
          description="Fall-off-the-bone ribs with smoky glaze"
          price="$14"
        />
        <MenuCard
          title="BBQ Chicken Plate"
          description="Smoked chicken with classic sides"
          price="$11"
        />
        <MenuCard
          title="Pitmaster Burger"
          description="Beef burger topped with BBQ sauce and crispy onions"
          price="$10"
        />
      </View>

      {/* Hours / Location Info */}
      <View
        style={{
          marginTop: 18,
          backgroundColor: "#ffffff",
          borderColor: "#e5e7eb",
          borderWidth: 1,
          borderRadius: 16,
          padding: 16,
        }}
      >
        <Text style={{ color: "#991b1b", fontWeight: "900", fontSize: 16 }}>
          Hours & Locations
        </Text>

        <Text style={{ color: "#4b5563", marginTop: 10 }}>
          Mon–Fri: 11:00am–2:00pm — Downtown Plaza
        </Text>
        <Text style={{ color: "#4b5563", marginTop: 6 }}>
          Sat: 5:00pm–9:00pm — County Fairgrounds
        </Text>
        <Text style={{ color: "#4b5563", marginTop: 6 }}>
          Sun: Closed
        </Text>

        <View
          style={{
            marginTop: 12,
            backgroundColor: "#fee2e2",
            borderRadius: 12,
            padding: 10,
          }}
        >
          <Text style={{ color: "#991b1b", fontWeight: "800" }}>
            Tip:
          </Text>
          <Text style={{ color: "#4b5563", marginTop: 4 }}>
            Times can change for events listed — Please check the Menu tab for current information.
          </Text>
        </View>
      </View>

      {/* Back Button */}
      <Pressable
        onPress={() => router.push("/")}
        style={{
          marginTop: 18,
          backgroundColor: "#dc2626",
          borderRadius: 16,
          paddingVertical: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#ffffff", fontWeight: "900", fontSize: 16 }}>
          Back to Home
        </Text>
      </Pressable>
    </ScrollView>
  );
}