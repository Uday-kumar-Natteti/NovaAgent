import axios from "axios";

const API_URL = "https://api.openai.com/v1/chat/completions";

export async function sendMessage(message: string, model: string, apiKey: string) {
  try {
    const response = await axios.post(
      API_URL,
      { model, messages: [{ role: "user", content: message }] },
      { headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" } }
    );
    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("API Error:", error);
    return "Error: Unable to fetch response from AI.";
  }
}
