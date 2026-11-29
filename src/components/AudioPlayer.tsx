import { useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";

type AudioPlayerProps = {
  uri: string;
  duration: number;
};

export default function AudioPlayer({
  uri,
  duration,
}: AudioPlayerProps) {
  const player = useAudioPlayer(uri);
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    return () => {
      player.remove();
    };
  }, [player]);

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(
      milliseconds / 1000
    );

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes
      .toString()
      .padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const togglePlayback = () => {
    if (status.playing) {
      player.pause();
      return;
    }

    if (
      status.duration > 0 &&
      status.currentTime >= status.duration
    ) {
      player.seekTo(0);
    }

    player.play();
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.playButton}
        onPress={togglePlayback}
      >
        <Ionicons
          name={status.playing ? "pause" : "play"}
          size={32}
          color="#FFFFFF"
        />
      </Pressable>

      <View style={styles.info}>
        <Text style={styles.currentTime}>
          {formatTime(status.currentTime * 1000)}
        </Text>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progress,
              {
                width: `${
                  status.duration > 0
                    ? Math.min(
                        (status.currentTime /
                          status.duration) *
                          100,
                        100
                      )
                    : 0
                }%`,
              },
            ]}
          />
        </View>

        <Text style={styles.duration}>
          {formatTime(duration)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#111F33",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#60A5FA",
    alignItems: "center",
    justifyContent: "center",
  },

  info: {
    flex: 1,
    marginLeft: 16,
  },

  currentTime: {
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 8,
  },

  progressBackground: {
    height: 5,
    backgroundColor: "#263A55",
    borderRadius: 5,
    overflow: "hidden",
  },

  progress: {
    height: 5,
    backgroundColor: "#60A5FA",
    borderRadius: 5,
  },

  duration: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 8,
  },
});