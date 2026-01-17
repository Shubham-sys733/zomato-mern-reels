import React, { useEffect, useState } from "react";

export default function DarkModeToggle() {
    // 1. Initial state ko hamesha 'false' rakhein. Ab yahan koi browser API nahi hai.
    const [darkMode, setDarkMode] = useState(false);

    // 2. useEffect (Initial Load): Preferences ko check aur set karta hai.
    useEffect(() => {
        // Yeh check karna zaroori hai ki hum browser mein hain.
        if (typeof window !== 'undefined') {
            const storedMode = localStorage.getItem("darkMode") === "true";
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            
            // Initial state set karein
            setDarkMode(storedMode || prefersDark);
        }
    }, []); // <-- Empty array: sirf component ke load hone par chalta hai.

    // 3. useEffect (Toggle and Save): Dark mode class aur localStorage ko update karta hai.
    useEffect(() => {
        if (typeof document !== 'undefined') {
            if (darkMode) {
                document.documentElement.classList.add("dark-mode");
            } else {
                document.documentElement.classList.remove("dark-mode");
            }
            localStorage.setItem("darkMode", darkMode);
        }
    }, [darkMode]); // <-- darkMode change hone par chalta hai.

    return (
        <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
                position: "fixed",
                top: "1rem",
                right: "1rem",
                padding: "0.5rem 1rem",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                background: darkMode ? "#4f8cff" : "#ccc",
                color: "#fff",
                fontWeight: "bold",
            }}
        >
            {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
    );
}