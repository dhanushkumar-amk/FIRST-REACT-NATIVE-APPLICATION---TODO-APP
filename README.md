# React Native Todo App

A simple todo application built with React Native and Expo.

## Features

- Add new todos
- Mark todos as completed
- Edit existing todos
- Delete todos
- Persistent storage using AsyncStorage

## Prerequisites

- Node.js
- npm or yarn
- Expo CLI

## Installation

1. Clone this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
# or
yarn install
```

## Running the App

```bash
npm start
# or
yarn start
```

This will start the Expo development server. You can run the app on:

- iOS Simulator
- Android Emulator
- Your physical device using the Expo Go app

## Project Structure

```
├── App.js              # Main application component
├── app.json            # Expo configuration
├── babel.config.js     # Babel configuration
├── package.json        # Project dependencies
├── assets/             # App assets (images, fonts)
└── components/         # React components
    ├── AddTodo.js      # Component for adding new todos
    ├── TodoItem.js     # Component for displaying a single todo
    └── TodoList.js     # Component for displaying the list of todos
```

## Dependencies

- React Native
- Expo
- AsyncStorage