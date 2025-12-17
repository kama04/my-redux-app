import { useEffect, useState } from "react";
import UserList from "./components/UserList";
import UserProfile from "./components/UserProfile";
import UserForm from "./components/UserForm";

function App() {
  const [theme, setTheme] = useState(() => {
    // Apply immediately from localStorage or system preference
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("theme");
        if (stored) {
          document.documentElement.setAttribute("data-theme", stored);
          return stored;
        }
      } catch (e) {}
      if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        document.documentElement.setAttribute("data-theme", "dark");
        return "dark";
      }
    }
    document.documentElement.setAttribute("data-theme", "light");
    return "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.body.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }, [theme]);

  return (
    <div className="app">
      <div className="topbar">
        <h1 className="app-title">User Directory</h1>
        <div className="topbar-actions">
          <UserForm />
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            <span className="icon" aria-hidden>
              {theme === "light" ? "🌞" : "🌙"}
            </span>
            <span className="label">{theme === "light" ? "Light" : "Dark"}</span>
          </button>
        </div>
      </div>

      <div className="layout">
        <UserList />
        <UserProfile />
      </div>
    </div>
  );
}

export default App;


