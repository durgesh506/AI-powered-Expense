import { Colors } from "@/constants/theme";
import { extractTextFromImage } from "@/services/ocrService";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImageManipulator from "expo-image-manipulator";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function ScanReceipt() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);
  const [photo, setPhoto] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState<string | null>(null);

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View>
        <Text>Camera permission required</Text>
        <TouchableOpacity onPress={requestPermission}>
          <Text>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 🔹 Strong Amount Extractor (FINAL)
  const extractAmount = (text: string) => {
    text = text.replace(/,/g, "");
    const nums = text.match(/\d+(\.\d+)?/g);

    if (!nums) return null;

    const numbers = nums.map(Number);

    return Math.max(...numbers).toString(); // biggest value = total
  };

  const takePhoto = async () => {
    // ✅ Step 1: Capture with compression
    const result = await cameraRef.current.takePictureAsync({
      quality: 0.3,
    });

    // ✅ Step 2: Resize image (IMPORTANT)
    const compressed = await ImageManipulator.manipulateAsync(
      result.uri,
      [{ resize: { width: 800 } }],
      { compress: 0.5, format: ImageManipulator.SaveFormat.JPEG },
    );

    setPhoto(compressed);

    setLoading(true);

    try {
      const text = await extractTextFromImage(compressed.uri);

      console.log("OCR TEXT:", text);

      const detectedAmount = extractAmount(text);

      console.log("FINAL AMOUNT:", detectedAmount);

      setAmount(detectedAmount);

      if (detectedAmount) {
        setTimeout(() => {
          router.replace({
            pathname: "/add-expense",
            params: { amount: detectedAmount },
          });
        }, 1200);
      }
    } catch (err) {
      console.log("OCR Error:", err);
    }

    setLoading(false);
  };

  return (
    <View style={{ flex: 1 }}>
      {!photo ? (
        <View style={{ flex: 1 }}>
          {/* ✅ FIX: CameraView without children */}
          <CameraView ref={cameraRef} style={{ flex: 1 }} />

          {/* ✅ Overlay Button */}
          <TouchableOpacity
            onPress={takePhoto}
            style={{
              position: "absolute",
              bottom: 40,
              alignSelf: "center",
              backgroundColor: "white",
              padding: 20,
              borderRadius: 50,
            }}
          />
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            backgroundColor: Colors.dark,
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
          {loading ? (
            <Text style={{ color: "#fff" }}>Scanning receipt... 🤖</Text>
          ) : (
            <>
              <Text style={{ color: "#fff", marginBottom: 10 }}>
                Image Captured ✅
              </Text>

              <Text style={{ color: "#4CAF50", fontSize: 20 }}>
                💰 Amount: {amount || "Not Found"}
              </Text>

              <TouchableOpacity
                onPress={() => {
                  setPhoto(null);
                  setAmount(null);
                }}
                style={{
                  marginTop: 20,
                  backgroundColor: "#2196F3",
                  padding: 10,
                  borderRadius: 10,
                }}
              >
                <Text style={{ color: "#fff" }}>Retake</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      )}
    </View>
  );
}
