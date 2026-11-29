import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { VoiceNote } from "../types/voiceNote";

type VoiceNoteCardProps = {
  voiceNote: VoiceNote;
};

export default function VoiceNoteCard({
  voiceNote,
}: VoiceNoteCardProps) {
  const router = useRouter();

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(
      milliseconds / 1000
    );

    const hours = Math.floor(
      totalSeconds / 3600
    );

    const minutes = Math.floor(
      (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    return `${hours
      .toString()
      .padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  const openVoiceNote = () => {
    router.push({
      pathname: "/voiceNote",
      params: {
        id: voiceNote.id,
      },
    });
  };

  return (
    <View style={styles.noteCard}>
      <View style={styles.noteIcon}>
        <Ionicons
          name="mic"
          size={22}
          color="#60A5FA"
        />
      </View>

      <View style={styles.noteInfo}>
        <Text style={styles.noteName}>
          {voiceNote.name}
        </Text>

        <Text style={styles.noteDetails}>
          {formatDate(voiceNote.createdAt)} •{" "}
          {formatTime(voiceNote.duration)}
        </Text>
      </View>

      <Pressable
        style={styles.playButton}
        onPress={openVoiceNote}
      >
        <Ionicons
          name="play"
          size={20}
          color="#FFFFFF"
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  noteCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111F33",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },

  noteIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#172A44",
    alignItems: "center",
    justifyContent: "center",
  },

  noteInfo: {
    flex: 1,
    marginLeft: 14,
  },

  noteName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  noteDetails: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 5,
  },

  playButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#60A5FA",
    alignItems: "center",
    justifyContent: "center",
  },
});