import {
  useCallback,
  useMemo,
  useState,
} from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  KeyboardAvoidingView,
  FlatList,
  Alert,
} from "react-native";
import {
  useRouter,
  useFocusEffect,
} from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { VoiceNote } from "../types/voiceNote";
import VoiceNoteCard from "../components/voiceNoteCard";
import RenameVoiceNote from "../components/RenameVoiceNote";
import SearchVoiceNotes from "../components/SearchVoiceNotes";
import SortVoiceNotes from "../components/SortVoiceNotes";

export default function HomeScreen() {
  const router = useRouter();

  const [voiceNotes, setVoiceNotes] =
    useState<VoiceNote[]>([]);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [renameNote, setRenameNote] =
    useState<VoiceNote | null>(null);

  const [searchText, setSearchText] =
    useState("");

  const [sortOrder, setSortOrder] =
    useState<"newest" | "oldest">("newest");

  const loadVoiceNotes = async () => {
    try {
      const savedNotes =
        await AsyncStorage.getItem(
          "voiceNotes"
        );

      if (savedNotes) {
        setVoiceNotes(
          JSON.parse(savedNotes)
        );
      } else {
        setVoiceNotes([]);
      }
    } catch (error) {
      console.log(
        "Error loading voice notes:",
        error
      );
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadVoiceNotes();
    }, [])
  );

  const filteredVoiceNotes = useMemo(() => {
    const filteredNotes =
      voiceNotes.filter(
        (voiceNote) =>
          voiceNote.name
            .toLowerCase()
            .includes(
              searchText.toLowerCase()
            )
      );

    return [...filteredNotes].sort(
      (a, b) => {
        const dateA = new Date(
          a.createdAt
        ).getTime();

        const dateB = new Date(
          b.createdAt
        ).getTime();

        if (
          sortOrder === "newest"
        ) {
          return dateB - dateA;
        }

        return dateA - dateB;
      }
    );
  }, [
    voiceNotes,
    searchText,
    sortOrder,
  ]);

  const deleteVoiceNote = async (
    id: string
  ) => {
    Alert.alert(
      "Delete Voice Note",
      "Are you sure you want to delete this voice note?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const updatedNotes =
                voiceNotes.filter(
                  (note) =>
                    note.id !== id
                );

              await AsyncStorage.setItem(
                "voiceNotes",
                JSON.stringify(
                  updatedNotes
                )
              );

              setVoiceNotes(
                updatedNotes
              );

              setSelectedId(null);
            } catch (error) {
              console.log(
                "Error deleting voice note:",
                error
              );
            }
          },
        },
      ]
    );
  };

  const renameVoiceNote = async (
    newName: string
  ) => {
    if (!renameNote) {
      return;
    }

    try {
      const updatedNotes =
        voiceNotes.map((note) =>
          note.id ===
          renameNote.id
            ? {
                ...note,
                name: newName,
              }
            : note
        );

      await AsyncStorage.setItem(
        "voiceNotes",
        JSON.stringify(
          updatedNotes
        )
      );

      setVoiceNotes(
        updatedNotes
      );

      setRenameNote(null);
      setSelectedId(null);
    } catch (error) {
      console.log(
        "Error renaming voice note:",
        error
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
    >
        <View style={styles.header}>
    <View style={styles.headerText}>
      <Text style={styles.title}>
        Voice Journal
      </Text>

      <Text style={styles.subtitle}>
        Record and save your thoughts
      </Text>
    </View>
  </View>

  <View style={styles.sortButton}>
    <SortVoiceNotes
      value={sortOrder}
      onChange={setSortOrder}
    />

      </View>

      <SearchVoiceNotes
        value={searchText}
        onChangeText={setSearchText}
      />

      {voiceNotes.length === 0 ? (
        <View
          style={styles.emptyContainer}
        >
          <Ionicons
            name="mic-outline"
            size={50}
            color="#475569"
          />

          <Text
            style={styles.emptyTitle}
          >
            No voice notes yet
          </Text>

          <Text
            style={styles.emptyText}
          >
            Tap the microphone to record
            your first voice note.
          </Text>
        </View>
      ) : filteredVoiceNotes.length ===
        0 ? (
        <View
          style={styles.emptyContainer}
        >
          <Ionicons
            name="search-outline"
            size={50}
            color="#475569"
          />

          <Text
            style={styles.emptyTitle}
          >
            No voice notes found
          </Text>

          <Text
            style={styles.emptyText}
          >
            Try searching with a
            different name.
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredVoiceNotes}
          keyExtractor={(item) =>
            item.id
          }
          renderItem={({
            item,
          }) => (
            <VoiceNoteCard
              voiceNote={item}
              isSelected={
                selectedId ===
                item.id
              }
              onPress={() => {
                if (
                  selectedId ===
                  item.id
                ) {
                  setSelectedId(
                    null
                  );
                }
              }}
              onLongPress={() => {
                setSelectedId(
                  item.id
                );
              }}
              onRename={() => {
                setRenameNote(
                  item
                );
              }}
              onDelete={() => {
                deleteVoiceNote(
                  item.id
                );
              }}
            />
          )}
          contentContainerStyle={
            styles.list
          }
          showsVerticalScrollIndicator={
            false
          }
        />
      )}

      <RenameVoiceNote
        visible={
          renameNote !== null
        }
        currentName={
          renameNote?.name ??
          ""
        }
        onRename={
          renameVoiceNote
        }
        onCancel={() =>
          setRenameNote(null)
        }
      />

      <Pressable
        style={styles.recordButton}
        onPress={() =>
          router.push(
            "/recorder"
          )
        }
      >
        <Ionicons
          name="mic"
          size={30}
          color="#FFFFFF"
        />
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      "#0B1628",
    padding: 24,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent:
      "space-between",
    marginTop: 30,
  },

  headerText: {
    flex: 1,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  sortButton: {
  position: "absolute",
  top: 50,
  right: 10,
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
    justifyContent:
      "center",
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
    right: 154,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor:
      "#60A5FA",
    alignItems: "center",
    justifyContent:
      "center",
    elevation: 5,
  },
});