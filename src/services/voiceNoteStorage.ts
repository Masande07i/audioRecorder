import AsyncStorage from "@react-native-async-storage/async-storage";
import { VoiceNote } from "../types/voiceNote";

const VOICE_NOTES_KEY = "voiceNotes";

export const getVoiceNotes =
  async (): Promise<VoiceNote[]> => {
    try {
      const savedNotes =
        await AsyncStorage.getItem(
          VOICE_NOTES_KEY
        );

      return savedNotes
        ? JSON.parse(savedNotes)
        : [];
    } catch (error) {
      console.log(
        "Error loading voice notes:",
        error
      );

      return [];
    }
  };

export const saveVoiceNotes =
  async (
    voiceNotes: VoiceNote[]
  ) => {
    try {
      await AsyncStorage.setItem(
        VOICE_NOTES_KEY,
        JSON.stringify(voiceNotes)
      );
    } catch (error) {
      console.log(
        "Error saving voice notes:",
        error
      );
    }
  };

export const deleteVoiceNote =
  async (
    voiceNotes: VoiceNote[],
    id: string
  ) => {
    const updatedNotes =
      voiceNotes.filter(
        (note) => note.id !== id
      );

    await saveVoiceNotes(
      updatedNotes
    );

    return updatedNotes;
  };

export const renameVoiceNote =
  async (
    voiceNotes: VoiceNote[],
    id: string,
    newName: string
  ) => {
    const updatedNotes =
      voiceNotes.map((note) =>
        note.id === id
          ? {
              ...note,
              name: newName,
            }
          : note
      );

    await saveVoiceNotes(
      updatedNotes
    );

    return updatedNotes;
  };