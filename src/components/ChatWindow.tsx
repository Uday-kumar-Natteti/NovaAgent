interface ChatWindowProps { messages: { role: string; content: string }[]; }

export default function ChatWindow({ messages }: ChatWindowProps) {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "0.5rem", padding: "1rem", maxHeight: "400px", overflowY: "auto", backgroundColor: "var(--bg-color)", marginBottom: "1rem" }}>
      {messages.map((m, idx) => (
        <div key={idx} style={{ textAlign: m.role === "user" ? "right" : "left", margin: "0.5rem 0" }}>
          <span className="chat-bubble" style={{ backgroundColor: m.role === "user" ? "var(--accent-color)" : "#e5e7eb", color: m.role === "user" ? "var(--button-text)" : "var(--text-color)" }}>
            {m.content}
          </span>
        </div>
      ))}
    </div>
  );
}
