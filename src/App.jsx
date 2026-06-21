import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import { useState, useEffect } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("theme") === "dark";
});

useEffect(() => {
  localStorage.setItem("theme", darkMode ? "dark" : "light");
  document.body.classList.remove("dark", "light");
document.body.classList.add(darkMode ? "dark" : "light");
}, [darkMode]);
  return (
    <BrowserRouter>
    <div style={{ textAlign: "right", padding: "10px" }}>
  <button
    className="btn btn-dark"
    onClick={() => setDarkMode(!darkMode)}
  >
    {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
  </button>
</div>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;