# Calorie-IQ 🍎

**A Modern Nutrition & Calorie Tracking Mobile Application**

Calorie-IQ is a high-performance mobile application built with **React Native** and **Expo SDK 55**. It enables users to track daily caloric intake and macro-nutrient breakdowns (Protein, Carbs, and Fats) with a focus on speed, offline availability, and data privacy.

## 📱 Screenshots

<p align="center">
  <img src="./assets/screenshots/Home.png" width="30%" />
  <img src="./assets/screenshots/Add-meal.png" width="30%" />
  <img src="./assets/screenshots/All-meals.png" width="30%" />
  <img src="./assets/screenshots/Share-meals.png" width="30%" />
</p>

## 🎬 Demo Video

See the app in action! Click the link below to watch the walkthrough:

> **[Watch the Calorie-IQ Demo Video](https://drive.google.com/file/d/11BxhgVScOImwdhJJO_vfKUf014VEOsEI/view?usp=sharing)**

## ✨ Key Features

- **Detailed Meal Logging:** Track meal names, calorie counts, and full macro-nutrient profiles.
- **Real-time Progress:** Dynamic dashboard showing daily totals and macro breakdowns.
- **Smart History Management:** Review past entries with long-press delete functionality and full history clearing.
- **Local-First Architecture:** Persistent storage using `AsyncStorage` ensures data is available 100% offline.
- **Type-Safe Implementation:** Developed using TypeScript for robust error handling and developer productivity.

## 🛠️ Technical Stack

- **Framework:** React Native (v0.83.4)
- **Runtime:** Expo (SDK 55)
- **Navigation:** Expo Router (File-based routing)
- **State & Persistence:** @react-native-async-storage/async-storage
- **Language:** TypeScript
- **UI Components:** Native components with shared global styling.

## 🚀 Getting Started

### Prerequisites

- Node.js (Latest LTS)
- Expo Go app (on mobile) or Android/iOS Emulator

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Timani723/calorie-iq.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npx expo start
   ```

## 🏗️ Project Structure

The project follows a modular and clean architecture:

- `/src/app`: Application entry points and routing via Expo Router.
- `/src/components`: Reusable UI components.
- `/src/storage`: Data persistence layer (AsyncStorage abstraction).
- `/src/styles`: Centralized global theme and styling.

---

## 📬 Contact & Links

Developed by **[Timani]**

- **LinkedIn:** [timani-abubakar](https://www.linkedin.com/in/timani-abubakar/)
- **GitHub:** [Timani723](https://github.com/Timani723)
- **Project Repository:** [Calorie-IQ](https://github.com/Timani723/calorie-iq)

*Feel free to reach out for collaboration or inquiries regarding mobile development.*
