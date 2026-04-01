import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "expenses";
export const deleteExpense = async (id) => {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    const expenses = existing ? JSON.parse(existing) : [];

    const updatedExpenses = expenses.filter((item) => item.id !== id);

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedExpenses));
  } catch (e) {
    console.log("Error deleting:", e);
  }
};
// 🔹 Save Expense
export const saveExpense = async (expense) => {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    const expenses = existing ? JSON.parse(existing) : [];

    expenses.push(expense);

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (e) {
    console.log("Error saving:", e);
  }
};

// 🔹 Get Expenses
export const getExpenses = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.log("Error fetching:", e);
    return [];
  }
};
