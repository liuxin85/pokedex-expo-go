import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Details() {
  const params = useLocalSearchParams();
  console.log(params);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack.Screen options={{ title: params.name as string }} />
      <ScrollView
        contentContainerStyle={{
          gap: 16,
          padding: 16,
        }}
      >
        <Text>{JSON.stringify(params)}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
