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
  return (
    <View style={styles.container}>
      <Ionicons
        name="swap-vertical-outline"
        size={20}
        color="#94A3B8"
      />

      <Text style={styles.label}>
        Sort:
      </Text>

      <Pressable
        style={[
          styles.option,
          value === "newest" && styles.activeOption,
        ]}
        onPress={() => onChange("newest")}
      >
        <Text
          style={[
            styles.optionText,
            value === "newest" &&
              styles.activeOptionText,
          ]}
        >
          Newest
        </Text>
      </Pressable>

      <Pressable
        style={[
          styles.option,
          value === "oldest" && styles.activeOption,
        ]}
        onPress={() => onChange("oldest")}
      >
        <Text
          style={[
            styles.optionText,
            value === "oldest" &&
              styles.activeOptionText,
          ]}
        >
          Oldest
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  label: {
    color: "#94A3B8",
    fontSize: 14,
    marginLeft: 6,
    marginRight: 8,
  },
  option: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "#111F33",
    marginRight: 6,
  },
  activeOption: {
    backgroundColor: "#60A5FA",
  },
  optionText: {
    color: "#94A3B8",
    fontSize: 13,
  },
  activeOptionText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});