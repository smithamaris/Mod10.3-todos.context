import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";



function ThemeToggleButton() {
  const themeContext = useContext(ThemeContext);
  if (!themeContext) return null;
  return (
    <button onClick={themeContext.toggleTheme}
    style={{
        background: "#ffd400",
        color: "#222",
        fontWeight: "bold",
        fontSize: "1.1em",
        padding: "0.8em 2em",
        borderRadius: 8,
        marginBottom: 16,
        cursor: "pointer",
        border: "none",
    }}>
        <span role="img" aria-label="sun">
        {themeContext.theme === "light" ? "🌑" : "☀️"}
      </span>{" "}
      Switch to {themeContext.theme === "light" ? "dark" : "light"}
    </button>
  );
}
export default ThemeToggleButton;