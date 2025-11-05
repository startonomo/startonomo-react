import { useEffect, useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/api/test")
      .then(res => setMessage(res.data.message))
      .catch(() => setMessage("Erro ao conectar ao backend"));
  }, []);

  return (
    <div className="container">
      <h1>Frontend React + Vite + Docker 🚀</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
