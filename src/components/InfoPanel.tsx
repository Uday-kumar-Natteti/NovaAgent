export default function InfoPanel() {
  return (
    <div style={{ marginBottom: "1rem", padding: "1rem", borderRadius: "0.5rem", backgroundColor: "#f9fafb", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" }}>
      <h2 style={{ margin: 0, color: "var(--accent-color)" }}>NovaAgent Info</h2>
      <p>Minimal AI agent powered by GPT-4-Turbo.</p>
      <p>Use the tasks above or type your own message.</p>
    </div>
  );
}
