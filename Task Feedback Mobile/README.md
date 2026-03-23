# Task Feedback Mobile

A simple React Native app I built to display and manage a list of tasks fetched from a remote API. The app lets you search through tasks, filter them by status, and toggle each task between completed and pending — all from your phone.

---

## What it does

- Fetches 200 tasks from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/todos) on load
- Shows a loading spinner while data is being fetched, and an error message if something goes wrong
- Search bar to quickly find tasks by name
- Filter tabs to view All, Completed, or Pending tasks
- Tap any task to toggle its completed/pending status
- Clean empty state when no tasks match your search or filter

---

## Tech stack

- **React Native** (0.83) with **Expo** (~55)
- **TypeScript**
- **NativeWind** (Tailwind CSS for React Native) — for all the styling
- **Work Sans** font via `@expo-google-fonts/work-sans`
- **react-native-safe-area-context** for safe area handling
- **react-native-reanimated** for smooth animations

---

## Getting started

Make sure you have Node.js and Expo CLI installed before running this.

**Install dependencies:**

```bash
npm install
```

**Start the dev server:**

```bash
npm start
```

Then scan the QR code in your terminal using the Expo Go app on your phone, or press `i` for iOS simulator / `a` for Android emulator.

---

## Project structure

```
Task Feedback Mobile/
├── App.tsx                  # Entry point — loads fonts and renders the main screen
├── app/
│   └── TaskListScreen.tsx   # The main task list UI and logic
├── tailwind.config.js       # Custom Tailwind theme (colors, fonts)
├── global.css               # NativeWind global styles
├── app.json                 # Expo config
└── package.json
```

---

## Notes

- Task status changes (toggling completed/pending) are local only — they don't get saved back to the API since JSONPlaceholder is a mock API.
- The app is portrait-only and supports both iOS and Android.
