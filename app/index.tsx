import { Link } from "expo-router";
import { Button, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Welcome to Expo Deep Link Demo
      </Text>

      <Link href="/profile/123" asChild>
        <Button title="Go to Profile 123" />
      </Link>
    </View>
  );
}
