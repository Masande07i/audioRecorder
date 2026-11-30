import {
  useEffect,
  useState,
} from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import RenameVoiceNoteModal from "./RenameVoiceNoteModal";

type RenameVoiceNoteProps = {
  visible: boolean;
  currentName: string;
  onRename: (name: string) => void;
  onCancel: () => void;
};

export default function RenameVoiceNote({
  visible,
  currentName,
  onRename,
  onCancel,
}: RenameVoiceNoteProps) {
  const [name, setName] =
    useState(currentName);

  useEffect(() => {
    if (visible) {
      setName(currentName);
    }
  }, [visible, currentName]);

  const handleRename = () => {
    const trimmedName =
      name.trim();

    if (!trimmedName) {
      return;
    }

    onRename(trimmedName);
  };

  return (
    <RenameVoiceNoteModal
      visible={visible}
      onClose={onCancel}
    >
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
    </RenameVoiceNoteModal>
  );
}

const styles = StyleSheet.create({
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