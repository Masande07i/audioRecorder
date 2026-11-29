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

  const rewind = () => {
    const newTime = Math.max(
      status.currentTime - 10,
      0
    );

    player.seekTo(newTime);
  };

  const forward = () => {
    const newTime = Math.min(
      status.currentTime + 10,
      status.duration
    );

    player.seekTo(newTime);
  };

  const progress =
    status.duration > 0
      ? Math.min(
          (status.currentTime /
            status.duration) *
            100,
          100
        )
      : 0;

  return (
    <View style={styles.container}>
      <View style={styles.progressInfo}>
        <Text style={styles.currentTime}>
          {formatTime(status.currentTime * 1000)}
        </Text>

        <Text style={styles.duration}>
          {formatTime(duration)}
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progress,
            {
              width: `${progress}%`,
            },
          ]}
        />
      </View>

      <View style={styles.controls}>
        <Pressable
          style={styles.skipButton}
          onPress={rewind}
        >
          <Ionicons
            name="play-back"
            size={24}
            color="#FFFFFF"
          />

          <Text style={styles.skipText}>
            10
          </Text>
        </Pressable>

        <Pressable
          style={styles.playButton}
          onPress={togglePlayback}
        >
          <Ionicons
            name={
              status.playing
                ? "pause"
                : "play"
            }
            size={32}
            color="#FFFFFF"
          />
        </Pressable>

        <Pressable
          style={styles.skipButton}
          onPress={forward}
        >
          <Ionicons
            name="play-forward"
            size={24}
            color="#FFFFFF"
          />

          <Text style={styles.skipText}>
            10
          </Text>
        </Pressable>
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
  },

  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  currentTime: {
    color: "#FFFFFF",
    fontSize: 14,
  },

  duration: {
    color: "#94A3B8",
    fontSize: 14,
  },

  progressBackground: {
    height: 6,
    backgroundColor: "#263A55",
    borderRadius: 6,
    overflow: "hidden",
  },

  progress: {
    height: 6,
    backgroundColor: "#60A5FA",
    borderRadius: 6,
  },

  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 22,
    gap: 28,
  },

  skipButton: {
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  skipText: {
    position: "absolute",
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },

  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#60A5FA",
    alignItems: "center",
    justifyContent: "center",
  },
});