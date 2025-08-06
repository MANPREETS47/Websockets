import { useEffect, useState } from "react";
import "./App.css"; // Add this line

const App = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState<string>("");
  const [socket, setSocket] = useState<WebSocket | null>(null);

  function sendMessage() {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(
        JSON.stringify({
          type: "chat",
          payload: { message: input },
        })
      );
    }
    setInput("");
  }

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    setSocket(ws);
    ws.onmessage = (e) => {
      setMessages((m) => [...m, e.data]);
    };
    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: "join",
        payload: {
          roomId: "red"
        }
      }))
    }
  }, []);

  return (
    <div className="h-screen bg-black">
      <div className="h-[95vh]">
        <div className="chat-window custom-scrollbar h-[95vh] overflow-y-scroll bg-black text-white">
          {messages.map((msg, idx) => (
            <div key={idx}>{msg}</div>
          ))}
        </div>
      </div>
      <div className="w-full bg-white flex">
        <input
          type="text"
          className="flex-1 p-4"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={sendMessage} className="bg-purple-600 text-white">
          Send
        </button>
      </div>
    </div>
  );
};

export default App;
