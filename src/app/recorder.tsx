import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  AudioModule,
  RecordingPresets,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import { VoiceNote } from "../types/voiceNote";

export default function RecorderScreen() {
  const router = useRouter();

  const [isRecording, setIsRecording] =
    useState(false);

  const [isPaused, setIsPaused] =
    useState(false);

  const [waveformBars, setWaveformBars] =
    useState([
      20, 35, 50, 30, 65, 45, 70, 40, 60, 30, 50, 75, 35,
    ]);

  const recorder =
    useAudioRecorder(
      RecordingPresets.HIGH_QUALITY
    );

  const recorderState =
    useAudioRecorderState(recorder);

  useEffect(() => {
    if (
      !isRecording ||
      isPaused
    ) {
      return;
    }

    const interval = setInterval(() => {
      setWaveformBars(
        Array.from(
          { length: 13 },
          () =>
            Math.floor(
              Math.random() * 60
            ) + 20
        )
      );
    }, 150);

    return () => {
      clearInterval(interval);
    };
  }, [
    isRecording,
    isPaused,
  ]);

  const formatTime = (
    milliseconds: number
  ) => {
    const totalSeconds = Math.floor(
      milliseconds / 1000
    );

    const hours = Math.floor(
      totalSeconds / 3600
    );

    const minutes = Math.floor(
      (totalSeconds % 3600) / 60
    );

    const seconds =
      totalSeconds % 60;

    return `${hours
      .toString()
      .padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const generateAudioName = (
    voiceNotes: VoiceNote[]
  ) => {
    let highestNumber = 0;

    voiceNotes.forEach(
      (voiceNote) => {
        const match =
          voiceNote.name.match(
            /^Audio (\d+)$/
          );

        if (match) {
          const number =
            Number(match[1]);

          if (
            number >
            highestNumber
          ) {
            highestNumber =
              number;
          }
        }
      }
    );

    const nextNumber =
      highestNumber + 1;

    return `Audio ${nextNumber
      .toString()
      .padStart(9, "0")}`;
  };

  const startRecording =
    async () => {
      const permission =
        await AudioModule.requestRecordingPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Microphone Permission",
          "Please allow microphone access to record voice notes."
        );
        return;
      }

      await recorder.prepareToRecordAsync();

      recorder.record();

      setIsRecording(true);
      setIsPaused(false);
    };

  const togglePause =
    () => {
      if (!isRecording) {
        return;
      }

      if (isPaused) {
        recorder.record();
        setIsPaused(false);
      } else {
        recorder.pause();
        setIsPaused(true);
      }
    };

  const stopRecording =
    async () => {
      await recorder.stop();

      setIsRecording(false);
      setIsPaused(false);

      const duration =
        recorderState.durationMillis;

      const uri =
        recorder.uri;

      if (!uri) {
        Alert.alert(
          "Error",
          "The recording could not be saved."
        );
        return;
      }

      try {
        const existingNotes =
          await AsyncStorage.getItem(
            "voiceNotes"
          );

        const voiceNotes: VoiceNote[] =
          existingNotes
            ? JSON.parse(
                existingNotes
              )
            : [];

        const voiceNote: VoiceNote =
          {
            id: Date.now().toString(),

            name:
              generateAudioName(
                voiceNotes
              ),

            uri: uri,

            duration:
              duration,

            createdAt:
              new Date().toISOString(),
          };

        voiceNotes.push(
          voiceNote
        );

        await AsyncStorage.setItem(
          "voiceNotes",
          JSON.stringify(
            voiceNotes
          )
        );

        Alert.alert(
          "Recording Saved",
          `Duration: ${formatTime(
            duration
          )}`
        );

        router.back();
      } catch (error) {
        console.log(
          "Error saving voice note:",
          error
        );

        Alert.alert(
          "Error",
          "The recording could not be saved."
        );
      }
    };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.backButton}
        onPress={() =>
          router.back()
        }
      >
        <Ionicons
          name="arrow-back"
          size={24}
          color="#FFFFFF"
        />
      </Pressable>

      <View style={styles.waveform}>
        {waveformBars.map(
          (
            height,
            index
          ) => (
            <View
              key={index}
              style={[
                styles.waveBar,
                {
                  height,
                },
              ]}
            />
          )
        )}
      </View>

      <Text
        style={styles.timer}
      >
        {formatTime(
          recorderState.durationMillis
        )}
      </Text>

      <Text
        style={styles.status}
      >
        {!isRecording
          ? "Ready to record"
          : isPaused
          ? "Recording paused"
          : "Recording..."}
      </Text>

      <View
        style={
          styles.bottomControls
        }
      >
        <View
          style={styles.buttons}
        >
          {isRecording && (
            <Pressable
              style={
                styles.pauseButton
              }
              onPress={
                togglePause
              }
            >
              <Ionicons
                name={
                  isPaused
                    ? "play"
                    : "pause"
                }
                size={30}
                color="#FFFFFF"
              />
            </Pressable>
          )}

          <Pressable
            style={[
              styles.recordButton,
              isRecording &&
                styles.stopButton,
            ]}
            onPress={
              isRecording
                ? stopRecording
                : startRecording
            }
          >
            <Ionicons
              name={
                isRecording
                  ? "stop"
                  : "mic"
              }
              size={36}
              color="#FFFFFF"
            />
          </Pressable>
        </View>

        <Text
          style={
            styles.instruction
          }
        >
          {!isRecording
            ? "Tap to start recording"
            : isPaused
            ? "Tap play to continue"
            : "Tap pause to pause recording"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      "#0B1628",
    alignItems: "center",
    padding: 24,
  },

  backButton: {
    position: "absolute",
    top: 50,
    left: 24,
  },

  timer: {
    color: "#60A5FA",
    fontSize: 48,
    fontWeight: "bold",
    marginTop: 10,
  },

  waveform: {
    height: 80,
    flexDirection: "row",
    alignItems: "center",
    justifyContent:
      "center",
    gap: 5,
    marginTop: 100,
  },

  waveBar: {
    width: 3,
    backgroundColor:
      "#60A5FA",
    borderRadius: 4,
  },

  status: {
    color: "#94A3B8",
    fontSize: 16,
    marginTop: 25,
  },

  bottomControls: {
    position: "absolute",
    bottom: 35,
    alignItems: "center",
  },

  buttons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 25,
  },

  pauseButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor:
      "#172A44",
    alignItems: "center",
    justifyContent:
      "center",
  },

  recordButton: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor:
      "#60A5FA",
    alignItems: "center",
    justifyContent:
      "center",
  },

  stopButton: {
    backgroundColor:
      "#EF4444",
  },

  instruction: {
    color: "#94A3B8",
    fontSize: 14,
    marginTop: 20,
  },
});