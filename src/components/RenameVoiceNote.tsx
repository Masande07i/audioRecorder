import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type RenameVoiceNoteProps = {
  currentName: string;
  onRename: (name: string) => void;
  onCancel: () => void;
};

export default function RenameVoiceNote({
  currentName,
  onRename,
  onCancel,
}: RenameVoiceNoteProps) {
  const [name, setName] = useState(currentName);

  const handleRename = () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return;
    }

    onRename(trimmedName);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rename Voice Note</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter voice note name"
        placeholderTextColor="#64748B"
        autoFocus
      />

      <View style={styles.buttons}>
        <Pressable
          style={styles.cancelButton}
          onPress={onCancel}
        >
          <Ionicons
            name="close"
            size={20}
            color="#FFFFFF"
          />
          <Text style={styles.buttonText}>Cancel</Text>
        </Pressable>

        <Pressable
          style={styles.saveButton}
          onPress={handleRename}
        >
          <Ionicons
            name="checkmark"
            size={20}
            color="#FFFFFF"
          />
          <Text style={styles.buttonText}>Save</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#111F33",
    borderRadius: 20,
    padding: 20,
    marginTop: 30,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },

  input: {
    backgroundColor: "#172A44",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: "#FFFFFF",
    fontSize: 16,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 15,
    gap: 10,
  },

  cancelButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#263A55",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
  },

  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#60A5FA",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});