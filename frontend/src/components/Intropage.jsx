import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --or1: #ff5a2e;
    --or2: #ff7a45;
    --or3: #ffb07a;
    --or4: #ffe0cc;
    --cream: #fdf6ef;
    --cream2: #fff9f5;
    --stone: #f0e6db;
    --ink: #1c110a;
    --ink2: #4a3728;
    --ink3: #8a7060;
    --glass: rgba(255,255,255,0.55);
    --glass2: rgba(255,255,255,0.75);
    --glow: rgba(255,90,46,0.18);
    --glow2: rgba(255,90,46,0.08);
    --shadow: 0 8px 32px rgba(80,30,10,0.12);
    --shadow2: 0 24px 64px rgba(80,30,10,0.18);
    --r: 16px;
    --r2: 24px;
  }

  html, body, #root { height: 100%; width: 100%; overflow: hidden; }

  body {
    font-family: 'Outfit', sans-serif;
    background: var(--cream);
    color: var(--ink);
  }

  /* ── MARBLE BACKGROUND ── */
  .sai-bg {
    position: fixed; inset: 0; z-index: 0;
    background:
      radial-gradient(ellipse 80% 60% at 70% 20%, rgba(255,130,70,0.13) 0%, transparent 60%),
      radial-gradient(ellipse 60% 80% at 10% 80%, rgba(255,90,46,0.08) 0%, transparent 55%),
      radial-gradient(ellipse 100% 100% at 50% 50%, #fdf0e6 0%, #f5e2d0 100%);
    overflow: hidden;
  }
  .sai-bg::before {
    content:'';
    position:absolute; inset:0;
    background-image:
      repeating-linear-gradient(105deg, transparent 0px, transparent 48px, rgba(255,120,60,0.035) 48px, rgba(255,120,60,0.035) 50px),
      repeating-linear-gradient(15deg, transparent 0px, transparent 72px, rgba(200,100,40,0.025) 72px, rgba(200,100,40,0.025) 74px);
  }
  .sai-bg-blob {
    position:absolute; border-radius:50%; filter:blur(80px); pointer-events:none;
  }

  /* ── APP SHELL ── */
  .sai-app {
    position: relative; z-index: 1;
    display: flex; height: 100vh; width: 100vw;
    overflow: hidden;
  }

  /* ── SIDEBAR ── */
  .sai-sidebar {
    width: 260px; min-width: 260px;
    background: var(--glass2);
    backdrop-filter: blur(28px) saturate(180%);
    -webkit-backdrop-filter: blur(28px) saturate(180%);
    border-right: 1px solid rgba(255,130,60,0.18);
    display: flex; flex-direction: column;
    padding: 28px 20px; gap: 8px;
    box-shadow: 4px 0 24px rgba(80,20,0,0.07);
    overflow-y: auto;
  }
  .sai-logo {
    display: flex; align-items: center; gap: 10px;
    padding-bottom: 20px;
    border-bottom: 1px solid rgba(255,120,60,0.15);
    margin-bottom: 8px;
  }
  .sai-logo-badge {
    width: 36px; height: 36px; border-radius: 10px;
    background: linear-gradient(135deg, var(--or1), var(--or2));
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; box-shadow: 0 4px 14px var(--glow);
  }
  .sai-logo-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px; font-weight: 600; letter-spacing: 0.03em;
    color: var(--ink);
  }
  .sai-logo-name span { color: var(--or1); }

  .sai-new-chat {
    width: 100%; padding: 11px 16px;
    background: linear-gradient(135deg, var(--or1) 0%, var(--or2) 100%);
    color: #fff; border: none; border-radius: var(--r);
    font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 500;
    cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 7px;
    box-shadow: 0 4px 18px var(--glow);
    transition: all 0.2s; margin-bottom: 8px;
  }
  .sai-new-chat:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(255,90,46,0.35); }
  .sai-new-chat:active { transform: translateY(0); }

  .sai-section-label {
    font-size: 10px; font-weight: 600; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--ink3);
    padding: 8px 4px 4px;
  }
  .sai-history-item {
    padding: 9px 12px; border-radius: 10px;
    font-size: 13px; color: var(--ink2); cursor: pointer;
    transition: all 0.15s; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    display: flex; align-items: center; gap: 8px;
  }
  .sai-history-item:hover { background: rgba(255,90,46,0.08); color: var(--or1); }
  .sai-history-item.active { background: rgba(255,90,46,0.12); color: var(--or1); font-weight: 500; }
  .sai-history-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--or3); flex-shrink: 0; }

  /* ── MAIN AREA ── */
  .sai-main {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; overflow: hidden; position: relative;
    padding: 0 24px 20px;
  }

  /* ── HEADER ── */
  .sai-header {
    width: 100%; max-width: 820px;
    padding: 24px 0 12px;
    text-align: center; flex-shrink: 0;
  }
  .sai-header-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 32px; font-weight: 600; letter-spacing: -0.01em;
    background: linear-gradient(135deg, var(--or1) 0%, #c83800 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1.1;
  }
  .sai-header-sub {
    font-size: 13px; color: var(--ink3); margin-top: 4px; font-weight: 300; letter-spacing: 0.02em;
  }

  /* ── SCROLL AREA ── */
  .sai-scroll {
    flex: 1; width: 100%; max-width: 820px;
    overflow-y: auto; display: flex; flex-direction: column;
    gap: 20px; padding: 8px 0 12px;
    scrollbar-width: thin; scrollbar-color: rgba(255,90,46,0.2) transparent;
  }
  .sai-scroll::-webkit-scrollbar { width: 4px; }
  .sai-scroll::-webkit-scrollbar-thumb { background: rgba(255,90,46,0.2); border-radius: 4px; }

  /* ── EMPTY STATE ── */
  .sai-empty {
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; flex: 1; gap: 16px; opacity: 0.7;
    padding: 40px 0;
  }
  .sai-empty-icon {
    font-size: 56px; filter: grayscale(0.3);
  }
  .sai-empty-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; color: var(--ink2); text-align: center; font-style: italic;
  }
  .sai-empty-sub { font-size: 13px; color: var(--ink3); text-align: center; max-width: 320px; line-height: 1.6; }

  /* ── ORBIT VISUALIZATION ── */
  .sai-orbit-wrap {
    display: flex; flex-direction: column; align-items: center; gap: 0;
  }
  .sai-orbit-container {
    position: relative; width: 380px; height: 380px; flex-shrink: 0;
  }
  .sai-orbit-ring {
    position: absolute; border-radius: 50%; border: 1px dashed;
    top: 50%; left: 50%; transform: translate(-50%, -50%);
  }
  .sai-orbit-ring-1 { width: 280px; height: 280px; border-color: rgba(255,90,46,0.12); }
  .sai-orbit-ring-2 { width: 340px; height: 340px; border-color: rgba(255,90,46,0.06); }

  /* Judge circle */
  .sai-judge {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 110px; height: 110px; border-radius: 50%;
    background: linear-gradient(145deg, #fff8f4, #fff);
    border: 2px solid rgba(255,90,46,0.25);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 4px;
    box-shadow: 0 0 0 8px rgba(255,90,46,0.06), var(--shadow);
    z-index: 10; transition: all 0.4s;
  }
  .sai-judge.judging {
    box-shadow: 0 0 0 8px rgba(255,90,46,0.15), 0 0 40px rgba(255,90,46,0.3), var(--shadow2);
    border-color: var(--or1);
  }
  .sai-judge.done {
    box-shadow: 0 0 0 12px rgba(255,90,46,0.12), 0 0 60px rgba(255,90,46,0.25), var(--shadow2);
    border-color: var(--or1);
  }
  .sai-judge-icon { font-size: 32px; line-height: 1; }
  .sai-judge-label {
    font-size: 10px; font-weight: 600; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--or1);
  }

  /* Model nodes */
  .sai-model-node {
    position: absolute;
    width: 72px; height: 72px; border-radius: 50%;
    background: var(--glass2);
    backdrop-filter: blur(16px);
    border: 1.5px solid rgba(255,90,46,0.2);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 3px;
    box-shadow: var(--shadow);
    transition: all 0.4s;
    z-index: 5;
  }
  .sai-model-node.responding {
    border-color: var(--or1);
    box-shadow: 0 0 0 4px rgba(255,90,46,0.12), var(--shadow);
    background: rgba(255,255,255,0.85);
  }
  .sai-model-node.winner {
    border-color: var(--or1); border-width: 2.5px;
    box-shadow: 0 0 0 6px rgba(255,90,46,0.2), 0 0 30px rgba(255,90,46,0.25), var(--shadow2);
    background: rgba(255,255,255,0.95);
    transform: scale(1.12) translate(calc(var(--tx) * 0.12), calc(var(--ty) * 0.12)) !important;
  }
  .sai-model-icon { font-size: 22px; line-height: 1; }
  .sai-model-name {
    font-size: 9px; font-weight: 600; letter-spacing: 0.06em;
    text-transform: uppercase; color: var(--ink2);
  }
  .sai-model-node.winner .sai-model-name { color: var(--or1); }

  /* SVG rays */
  .sai-rays-svg {
    position: absolute; inset: 0; pointer-events: none; z-index: 3;
  }

  /* Orbit animation */
  @keyframes orbit0 { from{transform:rotate(0deg) translateX(130px) rotate(0deg)} to{transform:rotate(360deg) translateX(130px) rotate(-360deg)} }
  @keyframes orbit1 { from{transform:rotate(90deg) translateX(130px) rotate(-90deg)} to{transform:rotate(450deg) translateX(130px) rotate(-450deg)} }
  @keyframes orbit2 { from{transform:rotate(180deg) translateX(130px) rotate(-180deg)} to{transform:rotate(540deg) translateX(130px) rotate(-540deg)} }
  @keyframes orbit3 { from{transform:rotate(270deg) translateX(130px) rotate(-270deg)} to{transform:rotate(630deg) translateX(130px) rotate(-630deg)} }
  .orbiting .sai-model-node:nth-child(1){animation:orbit0 5s linear infinite}
  .orbiting .sai-model-node:nth-child(2){animation:orbit1 5s linear infinite}
  .orbiting .sai-model-node:nth-child(3){animation:orbit2 5s linear infinite}
  .orbiting .sai-model-node:nth-child(4){animation:orbit3 5s linear infinite}

  @keyframes pulseGlow { 0%,100%{opacity:0.5;r:3} 50%{opacity:1;r:5} }
  @keyframes dash { to { stroke-dashoffset: 0; } }
  @keyframes fadeInUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
  @keyframes spinPulse { 0%,100%{transform:translate(-50%,-50%) scale(1)} 50%{transform:translate(-50%,-50%) scale(1.04)} }
  .judging .sai-judge { animation: spinPulse 1.2s ease-in-out infinite; }

  /* ── STAGE LABEL ── */
  .sai-stage-badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 5px 14px; border-radius: 20px;
    background: rgba(255,90,46,0.1); border: 1px solid rgba(255,90,46,0.2);
    font-size: 11px; font-weight: 500; color: var(--or1);
    margin-top: 8px; letter-spacing: 0.04em;
  }
  .sai-stage-dot {
    width: 6px; height: 6px; border-radius: 50%; background: var(--or1);
  }
  .sai-stage-dot.pulse { animation: pulseDot 1s ease-in-out infinite; }
  @keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.7)} }

  /* ── MODEL RESPONSE CARDS ── */
  .sai-responses-grid {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 12px; width: 100%;
    animation: fadeInUp 0.4s ease;
  }
  .sai-response-card {
    background: var(--glass2); backdrop-filter: blur(20px);
    border: 1px solid rgba(255,120,60,0.15);
    border-radius: var(--r2); padding: 16px;
    transition: all 0.3s;
    position: relative; overflow: hidden;
  }
  .sai-response-card::before {
    content:''; position:absolute; inset:0; opacity:0;
    background: linear-gradient(135deg, rgba(255,90,46,0.05), transparent);
    transition: opacity 0.3s;
  }
  .sai-response-card.winner {
    border-color: var(--or1); border-width: 1.5px;
    box-shadow: 0 0 0 3px rgba(255,90,46,0.1), var(--shadow);
  }
  .sai-response-card.winner::before { opacity: 1; }
  .sai-response-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 10px;
  }
  .sai-response-model {
    display: flex; align-items: center; gap: 7px;
  }
  .sai-response-model-icon { font-size: 18px; }
  .sai-response-model-name {
    font-size: 12px; font-weight: 600; letter-spacing: 0.04em;
    text-transform: uppercase; color: var(--ink2);
  }
  .sai-winner-badge {
    background: linear-gradient(135deg, var(--or1), var(--or2));
    color: #fff; font-size: 10px; font-weight: 600;
    padding: 3px 10px; border-radius: 20px; letter-spacing: 0.05em;
  }
  .sai-response-text {
    font-size: 13px; line-height: 1.65; color: var(--ink2);
    max-height: 120px; overflow-y: auto;
    scrollbar-width: thin; scrollbar-color: rgba(255,90,46,0.2) transparent;
  }
  .sai-response-text::-webkit-scrollbar { width: 3px; }
  .sai-response-text::-webkit-scrollbar-thumb { background: rgba(255,90,46,0.2); border-radius:3px; }

  /* typing indicator */
  .sai-typing {
    display: flex; gap: 4px; align-items: center; padding: 4px 0;
  }
  .sai-typing span {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--or3); display: inline-block;
    animation: typingBounce 1.2s ease-in-out infinite;
  }
  .sai-typing span:nth-child(2){ animation-delay: 0.2s; }
  .sai-typing span:nth-child(3){ animation-delay: 0.4s; }
  @keyframes typingBounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-5px)} }

  /* ── FINAL VERDICT CARD ── */
  .sai-verdict {
    width: 100%; border-radius: var(--r2);
    background: linear-gradient(135deg, rgba(255,240,230,0.9) 0%, rgba(255,255,255,0.85) 100%);
    backdrop-filter: blur(24px);
    border: 1.5px solid rgba(255,90,46,0.3);
    padding: 24px 28px;
    box-shadow: 0 0 0 4px rgba(255,90,46,0.06), var(--shadow2);
    animation: fadeInUp 0.5s ease;
    position: relative; overflow: hidden;
  }
  .sai-verdict::before {
    content:''; position:absolute; top:-40px; right:-40px;
    width:180px; height:180px; border-radius:50%;
    background: radial-gradient(circle, rgba(255,90,46,0.12) 0%, transparent 70%);
    pointer-events:none;
  }
  .sai-verdict-header {
    display: flex; align-items: center; gap: 10px; margin-bottom: 14px;
  }
  .sai-verdict-icon { font-size: 28px; }
  .sai-verdict-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-weight: 600; color: var(--or1);
    letter-spacing: -0.01em;
  }
  .sai-verdict-sub { font-size: 12px; color: var(--ink3); font-weight: 300; }
  .sai-verdict-winner-row {
    display: flex; align-items: center; gap: 8px; margin-bottom: 12px;
  }
  .sai-verdict-winner-tag {
    background: linear-gradient(135deg, var(--or1), var(--or2));
    color: #fff; padding: 4px 14px; border-radius: 20px;
    font-size: 12px; font-weight: 600; letter-spacing: 0.05em;
  }
  .sai-verdict-score {
    font-size: 12px; color: var(--ink3);
    background: rgba(255,90,46,0.08); padding: 4px 10px;
    border-radius: 10px; border: 1px solid rgba(255,90,46,0.15);
  }
  .sai-verdict-body {
    font-size: 14px; line-height: 1.75; color: var(--ink2);
  }
  .sai-verdict-reason {
    margin-top: 12px; padding-top: 12px;
    border-top: 1px solid rgba(255,90,46,0.12);
    font-size: 12px; color: var(--ink3); font-style: italic;
  }

  /* ── INPUT BAR ── */
  .sai-input-wrap {
    width: 100%; max-width: 820px; flex-shrink: 0;
    padding-top: 12px;
    border-top: 1px solid rgba(255,120,60,0.1);
  }
  .sai-input-bar {
    display: flex; align-items: flex-end; gap: 10px;
    background: var(--glass2);
    backdrop-filter: blur(24px);
    border: 1.5px solid rgba(255,90,46,0.2);
    border-radius: 20px; padding: 12px 14px;
    box-shadow: var(--shadow), 0 0 0 4px rgba(255,90,46,0.04);
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .sai-input-bar:focus-within {
    border-color: rgba(255,90,46,0.45);
    box-shadow: var(--shadow), 0 0 0 4px rgba(255,90,46,0.08);
  }
  .sai-input {
    flex: 1; background: transparent; border: none; outline: none;
    font-family: 'Outfit', sans-serif; font-size: 14px;
    color: var(--ink); resize: none; max-height: 120px;
    line-height: 1.5; min-height: 22px;
  }
  .sai-input::placeholder { color: var(--ink3); }
  .sai-send {
    width: 40px; height: 40px; border-radius: 12px; flex-shrink: 0;
    background: linear-gradient(135deg, var(--or1), var(--or2));
    border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 14px var(--glow);
    transition: all 0.2s;
  }
  .sai-send:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 8px 20px rgba(255,90,46,0.4); }
  .sai-send:active:not(:disabled) { transform: translateY(0); }
  .sai-send:disabled { opacity: 0.5; cursor: not-allowed; }
  .sai-send svg { width: 18px; height: 18px; fill: white; }

  .sai-input-footer {
    text-align: center; font-size: 11px; color: var(--ink3);
    margin-top: 6px; letter-spacing: 0.02em;
  }

  /* ── USER MESSAGE ── */
  .sai-user-msg {
    align-self: flex-end; max-width: 65%;
    background: linear-gradient(135deg, var(--or1), var(--or2));
    color: white; border-radius: 18px 18px 4px 18px;
    padding: 11px 16px; font-size: 14px; line-height: 1.55;
    box-shadow: 0 4px 14px var(--glow);
    animation: fadeInUp 0.3s ease;
    word-break: break-word;
  }

  /* scrollbar for sidebar */
  .sai-sidebar::-webkit-scrollbar { width: 3px; }
  .sai-sidebar::-webkit-scrollbar-thumb { background: rgba(255,90,46,0.15); border-radius: 3px; }
