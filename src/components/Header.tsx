interface HeaderProps { theme: string; setTheme: (theme: string) => void; }

export default function Header({ theme, setTheme }: HeaderProps) {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 2rem", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", backgroundColor: "var(--bg-color)" }}>
      <h1 style={{ color: "var(--accent-color)" }}>NovaAgent</h1>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </header>
  );
}
