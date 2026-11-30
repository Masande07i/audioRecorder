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
import AudioPlayer from "../components/AudioPlayer";

export default function VoiceNoteScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [voiceNote, setVoiceNote] =
    useState<VoiceNote | null>(null);

  useEffect(() => {
    loadVoiceNote();
  }, []);

  const loadVoiceNote = async () => {
    try {
      const savedNotes =
        await AsyncStorage.getItem(
          "voiceNotes"
        );

      if (!savedNotes) {
        return;
      }

      const notes: VoiceNote[] =
        JSON.parse(savedNotes);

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
            size={36}
            color="#60A5FA"
          />
        </View>

        <Text style={styles.title}>
          {voiceNote.name}
        </Text>

        <View style={styles.playerContainer}>
          <AudioPlayer
            uri={voiceNote.uri}
            duration={voiceNote.duration}
          />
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
    paddingTop: 70,
  },

  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#172A44",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 20,
  },

  playerContainer: {
    width: "100%",
    marginTop: 45,
  },

  loadingText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 100,
  },
});