`;

/* ─────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────── */
const MODELS = [
  { id: "gpt",      name: "GPT-4o",    icon: "🤖", color: "#10a37f" },
  { id: "claude",   name: "Claude",    icon: "🔮", color: "#ff5a2e" },
  { id: "gemini",   name: "Gemini",    icon: "✨", color: "#4285f4" },
  { id: "deepseek", name: "DeepSeek",  icon: "🔬", color: "#7c3aed" },
];

const POSITIONS = [
  { x: 190 - 36, y: 190 - 130 - 36 },  // top
  { x: 190 + 130 - 36, y: 190 - 36 },  // right
  { x: 190 - 36, y: 190 + 130 - 36 },  // bottom
  { x: 190 - 130 - 36, y: 190 - 36 },  // left
];

const STAGE_LABELS = {
  idle: null,
  orbit: "AI models activating…",
  transfer: "Transmitting responses to Judge…",
  judging: "Judge is deliberating…",
  done: "Verdict delivered",
};

const HISTORY = [
  "What is quantum computing?",
  "Best practices in React",
  "Future of renewable energy",
  "Explain black holes simply",
];

/* ─────────────────────────────────────────────
   ORBIT VISUALIZATION
───────────────────────────────────────────── */
function OrbitSystem({ stage, responses, winnerIdx }) {
  const cx = 190, cy = 190, radius = 130;

  const angles = [270, 0, 90, 180]; // top, right, bottom, left in degrees
  const positions = angles.map(a => ({
    x: cx + radius * Math.cos((a * Math.PI) / 180) - 36,
    y: cy + radius * Math.sin((a * Math.PI) / 180) - 36,
  }));

  const isOrbiting = stage === "orbit";
  const showRays = stage === "transfer" || stage === "judging" || stage === "done";

  return (
    <div className="sai-orbit-container">
      {/* orbit rings */}
      <div className="sai-orbit-ring sai-orbit-ring-1" />
      <div className="sai-orbit-ring sai-orbit-ring-2" />

      {/* SVG rays */}
      <svg className="sai-rays-svg" viewBox="0 0 380 380">
        {showRays && MODELS.map((m, i) => {
          const px = positions[i].x + 36;
          const py = positions[i].y + 36;
          const length = Math.hypot(px - cx, py - cy);
          return (
            <line
              key={i}
              x1={px} y1={py} x2={cx} y2={cy}
              stroke={winnerIdx === i ? "#ff5a2e" : "rgba(255,150,80,0.35)"}
              strokeWidth={winnerIdx === i ? 2 : 1}
              strokeDasharray={length}
              strokeDashoffset={length}
              style={{
                animation: `dash 0.8s ease forwards`,
                animationDelay: `${i * 0.18}s`,
              }}
            />
          );
        })}
        {/* glowing center pulse when judging */}
        {(stage === "judging" || stage === "done") && (
          <circle cx={cx} cy={cy} r="60" fill="none"
            stroke="rgba(255,90,46,0.15)" strokeWidth="20"
            style={{ animation: "pulseGlow 1.5s ease-in-out infinite" }}
          />
        )}
      </svg>

      {/* Judge */}
      <div className={`sai-judge ${stage}`}>
        <div className="sai-judge-icon">⚖️</div>
        <div className="sai-judge-label">
          {stage === "judging" ? "Judging…" : stage === "done" ? "Decided" : "Judge"}
        </div>
      </div>

      {/* Model nodes */}
      <div className={isOrbiting ? "orbiting" : ""} style={{ position: "absolute", inset: 0 }}>
        {MODELS.map((m, i) => {
          const pos = isOrbiting ? { top: "50%", left: "50%", marginTop: -36, marginLeft: -36 } :
            { top: positions[i].y, left: positions[i].x };
          const classes = [
            "sai-model-node",
            responses[i] ? "responding" : "",
            stage === "done" && winnerIdx === i ? "winner" : "",
          ].filter(Boolean).join(" ");
          return (
            <div key={m.id} className={classes} style={{ ...pos, position: "absolute", transition: isOrbiting ? "none" : "all 0.5s" }}>
              <div className="sai-model-icon">{m.icon}</div>
              <div className="sai-model-name">{m.name.split("-")[0]}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function MainPage() {
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("idle");
  const [responses, setResponses] = useState({}); // { modelId: text }
  const [verdict, setVerdict] = useState(null);   // { winnerIdx, winnerName, reason, answer }
  const [userMessages, setUserMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [responses, verdict, userMessages, stage]);

  const callModel = useCallback(async (persona, question) => {
    const systemPrompts = {
      gpt: "You are GPT-4o, a helpful AI assistant. Answer concisely in 2-3 sentences with a practical, structured perspective.",
      claude: "You are Claude, a thoughtful AI assistant. Answer concisely in 2-3 sentences with nuanced, careful reasoning.",
      gemini: "You are Gemini, Google's AI assistant. Answer concisely in 2-3 sentences with a data-driven, analytical perspective.",
      deepseek: "You are DeepSeek, an advanced reasoning AI. Answer concisely in 2-3 sentences with deep logical analysis.",
    };
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 300,
        system: systemPrompts[persona],
        messages: [{ role: "user", content: question }],
      }),
    });
    const data = await res.json();
    return data.content?.[0]?.text || "No response.";
  }, []);

  const callJudge = useCallback(async (question, modelResponses) => {
    const formatted = MODELS.map((m, i) =>
      `Model ${i + 1} (${m.name}):\n${modelResponses[m.id] || "No response"}`
    ).join("\n\n");

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 500,
        system: `You are a supreme judge evaluating AI responses. Given a question and responses from 4 AI models, you must:
