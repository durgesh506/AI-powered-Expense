import { CATEGORIES } from "@/constants/categories";
import { Colors } from "@/constants/theme";
import { saveExpense } from "@/services/storageService";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function AddExpense() {
  const params = useLocalSearchParams();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  // 🔥 AUTO FILL LOGIC (IMPORTANT)
  useEffect(() => {
    if (params.amount) {
      setAmount(String(params.amount));
    }
  }, [params.amount]);

  const handleSave = async () => {
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now().toString(),
      title,
      amount: Number(amount),
      category,
    };

    await saveExpense(newExpense);

    router.back();
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.dark,
        padding: 20,
      }}
    >
      <Text style={{ color: "#000000", fontSize: 20, marginBottom: 20 }}>
        Add Expense
      </Text>

      {/* Title */}
      <TextInput
        placeholder="Enter Title"
        placeholderTextColor="#aaa"
        value={title}
        onChangeText={setTitle}
        style={{
          backgroundColor: "#1e1e1e",
          color: "#fff",
          padding: 15,
          borderRadius: 10,
          marginBottom: 15,
        }}
      />

      {/* 🔥 AUTO FILLED AMOUNT */}
      <TextInput
        placeholder="Enter Amount"
        placeholderTextColor="#aaa"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{
          backgroundColor: "#1e1e1e",
          color: "#fff",
          padding: 15,
          borderRadius: 10,
          marginBottom: 20,
        }}
      />

      {/* Category */}
      <View
        style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 20 }}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.label}
            onPress={() => setCategory(cat.label)}
            style={{
              backgroundColor: category === cat.label ? "#4CAF50" : "#1e1e1e",
              padding: 10,
              borderRadius: 10,
              marginRight: 10,
              marginBottom: 10,
            }}
          >
            <Text style={{ color: "#fff" }}>
              {cat.icon} {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Save */}
      <TouchableOpacity
        onPress={handleSave}
        style={{
          backgroundColor: "#4CAF50",
          padding: 15,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          💾 Save Expense
        </Text>
      </TouchableOpacity>
    </View>
  );
}
