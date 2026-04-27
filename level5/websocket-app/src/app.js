import { useEffect, useState } from "react";
import socket from "./socket";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const userId = "user1"; 

  useEffect(() => {
    
    socket.emit("register", userId);

    
    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });

    
    socket.on("receive_notification", (msg) => {
      alert("Notification: " + msg);
    });
  }, []);

  const sendMessage = () => {
    socket.emit("send_message", message);
  };

  const sendNotification = () => {
    socket.emit("send_notification", {
      userId: "user2",
      message: "Hello user2!",
    });
  };

  return (
    <div>
      <h2>Real-Time Chat</h2>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>
      <button onClick={sendNotification}>Notify User2</button>

      {chat.map((msg, i) => (
        <p key={i}>{msg}</p>
      ))}
    </div>
  );
}

export default App;