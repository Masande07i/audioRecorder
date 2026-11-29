import {
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type SearchVoiceNotesProps = {
  value: string;
  onChangeText: (text: string) => void;
};

export default function SearchVoiceNotes({
  value,
  onChangeText,
}: SearchVoiceNotesProps) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={20}
        color="#94A3B8"
      />

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="Search voice notes..."
        placeholderTextColor="#64748B"
      />

      {value.length > 0 && (
        <Ionicons
          name="close-circle"
          size={20}
          color="#64748B"
          onPress={() => onChangeText("")}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111F33",
    borderRadius: 14,
    paddingHorizontal: 14,
    marginTop: 20,
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    paddingVertical: 13,
    paddingHorizontal: 10,
  },
});
