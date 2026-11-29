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

  const selectedLabel =
    value === "newest" ? "Newest" : "Oldest";

  const handleSelect = (option: SortOption) => {
    onChange(option);
    setOpen(false);
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.sortButton}
        onPress={() => setOpen(!open)}
      >
        <Ionicons
          name="swap-vertical-outline"
          size={18}
          color="#94A3B8"
        />

        <Text style={styles.sortText}>
          Sort by
        </Text>

        <Text style={styles.selectedText}>
          {selectedLabel}
        </Text>

        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={16}
          color="#94A3B8"
        />
      </Pressable>

      {open && (
        <View style={styles.dropdown}>
          <Pressable
            style={styles.dropdownOption}
            onPress={() => handleSelect("newest")}
          >
            <Text
              style={[
                styles.optionText,
                value === "newest" && styles.activeText,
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
            style={styles.dropdownOption}
            onPress={() => handleSelect("oldest")}
          >
            <Text
              style={[
                styles.optionText,
                value === "oldest" && styles.activeText,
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
    marginTop: 12,
    position: "relative",
  },

  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: "#111F33",
  },

  sortText: {
    color: "#94A3B8",
    fontSize: 13,
    marginLeft: 6,
  },

  selectedText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 4,
  },

  dropdown: {
    position: "absolute",
    top: 42,
    right: 0,
    width: 130,
    backgroundColor: "#111F33",
    borderRadius: 10,
    paddingVertical: 5,
    zIndex: 10,
    elevation: 5,
  },

  dropdownOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  optionText: {
    color: "#94A3B8",
    fontSize: 13,
  },

  activeText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});