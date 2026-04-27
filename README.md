# 🥗 Meal-App

**Meal-App** is a high-performance, intuitive meal tracking application built with React Native and Expo. Designed for speed and simplicity, it allows users to monitor daily nutritional macros, manage meal history locally, and stay consistent with dietary goals.

---

## ✨ Features

- **Macro Tracking:** Visual breakdown of Proteins, Carbs, and Fats using the `MacroGrid`.
- **Meal Management:** Add new entries and manage history with `RecentMeals`.
- **Smart Reminders:** Integrated `ReminderToggle` to ensure you never miss a tracking window.
- **Data Portability:** Share your daily progress or export meal data via the `ShareButton`.
- **Offline First:** Uses optimized local storage to ensure your data stays on your device and loads instantly.

---

## 📥 Download

You can download and test the latest version of the app directly on your Android device:

- **[Download Meal-App APK](https://expo.dev/artifacts/eas/psccESZcp5GKxYSueHNGoy.apk)** > **Note:** Since this is a preview build, you may need to enable "Install from Unknown Sources" in your Android settings.

---

## 🚀 Tech Stack

- **Framework:** [Expo](https://expo.dev/) (React Native)
- **Routing:** [Expo Router](https://docs.expo.dev/router/introduction/) (File-based)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Backend:** Local Persistence (AsyncStorage architecture)
- **Build Tool:** [EAS (Expo Application Services)](https://expo.dev/eas)

---

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [Expo Go](https://expo.dev/go) app on your mobile device (for development)

### Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/yourusername/meal-app.git
    cd meal-app
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Start the development server:**

    ```bash
    npx expo start
    ```

4.  **Run on Device:**
    Scan the QR code in your terminal using the **Expo Go** app.

---

## 🏗️ Project Structure

```text
meal-app/
├── app/                # Main screens and navigation logic
├── components/         # UI Components (Header, MacroGrid, Buttons)
├── storage/            # Data logic and TypeScript interfaces
├── styles/             # Global themes and CSS-in-JS definitions
└── assets/             # Media assets and icons
```

---

## 📦 Deployment

To generate a new preview build for Android, run:

```bash
eas build --platform android --profile preview
```

_If you encounter a `getaddrinfo ENOTFOUND` error during upload, please check your DNS settings or verify your connection to Google Cloud services._

---

## 📄 License

This project is licensed under the MIT License.

---

### 🛠 Contributing

Feel free to fork this repository and submit pull requests. For major changes, please open an issue first to discuss what you would like to change.
