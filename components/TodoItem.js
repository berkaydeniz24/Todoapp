import { View, Text, StyleSheet, Pressable } from "react-native";

export default function TodoItem({
  id,
  text,
  completed,
  onToggleComplete,
  onDelete,
}) {
  return (
    <Pressable
      android_ripple={{ color: "#e0e7ff" }}
      onPress={() => onToggleComplete(id)} // Tamamlandı / tamamlanmadı
      onLongPress={() => onDelete(id)} // Uzun basış → sil
      style={({ pressed }) => [
        styles.todoItem,
        completed && styles.completedItem,
        pressed && styles.pressedItem,
      ]}
    >
      <View style={styles.row}>
        <View style={[styles.statusDot, completed && styles.statusDotCompleted]} />
        <Text style={[styles.todoText, completed && styles.completedText]}>
          {text}
        </Text>
        {completed && <Text style={styles.checkmark}>✓</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  todoItem: {
    padding: 14,
    marginVertical: 6,
    marginHorizontal: 2,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#cbd2d9",
    marginRight: 10,
  },
  statusDotCompleted: {
    backgroundColor: "#34d399",
    borderColor: "#059669",
  },
  todoText: {
    fontSize: 16,
    color: "#111827",
    flex: 1,
  },
  completedItem: {
    backgroundColor: "#e5f6ff",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#9fb3c8",
  },
  pressedItem: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  checkmark: {
    marginLeft: 8,
    fontSize: 16,
    color: "#10b981",
    fontWeight: "700",
  },
});
