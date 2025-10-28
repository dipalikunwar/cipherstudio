import React, { useState, useEffect } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";
import { githubLight, sandpackDark } from "@codesandbox/sandpack-themes";

import { FaSun, FaMoon, FaSave, FaFolderOpen } from "react-icons/fa";

const App = () => {
  const [theme, setTheme] = useState("light");
  const [files, setFiles] = useState({
    "/App.js": {
      code: `export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>
      <h2>Hello from CipherStudio 👋</h2>
      <p>Edit this file and see preview live.</p>
    </div>
  );
}`,
    },
    "/index.js": {
      code: `import { render } from "react-dom";
import App from "./App";
const root = document.getElementById("root");
render(<App />, root);`,
    },
    "/package.json": {
      code: `{
  "dependencies": {
    "react": "latest",
    "react-dom": "latest"
  }
}`,
    },
  });

  // Save & Load functionality
  useEffect(() => {
    const saved = localStorage.getItem("cipherFiles");
    if (saved) setFiles(JSON.parse(saved));
  }, []);

  const handleSave = () => {
    localStorage.setItem("cipherFiles", JSON.stringify(files));
    alert("✅ Project saved successfully!");
  };

  const handleLoad = () => {
    const saved = localStorage.getItem("cipherFiles");
    if (saved) setFiles(JSON.parse(saved));
  };

  const handleAddFile = () => {
    const name = prompt("Enter new file name (e.g. /NewFile.js)");
    if (name) {
      setFiles({ ...files, [name]: { code: "// New file" } });
    }
  };

  const handleDeleteFile = (file) => {
    const newFiles = { ...files };
    delete newFiles[file];
    setFiles(newFiles);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme === "light" ? "#f8fafc" : "#0f172a",
        color: theme === "light" ? "#000" : "#fff",
        transition: "0.3s",
      }}
    >
      {/* 🔷 Header */}
      <header
        style={{
          background: theme === "light" ? "#ffffff" : "#1e293b",
          padding: "1rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ fontWeight: "bold", display: "flex", alignItems: "center" }}>
          ⚡ <span style={{ color: "#2563eb", marginLeft: "8px" }}>CipherStudio</span>
        </h1>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={handleSave}
            style={{
              background: "#3b82f6",
              color: "#fff",
              padding: "6px 12px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <FaSave /> Save
          </button>
          <button
            onClick={handleLoad}
            style={{
              background: "#22c55e",
              color: "#fff",
              padding: "6px 12px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <FaFolderOpen /> Load
          </button>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            style={{
              background: "#facc15",
              color: "#000",
              padding: "6px 12px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            {theme === "light" ? <FaMoon /> : <FaSun />} {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>
      </header>

      {/* 🧩 Main Content */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          padding: "1.5rem",
        }}
      >
        {/* Left Files Section */}
        <div
          style={{
            width: "18%",
            background: theme === "light" ? "#fff" : "#1e293b",
            padding: "1rem",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Files</h3>
          <button
            onClick={handleAddFile}
            style={{
              background: "#10b981",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              padding: "4px 8px",
              marginBottom: "10px",
              cursor: "pointer",
            }}
          >
            +
          </button>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {Object.keys(files).map((file) => (
              <li
                key={file}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "6px",
                  background: theme === "light" ? "#f1f5f9" : "#334155",
                  padding: "4px 8px",
                  borderRadius: "6px",
                }}
              >
                {file}
                <button
                  onClick={() => handleDeleteFile(file)}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "#ef4444",
                    cursor: "pointer",
                  }}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Center Code + Preview */}
        <div
          style={{
            flex: 1,
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            overflow: "hidden",
          }}
        >
          <Sandpack
        
            theme={theme === "light" ? githubLight : sandpackDark}

            files={files}
            options={{
              showNavigator: false,
              showTabs: true,
              showLineNumbers: true,
              editorHeight: 500,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
