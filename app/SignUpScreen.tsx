import { SafeAreaView } from "react-native-safe-area-context";
import { View, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { Text } from "@/components/ui/text";
import { Input } from "@/components/ui/input";

export default function SignInScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 px-6 py-8">
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-foreground mb-2">
            Login Screen
          </Text>
          <Text className="text-muted-foreground">
            Welcome back! Please enter your details.
          </Text>
        </View>

        {/* Card-like Container */}
        <View className="bg-card rounded-2xl p-6 shadow-lg shadow-black/10 border border-border">
          {/* Card Header */}
          <View className="mb-6">
            <Text className="text-2xl font-semibold text-card-foreground mb-1">
              Welcome Back
            </Text>
            <Text className="text-muted-foreground">
              Enter your credentials to continue
            </Text>
          </View>

          {/* Form */}
          <View className="gap-4 mb-6">
            <View className="gap-2">
              <Text className="text-sm font-medium text-foreground">CUIL</Text>
              <Input
                placeholder="xx-xxxxxxxx-x"
                className="bg-input border-border"
              />
            </View>
            <View className="gap-2">
              <Text className="text-sm font-medium text-foreground">
                Password
              </Text>
              <Input
                placeholder="Enter your password (DON'T)"
                secureTextEntry
                className="bg-input border-border"
              />
            </View>
          </View>

          {/* Buttons */}
          <View className="gap-3">
            <TouchableOpacity
              className="bg-primary py-3 px-4 rounded-lg items-center"
              onPress={() => {}}
            >
              <Text className="text-primary-foreground font-medium">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View className="mt-8 items-center">
          <Text className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Text
              className="text-primary font-medium"
              onPress={() => router.push("/SignInScreen")}
            >
              Sign In
            </Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
