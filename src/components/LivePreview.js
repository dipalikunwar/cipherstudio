import React from "react";
import { SandpackProvider, SandpackLayout, SandpackPreview } from "@codesandbox/sandpack-react";


export default function LivePreview({ files }) {
  return (
    <div className="live-preview">
      <SandpackProvider
        template="react"
        files={files}
        options={{ externalResources: [] }}
      >
        <SandpackLayout>
          <SandpackPreview showOpenInCodeSandbox={false} />
        </SandpackLayout>
      </SandpackProvider>
    </div>
  );
}

