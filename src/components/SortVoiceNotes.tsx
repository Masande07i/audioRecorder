import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type SortOption = "newest" | "oldest";

type SortVoiceNotesProps = {
  value: SortOption;
  onChange: (value: SortOption) => void;
};

export default function SortVoiceNotes({
  value,
  onChange,
}: SortVoiceNotesProps) {
  const [open, setOpen] = useState(false);

  const handleSelect = (
    option: SortOption
  ) => {
    onChange(option);
    setOpen(false);
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.menuButton}
        onPress={() => setOpen(!open)}
      >
        <Ionicons
          name="menu"
          size={30}
          color="#FFFFFF"
        />
      </Pressable>

      {open && (
        <View style={styles.dropdown}>
          <Pressable
            style={styles.option}
            onPress={() =>
              handleSelect("newest")
            }
          >
            <Text
              style={[
                styles.optionText,
                value === "newest" &&
                  styles.activeText,
              ]}
            >
              Newest
            </Text>

            {value === "newest" && (
              <Ionicons
                name="checkmark"
                size={18}
                color="#60A5FA"
              />
            )}
          </Pressable>

          <Pressable
            style={styles.option}
            onPress={() =>
              handleSelect("oldest")
            }
          >
            <Text
              style={[
                styles.optionText,
                value === "oldest" &&
                  styles.activeText,
              ]}
            >
              Oldest
            </Text>

            {value === "oldest" && (
              <Ionicons
                name="checkmark"
                size={18}
                color="#60A5FA"
              />
            )}
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    zIndex: 10,
  },

  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#111F33",
    alignItems: "center",
    justifyContent: "center",
  },

  dropdown: {
    position: "absolute",
    top: 50,
    right: 0,
    width: 140,
    backgroundColor: "#111F33",
    borderRadius: 12,
    paddingVertical: 6,
    elevation: 6,
    zIndex: 20,
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  optionText: {
    color: "#94A3B8",
    fontSize: 14,
  },

  activeText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});