import { Component } from "react";
import { downloadBackup } from "../utils/storage";

const button = {
  padding: "14px", borderRadius: 12, border: "1px solid var(--border2)",
  background: "transparent", color: "var(--text)", fontSize: 17,
  fontFamily: "inherit", cursor: "pointer",
};

/** Last resort for render errors: keep the user's data reachable. */
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error("App crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" style={{ maxWidth: "var(--shell)", margin: "0 auto", padding: "64px 24px", display: "flex", flexDirection: "column", gap: 12, textAlign: "center" }}>
        <h1 style={{ fontFamily: "var(--display)", fontSize: 22 }}>Something went wrong</h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.5 }}>
          Export a backup of your data first, then reload.
        </p>
        <button onClick={downloadBackup} style={button}>Export backup</button>
        <button onClick={() => window.location.reload()} style={{ ...button, border: "none", background: "var(--accent)", color: "var(--on-accent)" }}>Reload</button>
      </div>
    );
  }
}
