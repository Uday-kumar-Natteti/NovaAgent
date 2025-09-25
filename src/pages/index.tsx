import { useState } from "react";
import Head from "next/head";
import { DEFAULT_PROMPTS, DEFAULT_PERSONA } from "../constants";
import { sendMessage } from "../utils/api";
import Header from "../components/Header";
import ChatWindow from "../components/ChatWindow";
import TaskList from "../components/TaskList";
import InfoPanel from "../components/InfoPanel";
import Sidebar from "../components/Sidebar";

interface HomeProps { theme: string; setTheme: (theme: string) => void; }

export default function Home({ theme, setTheme }: HomeProps) {
  const [messages, setMessages] = useState([{ role: "system", content: DEFAULT_PERSONA }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const handleSend = async () => {
    if (!input) return;
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY || "";
    const response = await sendMessage(input, process.env.AI_MODEL || "GPT-4-Turbo", apiKey);

    setMessages([...newMessages, { role: "assistant", content: response }]);
    setHistory([response, ...history]);
    setLoading(false);
  };

  const handlePromptClick = async (prompt: string) => {
    setInput(prompt);
    await handleSend();
  };

  return (
    <>
      <Head>
        <title>NovaAgent – Your AI Assistant</title>
      </Head>
      <Header theme={theme} setTheme={setTheme} />
      <main style={{ display: "flex", maxWidth: "900px", margin: "2rem auto" }}>
        <div style={{ flex: 1, marginRight: "1rem" }}>
          <InfoPanel />
          <TaskList onTaskSelect={handlePromptClick} />
          <ChatWindow messages={messages} />
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your message..." style={{ flex: 1 }} />
            <button onClick={handleSend}>Send</button>
          </div>
          {loading && <p>NovaAgent is thinking...</p>}
        </div>
        <Sidebar history={history} />
      </main>
    </>
  );
}
