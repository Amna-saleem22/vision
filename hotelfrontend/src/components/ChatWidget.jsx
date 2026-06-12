// import { useState } from "react";
// import axiosInstance from "../api/axiosInstance";
// //import "./chatWidget.css";

// const ChatWidget = () => {
//   const [open, setOpen] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMsg = { role: "user", text: input };
//     setMessages((prev) => [...prev, userMsg]);

//     setInput("");
//     setLoading(true);

//     try {
//       const res = await axiosInstance.post("/chat", {
//         message: input,
//       });

//       const botMsg = { role: "bot", text: res.data.reply };

//       setMessages((prev) => [...prev, botMsg]);
//     } catch (err) {
//       setMessages((prev) => [
//         ...prev,
//         { role: "bot", text: "Error: Server not responding" },
//       ]);
//     }

//     setLoading(false);
//   };

//   return (
//     <>
//       {/* Floating Button */}
//       <div className="chat-button" onClick={() => setOpen(!open)}>
//         💬
//       </div>

//       {/* Chat Box */}
//       {open && (
//         <div className="chat-box">
//           <div className="chat-header">
//             <span>Hotel AI Assistant</span>
//             <button onClick={() => setOpen(false)}>✖</button>
//           </div>

//           <div className="chat-body">
//             {messages.map((msg, i) => (
//               <div key={i} className={`msg ${msg.role}`}>
//                 {msg.text}
//               </div>
//             ))}
//             {loading && <div className="msg bot">Typing...</div>}
//           </div>

//           <div className="chat-input">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Ask about rooms, price..."
//             />
//             <button onClick={sendMessage}>Send</button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default ChatWidget;


// import { useState } from "react";
// import axiosInstance from "../api/axiosInstance";
// // import "./chatWidget.css";

// const ChatWidget = () => {
//   const [open, setOpen] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     // Add user's message
//     const userMsg = { role: "user", text: input };
//     setMessages((prev) => [...prev, userMsg]);

//     setInput("");
//     setLoading(true);

//     try {
//       const res = await axiosInstance.post("/chat", {
//         message: input,
//       });

//       // Safe handling in case reply is object
//       let botText = "";
//       if (typeof res.data.reply === "string") {
//         botText = res.data.reply;
//       } else if (res.data.reply && res.data.reply.message) {
//         botText = res.data.reply.message;
//       } else {
//         botText = "Error: Invalid response from server";
//       }

//       const botMsg = { role: "bot", text: botText };
//       setMessages((prev) => [...prev, botMsg]);
//     } catch (err) {
//       setMessages((prev) => [
//         ...prev,
//         { role: "bot", text: "Error: Server not responding" },
//       ]);
//     }

//     setLoading(false);
//   };

//   return (
//     <>
//       {/* Floating Button */}
//       <div className="chat-button" onClick={() => setOpen(!open)}>
//         💬
//       </div>

//       {/* Chat Box */}
//       {open && (
//         <div className="chat-box">
//           <div className="chat-header">
//             <span>Hotel AI Assistant</span>
//             <button onClick={() => setOpen(false)}>✖</button>
//           </div>

//           <div className="chat-body">
//             {messages.map((msg, i) => (
//               <div key={i} className={`msg ${msg.role}`}>
//                 {typeof msg.text === "string"
//                   ? msg.text
//                   : JSON.stringify(msg.text)}
//               </div>
//             ))}
//             {loading && <div className="msg bot">Typing...</div>}
//           </div>

//           <div className="chat-input">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Ask about rooms, price..."
//             />
//             <button onClick={sendMessage}>Send</button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default ChatWidget;



import { useState } from "react";
import axiosInstance from "../api/axiosInstance";

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    const messageToSend = input;
    setInput("");
    setLoading(true);

    try {
      const res = await axiosInstance.post("/chat", {
        message: messageToSend,
      });

      let botText = "";

      if (typeof res.data.reply === "string") {
        botText = res.data.reply;
      } else if (res.data.reply?.message) {
        botText = res.data.reply.message;
      } else {
        botText = "Error: Invalid response";
      }

      setMessages((prev) => [...prev, { role: "bot", text: botText }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Server not responding ❌" },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <div
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "#111827",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "24px",
          cursor: "pointer",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
          zIndex: 9999,
        }}
      >
        💬
      </div>

      {/* Chat Window */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            width: "320px",
            height: "420px",
            background: "white",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 9999,
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "#111827",
              color: "white",
              padding: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontWeight: "bold",
            }}
          >
            <span>Hotel AI Assistant</span>
            <button
              onClick={() => setOpen(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "white",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              ✖
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: "10px",
              overflowY: "auto",
              background: "#f3f4f6",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent:
                    msg.role === "user" ? "flex-end" : "flex-start",
                  marginBottom: "8px",
                }}
              >
                <div
                  style={{
                    maxWidth: "75%",
                    padding: "8px 12px",
                    borderRadius: "12px",
                    background:
                      msg.role === "user" ? "#111827" : "#e5e7eb",
                    color: msg.role === "user" ? "white" : "black",
                    fontSize: "14px",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ fontSize: "13px", color: "#6b7280" }}>
                Typing...
              </div>
            )}
          </div>

          {/* Input */}
          <div
            style={{
              display: "flex",
              padding: "10px",
              borderTop: "1px solid #ddd",
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about rooms..."
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                outline: "none",
              }}
            />
            <button
              onClick={sendMessage}
              style={{
                marginLeft: "8px",
                padding: "8px 12px",
                background: "#111827",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;