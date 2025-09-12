import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Dimensions,
  Text,
} from "react-native";
import { router } from "expo-router";
import { Input } from "@/components/ui/input";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";

import { useState, useRef, useEffect } from "react";

export default function SignInScreen() {
  const [facing, setFacing] = useState<CameraType>("front");
  const [permission, requestPermission] = useCameraPermissions();
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  useEffect(() => {
    if (permission?.granted) {
      setHasPermission(true);
    }
  }, [permission]);

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  async function takePicture() {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        console.log("Photo taken:", photo);
        setIsCameraOpen(false);
      } catch (error) {
        console.error("Error taking picture:", error);
      }
    }
  }

  async function handleFaceIdPress() {
    if (!permission) {
      const { granted } = await requestPermission();
      if (granted) {
        setHasPermission(true);
        setIsCameraOpen(true);
      }
    } else if (permission.granted) {
      setIsCameraOpen(true);
    } else {
      setIsCameraOpen(true);
    }
  }

  async function handleRequestPermission() {
    const { granted } = await requestPermission();
    if (granted) {
      setHasPermission(true);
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
                Sign In
              </Text>
            </TouchableOpacity>

            <Text className="text-muted-foreground text-center">
              OR SIGN IN WITH YOUR FACE
            </Text>

            <TouchableOpacity
              className="bg-secondary py-3 px-4 rounded-lg items-center"
              onPress={handleFaceIdPress}
            >
              <Text className="text-secondary-foreground font-medium">
                Sign In with Face ID
              </Text>
            </TouchableOpacity>

            {/* Camera Modal */}
            <Modal
              visible={isCameraOpen}
              animationType="slide"
              transparent={true}
              onRequestClose={() => setIsCameraOpen(false)}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  <Text>Face Recognition</Text>

                  {!hasPermission ? (
                    <>
                      <Text>
                        We need camera access to verify your identity using
                        facial recognition.
                      </Text>

                      <View style={styles.permissionContainer}>
                        <Text style={styles.permissionText}>
                          Camera permission is required for face recognition
                        </Text>

                        <View style={styles.permissionButtons}>
                          <TouchableOpacity
                            onPress={() => setIsCameraOpen(false)}
                          >
                            <Text>Cancel</Text>
                          </TouchableOpacity>

                          <TouchableOpacity onPress={handleRequestPermission}>
                            <Text>Grant Permission</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </>
                  ) : (
                    <>
                      <Text>
                        Please position your face in the oval frame for
                        verification
                      </Text>

                      <View style={styles.cameraContainer}>
                        <CameraView
                          ref={cameraRef}
                          style={styles.camera}
                          facing={facing}
                          mode="picture"
                        />

                        {/* Oval overlay */}
                        <View style={styles.ovalOverlay}>
                          <View style={styles.ovalMask} />
                        </View>
                      </View>

                      <View style={styles.modalButtons}>
                        <TouchableOpacity
                          onPress={() => setIsCameraOpen(false)}
                        >
                          <Text>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={takePicture}>
                          <Text>Use Photo</Text>
                        </TouchableOpacity>
                      </View>
                    </>
                  )}
                </View>
              </View>
            </Modal>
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

const { width, height } = Dimensions.get("window");
const OVAL_WIDTH = 250;
const OVAL_HEIGHT = 320;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    width: "90%",
    maxWidth: 400,
    alignItems: "center",
  },
  modalButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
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
    width: OVAL_WIDTH + 40,
    height: OVAL_HEIGHT + 40,
    borderRadius: 12,
    overflow: "hidden",
    marginVertical: 16,
    position: "relative",
  },
  camera: {
    width: "100%",
    height: "100%",
  },
  ovalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    pointerEvents: "none",
  },
  ovalMask: {
    width: OVAL_WIDTH,
    height: OVAL_HEIGHT,
    borderRadius: OVAL_HEIGHT / 2,
    borderWidth: 4,
    borderColor: "white",
    backgroundColor: "transparent",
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
