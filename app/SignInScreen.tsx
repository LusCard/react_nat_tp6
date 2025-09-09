import { SafeAreaView } from "react-native-safe-area-context";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import { Text } from "@/components/ui/text";
import { Input } from "@/components/ui/input";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";

export default function SignInScreen() {
  const [facing, setFacing] = useState<CameraType>("front");
  const [permission, requestPermission] = useCameraPermissions();
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  async function takePicture() {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        console.log("Photo taken:", photo);
        // Handle the photo (send to API, process, etc.)
        setIsCameraOpen(false);
      } catch (error) {
        console.error("Error taking picture:", error);
      }
    }
  }

  function handleFaceIdPress() {
    if (!permission?.granted) {
      setIsCameraOpen(true);
    }
  }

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
              <Text className="text-sm font-medium text-foreground">Email</Text>
              <Input
                placeholder="Enter your email"
                className="bg-input border-border"
              />
            </View>

            <View className="gap-2">
              <Text className="text-sm font-medium text-foreground">
                Password
              </Text>
              <Input
                placeholder="Enter your password"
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
                Sign In
              </Text>
            </TouchableOpacity>

            <Text className="text-muted-foreground text-center">
              OR SIGN IN WITH YOUR FACE
            </Text>

            <AlertDialog open={isCameraOpen} onOpenChange={setIsCameraOpen}>
              <AlertDialogTrigger asChild>
                <TouchableOpacity
                  className="bg-secondary py-3 px-4 rounded-lg items-center"
                  onPress={handleFaceIdPress}
                >
                  <Text className="text-secondary-foreground font-medium">
                    Sign In with Face ID
                  </Text>
                </TouchableOpacity>
              </AlertDialogTrigger>

              <AlertDialogContent className="w-full max-w-2xl">
                <AlertDialogTitle>Face Recognition</AlertDialogTitle>

                {permission?.granted ? (
                  // Permission not granted - show request UI
                  <>
                    <AlertDialogDescription>
                      We need camera access to verify your identity using facial
                      recognition.
                    </AlertDialogDescription>

                    <View style={styles.permissionContainer}>
                      <Text style={styles.permissionText}>
                        Camera permission is required for face recognition
                      </Text>

                      <View style={styles.permissionButtons}>
                        <AlertDialogCancel>
                          <Text>Cancel</Text>
                        </AlertDialogCancel>

                        <AlertDialogAction>
                          <Button
                            onPress={requestPermission}
                            className="bg-primary"
                          />
                        </AlertDialogAction>
                      </View>
                    </View>
                  </>
                ) : (
                  // Permission granted - show camera UI
                  <>
                    <AlertDialogDescription>
                      Please position your face in the frame for verification
                    </AlertDialogDescription>

                    <View style={styles.cameraContainer}>
                      <CameraView
                        ref={cameraRef}
                        style={styles.camera}
                        facing={facing}
                        mode="picture"
                      />

                      <View style={styles.cameraControls}>
                        <TouchableOpacity
                          style={styles.flipButton}
                          onPress={toggleCameraFacing}
                        >
                          <Text style={styles.flipText}>Flip Camera</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={styles.captureButton}
                          onPress={takePicture}
                        >
                          <View style={styles.captureButtonInner} />
                        </TouchableOpacity>
                      </View>
                    </View>

                    <View className="flex-row gap-3 mt-4">
                      <AlertDialogCancel>
                        <Text>Cancel</Text>
                      </AlertDialogCancel>
                      <AlertDialogAction>
                        <Text>Use Photo</Text>
                      </AlertDialogAction>
                    </View>
                  </>
                )}
              </AlertDialogContent>
            </AlertDialog>
          </View>
        </View>

        {/* Footer */}
        <View className="mt-8 items-center">
          <Text className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Text
              className="text-primary font-medium"
              onPress={() => router.push("/SignUpScreen")}
            >
              Sign up
            </Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  permissionContainer: {
    alignItems: "center",
    padding: 20,
    gap: 16,
  },
  permissionText: {
    textAlign: "center",
    fontSize: 16,
    marginBottom: 16,
  },
  permissionButtons: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "center",
  },
  cameraContainer: {
    width: "100%",
    height: 400,
    borderRadius: 12,
    overflow: "hidden",
    marginVertical: 16,
  },
  camera: {
    flex: 1,
  },
  cameraControls: {
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  flipButton: {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 12,
    borderRadius: 8,
  },
  flipText: {
    color: "white",
    fontWeight: "bold",
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(255,255,255,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "white",
    borderWidth: 3,
    borderColor: "rgba(0,0,0,0.2)",
  },
});
