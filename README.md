# React Native Audio Recorder

## project picture

<img src="https://socialify.git.ci/Masande07i/audioRecorder/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="audioRecorder" width="640" height="320" />

## Overview

The Audio Recorder is a React Native mobile application that allows users to create and manage voice notes. It works as a digital voice journal where users can record their thoughts, listen to saved recordings, rename recordings, search for voice notes, and delete recordings.

The application stores voice notes locally on the device, allowing users to access their recordings even after closing and reopening the app.

## Features

- **Record Voice Notes:** Record audio using the device's microphone.
- **View Voice Notes:** Display saved recordings with their names, dates, and durations.
- **Audio Playback:** Play and pause recorded voice notes.
- **Playback Progress:** View the current playback time and recording duration.
- **Rename Recordings:** Change the names of saved voice notes.
- **Delete Recordings:** Remove recordings that are no longer needed.
- **Search Voice Notes:** Search for recordings using their names.
- **Sort Recordings:** Arrange voice notes from newest to oldest or oldest to newest.
- **Microphone Permissions:** Request microphone permission before recording.
- **Local Storage:** Save voice note information on the device using AsyncStorage.
- **Offline Access:** Access saved recordings without an internet connection.

## Technologies Used

- React Native
- Expo
- TypeScript
- Expo Router
- Expo Audio
- AsyncStorage
- Expo File System
- Ionicons

## Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Expo Go on your mobile device
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd audioRecorder
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Application

```bash
npx expo start
```

Scan the QR code using Expo Go to run the application on your mobile device.

## Project Structure

```text
audioRecorder/
│
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── recorder.tsx
│   └── voiceNote.tsx
│
├── components/
│   ├── AudioPlayer.tsx
│   ├── RenameVoiceNote.tsx
│   ├── RenameVoiceNoteModal.tsx
│   ├── SearchVoiceNotes.tsx
│   ├── SortVoiceNotes.tsx
│   └── VoiceNoteCard.tsx
│
├── types/
│   └── voiceNote.ts
│
├── assets/
├── package.json
└── README.md
```

## How to Use the Application

1. Open the application to view your voice journal.
2. Tap the microphone button to open the recording screen.
3. Allow microphone permission when requested.
4. Tap the microphone button to start recording.
5. Tap the stop button to finish recording and save it.
6. Select the play icon on a voice note to open its playback screen.
7. Use the playback controls to play or pause the recording.
8. Long-press a voice note to access the rename and delete options.
9. Use the search field to find a recording by name.
10. Use the sorting options to arrange your recordings.

## Data Storage

The application uses AsyncStorage to store voice note information locally on the device.

Each voice note contains:

- ID
- Name
- Audio file URI
- Recording duration
- Date and time created

Audio recordings are stored as local files, while their information is stored using AsyncStorage.

## Future Improvements

- Backup and restore voice recordings.
- Add categories for voice notes.
- Allow users to share recordings.
- Add additional audio playback controls.

## Author

**Masande**

## License

This project was developed for educational purposes.



npx expo install expo-audio expo-file-system

npm install @react-native-async-storage/async-storage
npx expo install @expo/vector-icons
