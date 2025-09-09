import { Redirect } from "expo-router";
import { JSX, useEffect, useState } from "react";
import { View, ActivityIndicator, Text } from "react-native";

export default function Index(): JSX.Element {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  if (!isReady) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-black">
        <ActivityIndicator size="large" className="text-blue-500" />
        <Text className="mt-4 text-gray-600 dark:text-gray-400">
          Loading...
        </Text>
      </View>
    );
  }
  return <Redirect href={"/SignInScreen"} />;
}
