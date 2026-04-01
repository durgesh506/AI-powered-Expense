import { CATEGORIES } from "@/constants/categories";
import { Colors } from "@/constants/theme";
import { deleteExpense, getExpenses } from "@/services/storageService";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { Swipeable } from "react-native-gesture-handler";

export default function Home() {
  const [expenses, setExpenses] = useState<any[]>([]);

  // 🔹 Load data when screen focused
  useFocusEffect(
    useCallback(() => {
      const loadExpenses = async () => {
        const data = await getExpenses();
        setExpenses([...(data || [])].reverse());
      };

      loadExpenses();
    }, []),
  );

  // 🔹 Get Category Icon
  const getCategoryIcon = (category: string) => {
    const found = CATEGORIES.find((c) => c.label === category);
    return found ? found.icon : "💸";
  };

  // 🔹 Delete Handler
  const handleDelete = async (id: string) => {
    await deleteExpense(id);
    const data = await getExpenses();
    setExpenses([...(data || [])].reverse());
  };

  // 🔹 Swipe Delete UI
  const renderRightActions = (id: string) => (
    <TouchableOpacity
      onPress={() => handleDelete(id)}
      style={{
        backgroundColor: "red",
        justifyContent: "center",
        alignItems: "center",
        width: 80,
        borderRadius: 10,
        marginBottom: 10,
      }}
    >
      <Text style={{ color: "#fff", fontWeight: "bold" }}>Delete</Text>
    </TouchableOpacity>
  );

  // 🔹 Render Item
  const renderItem = ({ item }: any) => (
    <Swipeable renderRightActions={() => renderRightActions(item.id)}>
      <View
        style={{
          backgroundColor: "#1e1e1e",
          padding: 15,
          borderRadius: 10,
          marginBottom: 10,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* 🔹 Left Side (Icon + Text) */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ fontSize: 22, marginRight: 10 }}>
            {getCategoryIcon(item.category)}
          </Text>

          <View>
            <Text style={{ color: "#fff" }}>{item.title}</Text>
            <Text style={{ color: "#aaa", fontSize: 12 }}>₹{item.amount}</Text>
          </View>
        </View>
      </View>
    </Swipeable>
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.dark,
        padding: 20,
      }}
    >
      {/* 🔹 Buttons */}
      <TouchableOpacity
        onPress={() => router.push("/add-expense")}
        style={{
          backgroundColor: "#4CAF50",
          padding: 15,
          borderRadius: 10,
          marginBottom: 10,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          ➕ Add Expense
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/scan-receipt")}
        style={{
          backgroundColor: "#2196F3",
          padding: 15,
          borderRadius: 10,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          📸 Scan Receipt
        </Text>
      </TouchableOpacity>

      {/* 🔹 Expense List */}
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text
            style={{
              color: "#aaa",
              textAlign: "center",
              marginTop: 50,
            }}
          >
            No expenses yet 💸
          </Text>
        }
      />
    </View>
  );
}
