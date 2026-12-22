export default function CoachError({ message, onRetry }) {
  return (
    <div role="alert" style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.45 }}>
      {message}
      {onRetry && (
        <button onClick={onRetry} style={{ background: "none", border: "none", padding: "0 0 0 8px", color: "var(--accent-text)", font: "inherit", textDecoration: "underline", cursor: "pointer" }}>
          Try again
        </button>
      )}
    </div>
  );
}
