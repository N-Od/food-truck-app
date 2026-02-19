import { View, Text } from "react-native";

type Props = {
  title: string;
  description: string;
  price: string;
};

export default function MenuCard({ title, description, price }: Props) {
  return (
    <View
      style={{
        backgroundColor: "#ffedd5",
        borderColor: "#fed7aa",
        borderWidth: 1,
        borderRadius: 16,
        padding: 16,
      }}
    >
      <Text style={{ color: "#7c2d12", fontSize: 18, fontWeight: "900" }}>
        {title}
      </Text>

      <Text style={{ color: "#9a3412", marginTop: 6 }}>
        {description}
      </Text>

      {/* PRICE BADGE - GOLD */}
      <View
        style={{
          marginTop: 10,
          alignSelf: "flex-start",
          backgroundColor: "#fef3c7", // gold badge
          borderRadius: 999,
          paddingVertical: 6,
          paddingHorizontal: 10,
        }}
      >
        <Text style={{ color: "#b45309", fontWeight: "900" }}>{price}</Text>
      </View>
    </View>
  );
}