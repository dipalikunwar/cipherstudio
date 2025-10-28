import React from "react";
import { Sandpack } from "@codesandbox/sandpack-react";
import { dracula } from "@codesandbox/sandpack-themes";
import "./CodeEditor.css";

export default function CodeEditor({ files, activeFile }) {
  // Sandpack expects files in the format { "/App.js": { code: "..." } } - we already follow that
  return (
    <div className="code-editor">
      <Sandpack
        template="react"
        files={files}
        autorun
        options={{
          showLineNumbers: true,
          showTabs: true,
          editorHeight: 600,
          recompileMode: "delayed",
        }}
        theme={dracula}
      />
    </div>
  );
}
