import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function ProfileScreen() {
  const { id } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22 }}>Profile Screen</Text>
      <Text style={{ fontSize: 18, marginTop: 10 }}>User ID: {id}</Text>
    </View>
  );
}
