import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TodoItem from "./components/TodoItem";

export default function App() {
  const [enteredTaskText, setEnteredTaskText] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // 'all' | 'active' | 'completed'

  function taskInputHandler(enteredText) {
    setEnteredTaskText(enteredText);
  }

  function addTaskHandler() {
    if (enteredTaskText.trim().length === 0) {
      return;
    }

    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: Math.random().toString(),
        text: enteredTaskText,
        completed: false,
      },
    ]);

    setEnteredTaskText("");
    Keyboard.dismiss();
  }

  function deleteTaskHandler(id) {
    setTasks((currentTasks) => {
      return currentTasks.filter((task) => task.id !== id);
    });
  }

  function toggleCompleteHandler(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function changeFilter(nextFilter) {
    setFilter(nextFilter);
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // all
  });

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.contentContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.header}>
          <Text style={styles.title}>My Todo List</Text>
          <Text style={styles.subtitle}>
            Tap to toggle complete, long-press to delete
          </Text>
        </View>

        {/* Input area */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Add your task..."
            onChangeText={taskInputHandler}
            value={enteredTaskText}
          />
          <Button title="Add" onPress={addTaskHandler} />
        </View>

        {/* Filter buttons */}
        <View style={styles.filterContainer}>
          <FilterButton
            label="All"
            active={filter === "all"}
            onPress={() => changeFilter("all")}
          />
          <FilterButton
            label="Active"
            active={filter === "active"}
            onPress={() => changeFilter("active")}
          />
          <FilterButton
            label="Completed"
            active={filter === "completed"}
            onPress={() => changeFilter("completed")}
          />
        </View>

        {/* List area */}
        <View style={styles.listContainer}>
          <FlatList
            data={filteredTasks}
            renderItem={({ item }) => (
              <TodoItem
                id={item.id}
                text={item.text}
                completed={item.completed}
                onToggleComplete={toggleCompleteHandler}
                onDelete={deleteTaskHandler}
              />
            )}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No tasks yet. Add one!</Text>
            }
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function FilterButton({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.filterButton, active && styles.filterButtonActive]}
    >
      <Text
        style={[
          styles.filterButtonText,
          active && styles.filterButtonTextActive,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f7",
  },
  contentContainer: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 16,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1f2933",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#7b8794",
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  textInput: {
    borderColor: "#d3d3e0",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    width: "75%",
    borderRadius: 10,
    backgroundColor: "#ffffff",
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 12,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#d3d3e0",
    backgroundColor: "#ffffff",
  },
  filterButtonActive: {
    backgroundColor: "#4a90e2",
    borderColor: "#3b7ac2",
  },
  filterButtonText: {
    fontSize: 13,
    color: "#7b8794",
  },
  filterButtonTextActive: {
    color: "#ffffff",
    fontWeight: "600",
  },
  listContainer: {
    flex: 1,
    marginTop: 4,
  },
  emptyText: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 16,
    color: "#9fb3c8",
  },
});
