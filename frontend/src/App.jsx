
import { useEffect, useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [status, setStatus] = useState("Connecting...");

  useEffect(() => {
    api
      .get("/api/health")
      .then((response) => {
        setStatus(response.data.status);
      })
      .catch((error) => {
        console.error(error);
        setStatus("Connection failed");
      });
  }, []);

  return (
    <main>
      <h1>SnapQuiz</h1>
      <p>Turn your notes into intelligent quizzes.</p>

      <h3>Backend Status: {status}</h3>
    </main>
  );
}

export default App;
