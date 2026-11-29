import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import {
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { VoiceNote } from "../types/voiceNote";

export default function VoiceNoteScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [voiceNote, setVoiceNote] = useState<VoiceNote | null>(null);

  useEffect(() => {
    loadVoiceNote();
  }, []);

  const loadVoiceNote = async () => {
    try {
      const savedNotes =
        await AsyncStorage.getItem("voiceNotes");

      if (!savedNotes) {
        return;
      }

      const notes: VoiceNote[] = JSON.parse(savedNotes);

      const selectedNote = notes.find(
        (note) => note.id === id
      );

      if (selectedNote) {
        setVoiceNote(selectedNote);
      }
    } catch (error) {
      console.log(
        "Error loading voice note:",
        error
      );
    }
  };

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

  if (!voiceNote) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>
          Loading voice note...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons
          name="arrow-back"
          size={24}
          color="#FFFFFF"
        />
      </Pressable>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="mic"
            size={40}
            color="#60A5FA"
          />
        </View>

        <Text style={styles.title}>
          {voiceNote.name}
        </Text>

        <Text style={styles.date}>
          {new Date(
            voiceNote.createdAt
          ).toLocaleDateString()}
        </Text>

        <Text style={styles.duration}>
          {formatTime(voiceNote.duration)}
        </Text>

        <View style={styles.playerContainer}>
          <Pressable style={styles.playButton}>
            <Ionicons
              name="play"
              size={32}
              color="#FFFFFF"
            />
          </Pressable>

          <Text style={styles.playerText}>
            Play Voice Note
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1628",
    padding: 24,
  },

  backButton: {
    marginTop: 30,
  },

  content: {
    flex: 1,
    alignItems: "center",
    paddingTop: 80,
  },

  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#172A44",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 25,
  },

  date: {
    color: "#94A3B8",
    fontSize: 14,
    marginTop: 10,
  },

  duration: {
    color: "#60A5FA",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
  },

  playerContainer: {
    width: "100%",
    height: 180,
    backgroundColor: "#111F33",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
  },

  playButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#60A5FA",
    alignItems: "center",
    justifyContent: "center",
  },

  playerText: {
    color: "#94A3B8",
    fontSize: 14,
    marginTop: 12,
  },

  loadingText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 100,
  },
});