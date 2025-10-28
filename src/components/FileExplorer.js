import React from "react";
import { SandpackProvider, SandpackLayout, SandpackPreview } from "@codesandbox/sandpack-react";



export default function FileExplorer({ files, setFiles, setActiveFile }) {
  const fileList = Object.keys(files);

  function addFile() {
    const name = prompt("Enter new file name (example: /MyComponent.js):");
    if (!name) return;
    if (files[name]) {
      alert("File already exists");
      return;
    }
    setFiles(prev => ({
      ...prev,
      [name]: {
        code: `export default function ${name.replace(/[^a-zA-Z]/g, "")}(){\n  return <div>${name} created</div>\n}`,
      }
    }));
    setActiveFile(name);
  }

  function deleteFile(fname) {
    if (!window.confirm(`Delete ${fname} ?`)) return;
    setFiles(prev => {
      const copy = { ...prev };
      delete copy[fname];
      return copy;
    });
    const remaining = Object.keys(files).filter(f => f !== fname);
    setActiveFile(remaining[0] || "");
  }

  return (
    <div className="file-explorer">
      <div className="fe-header">
        <strong>Files</strong>
        <button onClick={addFile} className="fe-add">＋</button>
      </div>
      <ul className="fe-list">
        {fileList.map(f => (
          <li key={f} className="fe-item">
            <button className="fe-name" onClick={() => setActiveFile(f)}>{f}</button>
            <button className="fe-del" onClick={() => deleteFile(f)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
