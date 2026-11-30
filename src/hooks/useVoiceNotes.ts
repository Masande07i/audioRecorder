import {
  useMemo,
  useState,
} from "react";
import { Alert } from "react-native";
import { VoiceNote } from "../types/voiceNote";
import {
  getVoiceNotes,
  deleteVoiceNote as removeVoiceNote,
  renameVoiceNote as updateVoiceNote,
} from "../services/voiceNoteStorage";

type SortOption =
  | "newest"
  | "oldest";

export default function useVoiceNotes() {
  const [voiceNotes, setVoiceNotes] =
    useState<VoiceNote[]>([]);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [renameNote, setRenameNote] =
    useState<VoiceNote | null>(null);

  const [searchText, setSearchText] =
    useState("");

  const [sortOrder, setSortOrder] =
    useState<SortOption>("newest");

  const loadVoiceNotes = async () => {
    const notes = await getVoiceNotes();
    setVoiceNotes(notes);
  };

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
                await removeVoiceNote(
                  voiceNotes,
                  id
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
        await updateVoiceNote(
          voiceNotes,
          renameNote.id,
          newName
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

  const filteredVoiceNotes =
    useMemo(() => {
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
          const dateA =
            new Date(
              a.createdAt
            ).getTime();

          const dateB =
            new Date(
              b.createdAt
            ).getTime();

          if (
            sortOrder ===
            "newest"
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

  return {
    voiceNotes,
    selectedId,
    setSelectedId,
    renameNote,
    setRenameNote,

    searchText,
    setSearchText,

    sortOrder,
    setSortOrder,

    filteredVoiceNotes,

    loadVoiceNotes,
    deleteVoiceNote,
    renameVoiceNote,
  };
}