1. Select the BEST response (most accurate, clear, and helpful)
2. Return ONLY valid JSON: {"winner": <0-3>, "winnerName": "<model name>", "reason": "<one sentence why>", "synthesized": "<best combined answer in 2-3 sentences>"}
No extra text, just JSON.`,
        messages: [{
          role: "user",
          content: `Question: ${question}\n\n${formatted}`,
        }],
      }),
    });
    const data = await res.json();
    const text = data.content?.[0]?.text || "{}";
    try {
      return JSON.parse(text.replace(/```json|```/g, "").trim());
    } catch {
      return { winner: 0, winnerName: "GPT-4o", reason: "Best overall response.", synthesized: modelResponses[MODELS[0].id] };
    }
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!query.trim() || loading) return;
    const q = query.trim();
    setQuery("");
    setUserMessages(prev => [...prev, q]);
    setResponses({});
    setVerdict(null);
    setLoading(true);
    setStage("orbit");

    // stagger orbit a bit before fetching
    await new Promise(r => setTimeout(r, 800));
    setStage("transfer");

    // fetch all models in parallel
    const results = {};
    await Promise.all(MODELS.map(async (m, i) => {
      await new Promise(r => setTimeout(r, i * 200)); // stagger starts
      const text = await callModel(m.id, q);
      results[m.id] = text;
      setResponses(prev => ({ ...prev, [m.id]: text }));
    }));

    setStage("judging");
    await new Promise(r => setTimeout(r, 600));

    const judgement = await callJudge(q, results);
    setVerdict(judgement);
    setStage("done");
    setLoading(false);
  }, [query, loading, callModel, callJudge]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSubmit(); }
  };

  const handleNewChat = () => {
    setStage("idle"); setResponses({}); setVerdict(null);
    setUserMessages([]); setQuery("");
  };

  const stageLabel = STAGE_LABELS[stage];
  const showOrbit = stage !== "idle" && userMessages.length > 0;
  const showResponses = Object.keys(responses).length > 0;
  const winnerIdx = verdict ? verdict.winner : -1;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Background */}
      <div className="sai-bg">
        <div className="sai-bg-blob" style={{ width:500, height:500, background:"rgba(255,120,60,0.09)", top:-100, right:-100 }} />
        <div className="sai-bg-blob" style={{ width:400, height:400, background:"rgba(255,90,30,0.06)", bottom:-80, left:-80 }} />
      </div>

      <div className="sai-app">

        {/* ── SIDEBAR ── */}
        <aside className="sai-sidebar">
          <div className="sai-logo">
            <div className="sai-logo-badge"></div>
            <div className="sai-logo-name">Senatus<span>AI</span></div>
          </div>

          <button className="sai-new-chat" onClick={handleNewChat}>
            <span>+</span> New Chat
          </button>

          <div className="sai-section-label">Recent</div>
          {[...userMessages.slice(-2).reverse(), ...HISTORY].slice(0, 6).map((h, i) => (
            <div key={i} className={`sai-history-item ${i < userMessages.length ? "active" : ""}`}>
              <div className="sai-history-dot" />
              {h.length > 26 ? h.slice(0, 26) + "…" : h}
            </div>
          ))}

          <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid rgba(255,120,60,0.1)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:9, padding:"10px 4px" }}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:"linear-gradient(135deg,#ff7a45,#ff3c00)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, color:"#fff", fontWeight:600 }}>U</div>
              <div>
                <div style={{ fontSize:13, fontWeight:500, color:"var(--ink2)" }}>User</div>
                <div style={{ fontSize:11, color:"var(--ink3)" }}>Free plan</div>
              </div>
            </div>
          </div>
        </aside>

        {/* ── MAIN ── */}
        <main className="sai-main">
          <div className="sai-header">
            <h1 className="sai-header-title">Final Verdict by SenatusAI</h1>
            <p className="sai-header-sub">Four AI minds debate. One supreme judge decides.</p>
          </div>

          {/* SCROLL AREA */}
          <div className="sai-scroll" ref={scrollRef}>

            {/* Empty state */}
            {stage === "idle" && (
              <div className="sai-empty">
                <div className="sai-empty-icon">
                   
                </div>
                <div className="sai-empty-text">The Assembly Awaits Your Query</div>
                <div className="sai-empty-sub">Ask anything. Four AI models will debate and the Judge will deliver the final verdict.</div>
              </div>
            )}

            {/* User messages + orbit + responses */}
            {userMessages.map((msg, idx) => (
              <div key={idx} style={{ display:"flex", flexDirection:"column", gap:16, alignItems:"stretch" }}>
                <div style={{ display:"flex", justifyContent:"flex-end" }}>
                  <div className="sai-user-msg">{msg}</div>
                </div>

                {/* Orbit visualization — only for the last message */}
                {idx === userMessages.length - 1 && showOrbit && (
                  <div className="sai-orbit-wrap">
                    <OrbitSystem stage={stage} responses={responses} winnerIdx={winnerIdx} />
                    {stageLabel && (
                      <div className="sai-stage-badge">
                        <div className={`sai-stage-dot ${stage !== "done" ? "pulse" : ""}`} />
                        {stageLabel}
                      </div>
                    )}
                  </div>
                )}

                {/* Model response cards */}
                {idx === userMessages.length - 1 && showResponses && (
                  <div className="sai-responses-grid">
                    {MODELS.map((m, i) => (
                      <div key={m.id} className={`sai-response-card ${stage === "done" && winnerIdx === i ? "winner" : ""}`}>
                        <div className="sai-response-header">
                          <div className="sai-response-model">
                            <span className="sai-response-model-icon">{m.icon}</span>
                            <span className="sai-response-model-name">{m.name}</span>
                          </div>
                          {stage === "done" && winnerIdx === i && (
                            <span className="sai-winner-badge">✓ Winner</span>
                          )}
                        </div>
                        <div className="sai-response-text">
                          {responses[m.id] ? responses[m.id] : (
                            <div className="sai-typing">
                              <span /><span /><span />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Verdict */}
                {idx === userMessages.length - 1 && verdict && (
                  <div className="sai-verdict">
                    <div className="sai-verdict-header">
                      <span className="sai-verdict-icon">⚖️</span>
                      <div>
                        <div className="sai-verdict-title">The Verdict</div>
                        <div className="sai-verdict-sub">Judge's final ruling</div>
                      </div>
                    </div>
                    <div className="sai-verdict-winner-row">
                      <span className="sai-verdict-winner-tag">🏆 {verdict.winnerName}</span>
                      <span className="sai-verdict-score">Selected as Best Response</span>
                    </div>
                    <div className="sai-verdict-body">{verdict.synthesized}</div>
                    {verdict.reason && (
                      <div className="sai-verdict-reason">Judge's note: {verdict.reason}</div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* ── INPUT BAR ── */}
          <div className="sai-input-wrap">
            <div className="sai-input-bar">
              <textarea
                ref={textareaRef}
                className="sai-input"
                rows={1}
                placeholder="Ask the assembly anything…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                style={{ height: "auto" }}
                onInput={e => {
                  e.target.style.height = "auto";
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
                }}
              />
              <button className="sai-send" onClick={handleSubmit} disabled={loading || !query.trim()}>
                {loading ? (
                  <svg viewBox="0 0 24 24" style={{ animation: "spin 1s linear infinite" }}>
                    <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" fill="none" strokeDasharray="31.4" strokeDashoffset="10" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/></svg>
                )}
              </button>
            </div>
            <div className="sai-input-footer">
              SenatusAI uses Claude to simulate GPT-4o, Gemini, DeepSeek & Claude · Press Enter to send
            </div>
          </div>
        </main>
      </div>
    </>
  );
}