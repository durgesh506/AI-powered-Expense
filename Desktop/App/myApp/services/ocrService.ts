export const extractTextFromImage = async (imageUri: string) => {
  try {
    const formData = new FormData();

    // Image data attach karo
    formData.append("file", {
      uri: imageUri,
      name: "receipt.jpg",
      type: "image/jpeg",
    } as any);

    // --- API Configuration Updates ---
    formData.append("language", "eng");
    formData.append("isTable", "true"); // Raseed ke liye best hai
    formData.append("scale", "true"); // Chote text ko bada karke scan karega
    formData.append("OCREngine", "2"); // Engine 2 zyada fast aur accurate hai
    formData.append("detectOrientation", "true"); // 🔥 Tedhi photo ko sahi karega
    formData.append("isOverlayRequired", "false"); // Response size chota rakhega

    const response = await fetch("https://api.ocr.space/parse/image", {
      method: "POST",
      headers: {
        apikey: "K86974946288957", // Jab apni key mile toh yahan badal dena
      },
      body: formData,
    });

    const result = await response.json();

    // 🔹 Debugging ke liye full response dekho
    console.log("OCR FULL RESPONSE:", JSON.stringify(result, null, 2));

    // 🔹 Check karo ki API ne error toh nahi diya
    if (result.IsErroredOnProcessing) {
      console.log("API Error Message:", result.ErrorMessage);
      return "";
    }

    // 🔹 Safe return
    const parsedText = result?.ParsedResults?.[0]?.ParsedText;
    return parsedText || "";
  } catch (error) {
    console.error("OCR Service Error:", error);
    return ""; // Error hone par khali string bhej do
  }
};
