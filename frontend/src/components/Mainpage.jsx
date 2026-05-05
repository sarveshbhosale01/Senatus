import React, { useState } from "react";
import "./MainPage.css";

const models = ["GPT", "Claude", "Gemini", "Deepseek"];

export default function MainPage() {
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("idle"); 
  const [result, setResult] = useState("");

  const handleSubmit = () => {
    if (!query) return;

    setStage("orbiting");

    // Simulate model thinking
    setTimeout(() => {
      setStage("processing");
    }, 3000);

    // Simulate judge output
    setTimeout(() => {
      setStage("done");
      setResult(
        "Final Answer: Based on analysis, GPT provided the most accurate response."
      );
    }, 6000);
  };

  return (
    <div className="main-container">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>SenatusAI</h2>
        <button className="new-chat">+ New Chat</button>
        <div className="history">
          <p>Previous Chat 1</p>
          <p>Previous Chat 2</p>
        </div>
      </div>

      {/* MAIN AREA */}
      <div className="main">

        <h1>Final Verdict by SenatusAI</h1>
        <p>Unveiling the best performing AI search model</p>

        {/* ORBIT AREA */}
        <div className={`orbit-area ${stage}`}>

          {/* JUDGE */}
          <div className="judge">⚖️</div>

          {/* MODELS */}
          {models.map((model, i) => (
            <div
              key={i}
              className={`model model-${i}`}
            >
              {model}
            </div>
          ))}

          {/* GOLDEN RAYS */}
          {stage === "processing" &&
            models.map((_, i) => (
              <div key={i} className={`ray ray-${i}`} />
            ))}
        </div>

        {/* RESULT */}
        {stage === "done" && (
          <div className="result">{result}</div>
        )}

        {/* INPUT */}
        <div className="input-box">
          <input
            type="text"
            placeholder="Ask anything..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={handleSubmit}>Send</button>
        </div>

      </div>
    </div>
  );
}