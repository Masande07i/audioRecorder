import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  Modal,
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
    <Modal
      visible={true}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>
                Rename Voice Note
              </Text>

              <Text style={styles.subtitle}>
                Give your recording a new name
              </Text>
            </View>

            <Pressable
              style={styles.closeButton}
              onPress={onCancel}
            >
              <Ionicons
                name="close"
                size={22}
                color="#FFFFFF"
              />
            </Pressable>
          </View>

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
              <Text style={styles.cancelText}>
                Cancel
              </Text>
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

              <Text style={styles.saveText}>
                Save
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  container: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#111F33",
    borderRadius: 20,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },
  subtitle: {
    color: "#94A3B8",
    fontSize: 14,
    marginTop: 6,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#172A44",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    backgroundColor: "#172A44",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    color: "#FFFFFF",
    fontSize: 16,
    marginTop: 25,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 20,
    gap: 10,
  },
  cancelButton: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: "#263A55",
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: "#60A5FA",
    gap: 6,
  },
  cancelText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  saveText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
