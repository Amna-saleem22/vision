import { useState } from "react";
import axios from "axios";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    const userMsg = input;

    setMessages([...messages, { sender: "user", text: userMsg }]);

    const res = await axios.post("http://localhost:5000/api/chat", {
      message: userMsg
    });

    setMessages(prev => [
      ...prev,
      { sender: "bot", text: res.data.reply }
    ]);

    setInput("");
  };

  return (
    <div>
      <div>
        {messages.map((m, i) => (
          <p key={i}>
            <b>{m.sender}:</b> {m.text}
          </p>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}