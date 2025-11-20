import React, { useState } from "react";
import { LiveProvider, LiveEditor, LivePreview, LiveError } from "react-live";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-markup-templating";
import * as MaterialUI from "@mui/material";
import { Tabs, Tab, Box } from "@mui/material";

const defaultReactCode = `
<Button variant="contained" onClick={() => alert("React!")}>
  React Button
</Button>
`;

const defaultHtmlCode = `
<h2>Hello HTML!</h2>
<p>This is rendered using an iframe.</p>
`;

export default function Playground() {
  const [htmlCode, setHtmlCode] = useState(defaultHtmlCode);
  const [page, setPage] = useState(0);

  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      {/* Pagination Tabs */}
      <Tabs
        value={page}
        onChange={(_, val) => setPage(val)}
        centered
        sx={{ marginBottom: 2 }}
      >
        <Tab label="React Editor" />
        <Tab label="HTML Editor" />
      </Tabs>

      {/* === PAGE 1 — React === */}
      {page === 0 && (
        <LiveProvider code={defaultReactCode} scope={{ ...MaterialUI }}>
          <Box>
            <h3>React Preview</h3>
            <Box
              sx={{
                border: "1px solid #ccc",
                padding: 2,
                borderRadius: 2,
                marginBottom: 2,
              }}
            >
              <LivePreview />
            </Box>

            <h3>React Code</h3>
            <LiveEditor
              style={{
                background: "#111",
                color: "#fff",
                padding: 12,
                borderRadius: 6,
                minHeight: 150,
                fontFamily: "monospace",
              }}
            />
            <LiveError style={{ color: "red" }} />
          </Box>
        </LiveProvider>
      )}

      {/* === PAGE 2 — HTML === */}
      {page === 1 && (
        <Box>
          <h3>HTML Preview</h3>
          <iframe
            title="HTML Preview"
            style={{
              width: "100%",
              height: 200,
              border: "1px solid #ccc",
              borderRadius: 6,
              marginBottom: 16,
            }}
            srcDoc={htmlCode}
          />

          <h3>HTML Code</h3>
          <Editor
            value={htmlCode}
            onValueChange={setHtmlCode}
            highlight={(code) =>
              Prism.highlight(code, Prism.languages.markup, "markup")
            }
            padding={10}
            style={{
              background: "#111",
              color: "#fff",
              minHeight: 150,
              borderRadius: 6,
              fontFamily: "monospace",
              whiteSpace: "pre",
            }}
          />
        </Box>
      )}
    </div>
  );
}
