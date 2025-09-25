interface SidebarProps { history: string[]; }

export default function Sidebar({ history }: SidebarProps) {
  return (
    <aside style={{ width: "250px", padding: "1rem", borderLeft: "1px solid #ccc", height: "fit-content" }}>
      <h3>History</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {history.map((h, idx) => <li key={idx} style={{ padding: "0.25rem 0" }}>{h}</li>)}
      </ul>
    </aside>
  );
}
