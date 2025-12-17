# User Directory App

A modern React application for managing users with light/dark theme support and beautiful UI.

## Overview

**User Directory** is a full-featured user management application built with React, Vite, and Redux. It allows you to:
- View a list of users
- Select and view user profiles
- Create new users with name and age
- Toggle between light and dark themes
- Enjoy smooth animations and modern design

## Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **State Management:** Redux Toolkit
- **Styling:** Modern CSS with CSS Variables
- **UI Features:** Dark/Light theme, Form handling, Responsive design

## Quick Start

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint Code

```bash
npm run lint
```

## Features

✨ **User Management**
- View all users in a beautiful list
- Click to select and view user details
- Create new users with Add User form
- Automatic ID generation

🌓 **Theme Switching**
- Toggle between Light and Dark themes
- Theme preference saved to localStorage
- System preference detection on first visit
- Smooth transitions between themes

🎨 **Modern Design**
- Responsive layout (desktop & mobile)
- Interactive hover effects on user list
- Gradient backgrounds and shadows
- Clean, accessible UI
- CSS variables for easy customization

📱 **Responsive**
- Works perfectly on desktop and mobile
- Grid layout adapts to screen size

## Project Structure

```
src/
├── components/
│   ├── UserList.jsx          # User list component
│   ├── UserProfile.jsx       # User profile display
│   └── UserForm.jsx          # Create new user form
├── redux/
│   ├── store.js              # Redux store configuration
│   └── userSlice.js          # User state & actions
├── App.jsx                   # Main App component
├── App.css                   # App styles
├── index.css                 # Global styles & theme variables
└── main.jsx                  # React entry point
```

## Redux Actions

- **`selectUser(user)`** - Select a user to view profile
- **`addUser(userData)`** - Create a new user
- **`deleteUser(id)`** - Delete a user

## CSS Variables (Theme)

Light theme:
```css
--bg: #f5f7fa
--text: #1a2332
--card: #ffffff
--primary: #3b82f6
```

Dark theme:
```css
--bg: #0f1419
--text: #e5e7eb
--card: #1a2332
--primary: #60a5fa
```

## How to Use

1. **View Users:** See all users in the left sidebar
2. **Select User:** Click on any user to view their profile
3. **Add User:** Click the "➕ Add User" button in the top-right
4. **Switch Theme:** Click the theme button (🌞/🌙) to toggle light/dark mode

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT

**How to use (short)**
- Run `npm run dev` and open the site at `http://localhost:5173` (port may vary).
- The main page shows a user list (`UserList`). Click a user to view their details in `UserProfile`.

**Where to change context logic**
- To modify how data is stored or fetched, open `src/context/AppContext.jsx`. That file contains state, handler functions, and the provider that wraps the app.

**Suggestions for improvements**
- Connect a real API to load users (use `fetch` or `axios` inside `AppContext`).
- Add loading and error states, and unit tests for the context logic.
- Add routing (`react-router`) if you want dedicated routes for user profiles.

**Linting & formatting**
- Run `npm run lint` to check the project with `eslint`.



