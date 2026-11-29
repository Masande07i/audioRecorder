import {
  Modal,
  StyleSheet,
  View,
} from "react-native";

type RenameVoiceNoteModalProps = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function RenameVoiceNoteModal({
  visible,
  onClose,
  children,
}: RenameVoiceNoteModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {children}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  container: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#111F33",
    borderRadius: 20,
    padding: 20,
  },
});
