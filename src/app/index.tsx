import { useCallback, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  FlatList,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { VoiceNote } from "../types/voiceNote";
import VoiceNoteCard from "../components/voiceNoteCard";

export default function HomeScreen() {
  const router = useRouter();
  const [voiceNotes, setVoiceNotes] = useState<VoiceNote[]>([]);

  const loadVoiceNotes = async () => {
    try {
      const savedNotes = await AsyncStorage.getItem("voiceNotes");

      if (savedNotes) {
        setVoiceNotes(JSON.parse(savedNotes));
      } else {
        setVoiceNotes([]);
      }
    } catch (error) {
      console.log("Error loading voice notes:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadVoiceNotes();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice Journal</Text>

      <Text style={styles.subtitle}>
        Record and save your thoughts
      </Text>

      {voiceNotes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="mic-outline"
            size={50}
            color="#475569"
          />

          <Text style={styles.emptyTitle}>
            No voice notes yet
          </Text>

          <Text style={styles.emptyText}>
            Tap the microphone to record your first voice note.
          </Text>
        </View>
      ) : (
        <FlatList
          data={voiceNotes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <VoiceNoteCard voiceNote={item} />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <Pressable
        style={styles.recordButton}
        onPress={() => router.push("/recorder")}
      >
        <Ionicons
          name="mic"
          size={30}
          color="#FFFFFF"
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1628",
    padding: 24,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 30,
  },

  subtitle: {
    fontSize: 16,
    color: "#94A3B8",
    marginTop: 10,
  },

  list: {
    paddingTop: 30,
    paddingBottom: 100,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 80,
  },

  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
    marginTop: 15,
  },

  emptyText: {
    color: "#94A3B8",
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    maxWidth: 280,
    lineHeight: 20,
  },

  recordButton: {
    position: "absolute",
    bottom: 30,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#60A5FA",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
});