interface TaskListProps { onTaskSelect: (task: string) => void; }

export default function TaskList({ onTaskSelect }: TaskListProps) {
  const tasks = ["Organize my day", "Summarize text", "Plan a learning path", "Generate a story"];
  return (
    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
      {tasks.map((t, idx) => (
        <button key={idx} onClick={() => onTaskSelect(t)}>{t}</button>
      ))}
    </div>
  );
}
