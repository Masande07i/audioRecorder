import { useState } from "react";
import { Alert } from "react-native";
import { VoiceNote } from "../types/voiceNote";
import {
  getVoiceNotes,
  deleteVoiceNote as removeVoiceNote,
  renameVoiceNote as updateVoiceNote,
} from "../services/voiceNoteStorage";

export default function useVoiceNotes() {
  const [voiceNotes, setVoiceNotes] =
    useState<VoiceNote[]>([]);

  const [renameNote, setRenameNote] =
    useState<VoiceNote | null>(null);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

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

  return {
    voiceNotes,
    setVoiceNotes,
    selectedId,
    setSelectedId,
    renameNote,
    setRenameNote,
    loadVoiceNotes,
    deleteVoiceNote,
    renameVoiceNote,
  };
}