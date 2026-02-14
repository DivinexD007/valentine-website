import React, { useState, useEffect, useRef } from "react";

// ─── FLOATERS: hearts, chaos, skull, clown, fire ───────────────────────────
const FLOATERS = [
  "❤️", "💕", "💖", "💗", "💘", "💝", "🌹",
  "😍", "🥰", "😘", "🤡", "💀", "🎭", "🔥", "😈", "👻",
];

function spawnBurst(): void {
  for (let i = 0; i < 4; i++) {
    const b = document.createElement("div");
    b.className = "emoji-burst";
    b.textContent = FLOATERS[Math.floor(Math.random() * FLOATERS.length)];
    b.style.top = 20 + Math.random() * 60 + "vh";
    b.style.left = 10 + Math.random() * 80 + "vw";
    b.style.animationDelay = i * 0.08 + "s";
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 1400);
  }
}

// ─── EMBEDDED STYLES (single file) ─────────────────────────────────────────
const EMBEDDED_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:wght@400;700&family=Permanent+Marker&display=swap');
:root {
  --red: #ff2d55;
  --pink: #ff69b4;
  --dark: #1a0010;
  --yellow: #ffe600;
  --white: #fff8f9;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Comic Neue', cursive;
  color: var(--white);
  min-height: 100vh;
  overflow-x: hidden;
  background: var(--dark);
  transition: background 0.7s ease;
}
.progress-track {
  position: fixed; top: 0; left: 0; right: 0;
  height: 8px;
  background: rgba(255,255,255,0.08);
  z-index: 200;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--red), var(--pink));
  transition: width 0.4s ease;
  box-shadow: 0 0 10px var(--pink);
}
.progress-label {
  position: absolute; right: 10px; top: 11px;
  font-family: 'Bangers', cursive;
  font-size: 0.75rem; letter-spacing: 1px;
  color: rgba(255,255,255,0.3);
}
.hearts-bg {
  position: fixed; inset: 0;
  pointer-events: none; overflow: hidden; z-index: 0;
}
.heart-float {
  position: absolute; bottom: -60px;
  opacity: 0.13;
  animation: floatUp linear infinite;
  user-select: none;
}
@keyframes floatUp {
  0%   { transform: translateY(0) rotate(0deg);   opacity: 0.13; }
  80%  { opacity: 0.13; }
  100% { transform: translateY(-115vh) rotate(360deg); opacity: 0; }
}
.screen-wrapper { position: relative; z-index: 1; animation: fadeIn 0.4s ease; }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(14px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
.screen {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  min-height: 100vh;
  padding: 5rem 1.2rem 2.5rem;
  text-align: center; gap: 0.5rem;
}
.col-center { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }
.fade-in { animation: fadeIn 0.4s ease; }
h1 {
  font-family: 'Bangers', cursive;
  font-size: clamp(2.8rem, 9vw, 6.5rem);
  letter-spacing: 4px; line-height: 1;
  text-shadow: 4px 4px 0 var(--red), 8px 8px 0 #6a001a;
}
h2 {
  font-family: 'Bangers', cursive;
  font-size: clamp(1.8rem, 5vw, 3.2rem);
  letter-spacing: 2px;
  text-shadow: 3px 3px 0 var(--red);
}
p { font-size: clamp(0.95rem, 2.5vw, 1.3rem); max-width: 600px; line-height: 1.6; }
.subtitle { color: rgba(255,248,249,0.85); }
.glitch { position: relative; color: var(--pink); }
.glitch::before, .glitch::after {
  content: attr(data-text);
  position: absolute; inset: 0;
  font-family: 'Bangers', cursive;
  font-size: inherit; letter-spacing: inherit; line-height: inherit;
}
.glitch::before {
  color: var(--red); left: 2px;
  animation: glitch1 3s infinite;
  clip-path: polygon(0 20%, 100% 20%, 100% 35%, 0 35%);
}
.glitch::after {
  color: #00ffff; left: -2px;
  animation: glitch2 3s infinite;
  clip-path: polygon(0 65%, 100% 65%, 100% 80%, 0 80%);
}
@keyframes glitch1 {
  0%,94%,100% { transform: translate(0); }
  95% { transform: translate(-3px, 1px); }
  97% { transform: translate(3px, -1px); }
}
@keyframes glitch2 {
  0%,96%,100% { transform: translate(0); }
  97% { transform: translate(3px, 1px); }
  99% { transform: translate(-3px, -1px); }
}
.meme-svg {
  width: 200px; height: 200px; max-width: 80vw;
  filter: drop-shadow(0 0 18px rgba(255, 105, 180, 0.45));
  border-radius: 16px;
  background: rgba(255,255,255,0.04);
  border: 3px solid var(--pink);
  padding: 4px;
  transition: transform 0.2s ease;
  flex-shrink: 0;
}
.meme-svg:hover { transform: scale(1.07) rotate(-3deg); }
.btn {
  display: inline-block;
  background: var(--red); color: white;
  border: none; padding: 0.9rem 2.2rem;
  font-family: 'Bangers', cursive; font-size: 1.7rem; letter-spacing: 2px;
  cursor: pointer; border-radius: 12px; margin: 0.4rem;
  box-shadow: 4px 4px 0 #7a0020;
  transition: transform 0.1s, box-shadow 0.1s;
  line-height: 1;
}
.btn:hover  { transform: translate(-2px,-2px); box-shadow: 6px 6px 0 #7a0020; }
.btn:active { transform: translate(2px, 2px);  box-shadow: 2px 2px 0 #7a0020; }
.btn:disabled { opacity: 0.45; cursor: default; transform: none !important; }
.btn.pink   { background: var(--pink);   box-shadow: 4px 4px 0 #b0246b; }
.btn.pink:hover   { box-shadow: 6px 6px 0 #b0246b; }
.btn.yellow { background: var(--yellow); color: var(--dark); box-shadow: 4px 4px 0 #a09000; }
.btn.yellow:hover { box-shadow: 6px 6px 0 #a09000; }
.btn.small  { font-size: 1rem; padding: 0.55rem 1.1rem; }
.correct-btn { background: #22c55e !important; box-shadow: 4px 4px 0 #166534 !important; }
.wrong-btn   { background: #ef4444 !important; box-shadow: 4px 4px 0 #991b1b !important; }
.yes-btn     { position: relative; z-index: 2; }
.choices {
  display: flex; flex-wrap: wrap; gap: 0.55rem;
  justify-content: center; margin: 0.8rem 0; max-width: 560px;
}
.meme-box {
  background: rgba(255,255,255,0.07);
  border: 3px solid var(--red); border-radius: 16px;
  padding: 1.2rem; margin: 0.6rem auto;
  max-width: 520px; width: 100%;
  display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
}
.meme-caption {
  font-family: 'Bangers', cursive; font-size: 1.4rem;
  color: var(--yellow); letter-spacing: 1px; text-align: center;
}
.question-box { border-color: var(--yellow); max-width: 480px; }
.final-box    { border-color: var(--yellow); max-width: 580px; }
.runaway-container {
  position: relative;
  width: 100%; max-width: 520px; height: 150px;
  margin: 0.8rem auto;
  display: flex; align-items: center; justify-content: center;
}
.crimes-list {
  display: flex; flex-direction: column; gap: 0.55rem;
  max-width: 580px; width: 100%;
}
.crime-item { display: flex; flex-direction: column; align-items: center; }
.crime-btn {
  width: 100%;
  background: rgba(255,255,255,0.07);
  border: 2px solid rgba(255,45,85,0.45);
  color: var(--white);
  padding: 0.7rem 1rem; border-radius: 10px;
  font-family: 'Comic Neue', cursive; font-size: 1rem; font-weight: 700;
  cursor: pointer; text-align: left;
  transition: background 0.2s, border-color 0.2s, transform 0.1s;
}
.crime-btn:hover  { background: rgba(255,45,85,0.2); border-color: var(--red); transform: scale(1.01); }
.crime-btn.opened { background: rgba(255,45,85,0.15); border-color: var(--pink); cursor: default; }
.tap-hint  { font-size: 0.75rem; color: #888; font-style: italic; }
.crime-reveal { margin-top: 0.4rem; display: flex; justify-content: center; }
.news-ticker {
  width: 100vw;
  background: var(--red); color: white;
  font-family: 'Bangers', cursive; font-size: 1.1rem; letter-spacing: 2px;
  padding: 0.4rem 0; white-space: nowrap; overflow: hidden;
  animation: ticker 20s linear infinite;
}
@keyframes ticker {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.newspaper {
  background: #fff9f0; color: #111;
  border: 4px double #333; border-radius: 4px;
  padding: 1.2rem; max-width: 500px; width: 100%;
  box-shadow: 6px 6px 0 rgba(0,0,0,0.45);
  display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
}
.headline {
  font-family: 'Permanent Marker', cursive;
  font-size: clamp(1.3rem, 4vw, 1.8rem);
  text-align: center; color: #1a0010;
  border-bottom: 2px solid #111; padding-bottom: 0.4rem; width: 100%;
}
.body-text { font-size: 0.95rem; color: #333; text-align: left; max-width: 420px; line-height: 1.55; }
.byline    { font-size: 0.75rem; color: #888; font-style: italic; align-self: flex-end; }
.tag {
  display: inline-block; background: var(--red); color: white;
  font-family: 'Bangers', cursive; letter-spacing: 1px;
  padding: 0.15rem 0.7rem; border-radius: 20px;
  font-size: 1rem; margin: 0.15rem;
}
.spin-slow { display: inline-block; animation: spinSlow 4s linear infinite; }
@keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.emoji-burst {
  position: fixed; pointer-events: none; z-index: 999;
  font-size: 2rem; animation: burst 1.3s ease forwards;
}
@keyframes burst {
  0%   { transform: scale(0) rotate(0deg);   opacity: 1; }
  55%  { transform: scale(1.5) rotate(360deg); opacity: 1; }
  100% { transform: scale(0) rotate(720deg) translateY(-70px); opacity: 0; }
}
@media (max-width: 520px) {
  .btn       { font-size: 1.25rem; padding: 0.7rem 1.3rem; }
  .btn.small { font-size: 0.88rem; padding: 0.45rem 0.85rem; }
  h1 { font-size: 2.5rem; }
  h2 { font-size: 1.7rem; }
  .runaway-container { height: 170px; }
  .meme-svg { width: 160px; height: 160px; }
}
`;

// ─────────────────────────────────────────────────────────────────────────────
//  SELF-CONTAINED ANIMATED MEME COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function MemeShocked() {
  return (
    <svg viewBox="0 0 200 200" className="meme-svg" aria-label="shocked face">
      <circle cx="100" cy="110" r="75" fill="#FFD700"/>
      <ellipse cx="42"  cy="65" rx="18" ry="28" fill="#FFD700"/>
      <ellipse cx="158" cy="65" rx="18" ry="28" fill="#FFD700"/>
      <ellipse cx="42"  cy="65" rx="9"  ry="16" fill="#1a0010"/>
      <ellipse cx="158" cy="65" rx="9"  ry="16" fill="#1a0010"/>
      <ellipse cx="78"  cy="100" rx="16" ry="18" fill="white"/>
      <ellipse cx="122" cy="100" rx="16" ry="18" fill="white"/>
      <ellipse cx="78"  cy="100" rx="8"  ry="9"  fill="#1a0010">
        <animate attributeName="ry" values="9;2;9" dur="0.4s" begin="0.1s" repeatCount="1"/>
      </ellipse>
      <ellipse cx="122" cy="100" rx="8"  ry="9"  fill="#1a0010">
        <animate attributeName="ry" values="9;2;9" dur="0.4s" begin="0.1s" repeatCount="1"/>
      </ellipse>
      <ellipse cx="62"  cy="122" rx="14" ry="9" fill="#FF6B6B" opacity="0.6"/>
      <ellipse cx="138" cy="122" rx="14" ry="9" fill="#FF6B6B" opacity="0.6"/>
      <ellipse cx="100" cy="148" rx="18" ry="22" fill="#1a0010"/>
      <ellipse cx="100" cy="148" rx="12" ry="14" fill="#FF6B6B"/>
      <ellipse cx="155" cy="80" rx="6" ry="9" fill="#87CEEB" opacity="0.9">
        <animate attributeName="cy" values="80;95;80" dur="1.2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.9;0;0.9" dur="1.2s" repeatCount="indefinite"/>
      </ellipse>
      <text x="100" y="200" textAnchor="middle" fontSize="13" fill="#fff" fontFamily="Comic Neue, cursive" fontWeight="bold">SURPRISED PIKACHU FACE</text>
    </svg>
  );
}

function MemeCryLaugh() {
  return (
    <svg viewBox="0 0 200 210" className="meme-svg" aria-label="crying laughing">
      <circle cx="100" cy="105" r="80" fill="#FFD700"/>
      <path d="M68 90 Q78 78 88 90" stroke="#1a0010" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M112 90 Q122 78 132 90" stroke="#1a0010" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <ellipse cx="72" cy="102" rx="6" ry="14" fill="#87CEEB" opacity="0.85">
        <animate attributeName="ry" values="14;22;14" dur="0.8s" repeatCount="indefinite"/>
        <animate attributeName="cy" values="102;110;102" dur="0.8s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="128" cy="102" rx="6" ry="14" fill="#87CEEB" opacity="0.85">
        <animate attributeName="ry" values="14;22;14" dur="0.8s" begin="0.1s" repeatCount="indefinite"/>
        <animate attributeName="cy" values="102;110;102" dur="0.8s" begin="0.1s" repeatCount="indefinite"/>
      </ellipse>
      <path d="M62 130 Q100 175 138 130" stroke="#1a0010" strokeWidth="5" fill="#FF6B6B" strokeLinecap="round"/>
      <ellipse cx="65"  cy="128" rx="16" ry="10" fill="#FF6B6B" opacity="0.5"/>
      <ellipse cx="135" cy="128" rx="16" ry="10" fill="#FF6B6B" opacity="0.5"/>
      <text x="100" y="202" textAnchor="middle" fontSize="13" fill="#fff" fontFamily="Comic Neue, cursive" fontWeight="bold">💀 me @ everything</text>
    </svg>
  );
}

function MemeThisIsFine() {
  return (
    <svg viewBox="0 0 220 210" className="meme-svg" aria-label="this is fine">
      {[20,50,80,110,140,170,195].map((x, i) => (
        <ellipse key={x} cx={x} cy="185" rx="18" ry="28" fill={i % 2 === 0 ? "#FF4500" : "#FF8C00"} opacity="0.7">
          <animate attributeName="ry" values="28;38;28" dur={0.6 + i * 0.07 + "s"} repeatCount="indefinite"/>
          <animate attributeName="cy"  values="185;175;185" dur={0.6 + i * 0.07 + "s"} repeatCount="indefinite"/>
        </ellipse>
      ))}
      <rect x="55" y="120" width="110" height="70" rx="15" fill="#D2A679"/>
      <circle cx="100" cy="95" r="55" fill="#D2A679"/>
      <ellipse cx="58"  cy="68" rx="16" ry="24" fill="#B8864E"/>
      <ellipse cx="142" cy="68" rx="16" ry="24" fill="#B8864E"/>
      <path d="M76 90 Q84 82 92 90" stroke="#1a0010" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M108 90 Q116 82 124 90" stroke="#1a0010" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <ellipse cx="100" cy="108" rx="10" ry="7" fill="#1a0010"/>
      <path d="M82 122 Q100 136 118 122" stroke="#1a0010" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <rect x="120" y="140" width="30" height="32" rx="4" fill="white" stroke="#1a0010" strokeWidth="2"/>
      <path d="M150 150 Q162 150 162 160 Q162 170 150 170" stroke="#1a0010" strokeWidth="2" fill="none"/>
      <text x="135" y="162" textAnchor="middle" fontSize="9" fill="#FF4500" fontWeight="bold">☕</text>
      <rect x="8" y="8" width="125" height="34" rx="8" fill="white" stroke="#1a0010" strokeWidth="2"/>
      <polygon points="30,42 20,55 45,42" fill="white" stroke="#1a0010" strokeWidth="2"/>
      <text x="70" y="30" textAnchor="middle" fontSize="12" fill="#1a0010" fontFamily="Comic Neue, cursive" fontWeight="bold">This is fine. 🔥</text>
    </svg>
  );
}

function MemeSideEye() {
  return (
    <svg viewBox="0 0 200 210" className="meme-svg" aria-label="side eye cat">
      <ellipse cx="100" cy="115" rx="72" ry="68" fill="#A0A0A0"/>
      <polygon points="45,60 30,15 72,50" fill="#A0A0A0"/>
      <polygon points="155,60 170,15 128,50" fill="#A0A0A0"/>
      <polygon points="50,57 38,25 68,48" fill="#FFB6C1"/>
      <polygon points="150,57 162,25 132,48" fill="#FFB6C1"/>
      <ellipse cx="75"  cy="105" rx="18" ry="14" fill="white"/>
      <ellipse cx="125" cy="105" rx="18" ry="14" fill="white"/>
      <ellipse cx="85"  cy="106" rx="9" ry="10" fill="#2d6a4f"/>
      <ellipse cx="135" cy="106" rx="9" ry="10" fill="#2d6a4f"/>
      <ellipse cx="87"  cy="104" rx="5" ry="6"  fill="#1a0010"/>
      <ellipse cx="137" cy="104" rx="5" ry="6"  fill="#1a0010"/>
      <ellipse cx="89"  cy="102" rx="2" ry="2" fill="white"/>
      <ellipse cx="139" cy="102" rx="2" ry="2" fill="white"/>
      <line x1="85" y1="135" x2="115" y2="135" stroke="#1a0010" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="20"  y1="128" x2="68"  y2="130" stroke="#555" strokeWidth="1.5"/>
      <line x1="20"  y1="138" x2="68"  y2="136" stroke="#555" strokeWidth="1.5"/>
      <line x1="132" y1="130" x2="180" y2="128" stroke="#555" strokeWidth="1.5"/>
      <line x1="132" y1="136" x2="180" y2="138" stroke="#555" strokeWidth="1.5"/>
      <text x="100" y="200" textAnchor="middle" fontSize="13" fill="#fff" fontFamily="Comic Neue, cursive" fontWeight="bold">judging you rn 👁️</text>
    </svg>
  );
}

function MemeMindBlown() {
  return (
    <svg viewBox="0 0 220 210" className="meme-svg" aria-label="mind blown">
      {[0,45,90,135,180,225,270,315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = 110 + Math.cos(rad) * 75;
        const y = 95 + Math.sin(rad) * 75;
        return (
          <circle key={i} cx={x} cy={y} r={10} fill={["#FF4500", "#FFD700", "#FF69B4", "#00FFFF"][i % 4]}>
            <animate attributeName="r" values="10;18;10" dur={0.5 + i * 0.06 + "s"} repeatCount="indefinite"/>
            <animate attributeName="opacity" values="1;0.4;1" dur={0.5 + i * 0.06 + "s"} repeatCount="indefinite"/>
          </circle>
        );
      })}
      <circle cx="110" cy="120" r="62" fill="#FFD700"/>
      <ellipse cx="90"  cy="110" rx="17" ry="20" fill="white"/>
      <ellipse cx="130" cy="110" rx="17" ry="20" fill="white"/>
      <ellipse cx="90"  cy="112" rx="9" ry="10" fill="#1a0010">
        <animate attributeName="r" values="9;12;9" dur="0.3s" begin="0.05s" repeatCount="1"/>
      </ellipse>
      <ellipse cx="130" cy="112" rx="9" ry="10" fill="#1a0010"/>
      <ellipse cx="110" cy="148" rx="16" ry="18" fill="#1a0010"/>
      <ellipse cx="110" cy="148" rx="10" ry="12" fill="#FF6B6B"/>
      <ellipse cx="158" cy="88" rx="5" ry="8" fill="#87CEEB">
        <animate attributeName="cy" values="88;100;88" dur="1s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="68" cy="82" rx="5" ry="8" fill="#87CEEB">
        <animate attributeName="cy" values="82;94;82" dur="1.1s" repeatCount="indefinite"/>
      </ellipse>
      <text x="110" y="202" textAnchor="middle" fontSize="13" fill="#fff" fontFamily="Comic Neue, cursive" fontWeight="bold">🤯 IT&apos;S OVER</text>
    </svg>
  );
}

function MemeDeal() {
  return (
    <svg viewBox="0 0 220 210" className="meme-svg" aria-label="deal with it">
      <rect x="0" y="0" width="220" height="210" rx="12" fill="#0a0a2a"/>
      {[20,60,100,140,180,40,80,120,160,200].map((x, i) => (
        <circle key={i} cx={x} cy={20 + i * 4} r="2" fill="#fff" opacity="0.5">
          <animate attributeName="opacity" values="0.5;1;0.5" dur={1 + i * 0.2 + "s"} repeatCount="indefinite"/>
        </circle>
      ))}
      <circle cx="110" cy="120" r="68" fill="#FFD700"/>
      <g>
        <animate attributeName="transform" values="translate(0,-60);translate(0,0)" dur="1s" fill="freeze"/>
        <rect x="58"  y="103" width="44" height="28" rx="6" fill="#1a0010"/>
        <rect x="108" y="103" width="44" height="28" rx="6" fill="#1a0010"/>
        <rect x="100" y="110" width="12" height="6"  rx="2" fill="#1a0010"/>
        <line x1="44" y1="116" x2="58" y2="116" stroke="#1a0010" strokeWidth="4"/>
        <line x1="152" y1="116" x2="166" y2="116" stroke="#1a0010" strokeWidth="4"/>
        <line x1="65" y1="109" x2="75" y2="115" stroke="#555" strokeWidth="2" opacity="0.5"/>
        <line x1="115" y1="109" x2="125" y2="115" stroke="#555" strokeWidth="2" opacity="0.5"/>
      </g>
      <path d="M88 148 Q110 162 132 148" stroke="#1a0010" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <ellipse cx="68"  cy="138" rx="14" ry="9" fill="#FF6B6B" opacity="0.4"/>
      <ellipse cx="152" cy="138" rx="14" ry="9" fill="#FF6B6B" opacity="0.4"/>
      <text x="110" y="202" textAnchor="middle" fontSize="14" fill="#FFD700" fontFamily="Comic Neue, cursive" fontWeight="bold">😎 deal with it</text>
    </svg>
  );
}

function MemeUglyCry() {
  return (
    <svg viewBox="0 0 200 210" className="meme-svg" aria-label="ugly cry">
      <circle cx="100" cy="110" r="75" fill="#FFD700"/>
      <path d="M68 92 Q80 82 92 92 Q80 100 68 92Z" fill="#1a0010"/>
      <path d="M108 92 Q120 82 132 92 Q120 100 108 92Z" fill="#1a0010"/>
      {[72,76,124,128].map((x, i) => (
        <ellipse key={i} cx={x} cy={115 + i * 3} rx={i % 2 === 0 ? 7 : 5} ry={18 + i * 2} fill="#87CEEB" opacity="0.8">
          <animate attributeName="ry"  values={`${18 + i * 2};${28 + i * 2};${18 + i * 2}`} dur={0.6 + i * 0.1 + "s"} repeatCount="indefinite"/>
          <animate attributeName="cy"  values={`${115 + i * 3};${128 + i * 3};${115 + i * 3}`} dur={0.6 + i * 0.1 + "s"} repeatCount="indefinite"/>
        </ellipse>
      ))}
      <path d="M70 140 Q85 152 100 145 Q115 138 130 148 Q115 165 100 162 Q85 162 70 148Z" fill="#1a0010"/>
      <path d="M75 145 Q100 158 125 145 Q112 162 100 160 Q88 162 75 145Z" fill="#FF6B6B"/>
      <ellipse cx="65"  cy="128" rx="16" ry="10" fill="#FF6B6B" opacity="0.6"/>
      <ellipse cx="135" cy="128" rx="16" ry="10" fill="#FF6B6B" opacity="0.6"/>
      <text x="100" y="200" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="Comic Neue, cursive" fontWeight="bold">😭 the audacity</text>
    </svg>
  );
}

function MemeNope() {
  return (
    <svg viewBox="0 0 200 210" className="meme-svg" aria-label="nope">
      <circle cx="100" cy="90" r="52" fill="#FDBCB4"/>
      <ellipse cx="100" cy="52" rx="52" ry="22" fill="#8B4513"/>
      <line x1="70" y1="82" x2="82" y2="94" stroke="#1a0010" strokeWidth="4" strokeLinecap="round"/>
      <line x1="82" y1="82" x2="70" y2="94" stroke="#1a0010" strokeWidth="4" strokeLinecap="round"/>
      <line x1="116" y1="82" x2="128" y2="94" stroke="#1a0010" strokeWidth="4" strokeLinecap="round"/>
      <line x1="128" y1="82" x2="116" y2="94" stroke="#1a0010" strokeWidth="4" strokeLinecap="round"/>
      <rect x="86" y="112" width="28" height="5" rx="2" fill="#1a0010"/>
      <path d="M38 145 Q60 130 80 148 Q90 155 100 148 Q110 140 130 148 Q148 155 162 140" stroke="#FDBCB4" strokeWidth="18" fill="none" strokeLinecap="round"/>
      <rect x="65" y="138" width="70" height="60" rx="12" fill="#FF6B6B"/>
      <text x="100" y="178" textAnchor="middle" fontSize="28" fill="white" fontFamily="Bangers, cursive" letterSpacing="4">NOPE</text>
      <text x="100" y="205" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="Comic Neue, cursive" fontWeight="bold">absolutely not 🙅</text>
    </svg>
  );
}

function MemeDisgusted() {
  return (
    <svg viewBox="0 0 200 210" className="meme-svg" aria-label="disgusted">
      <circle cx="100" cy="108" r="72" fill="#90EE90"/>
      <path d="M64 82 Q80 72 92 80" stroke="#1a0010" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M108 80 Q120 72 136 82" stroke="#1a0010" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <ellipse cx="78"  cy="95" rx="12" ry="8"  fill="white"/>
      <ellipse cx="122" cy="95" rx="12" ry="8"  fill="white"/>
      <ellipse cx="78"  cy="96" rx="7"  ry="5"  fill="#1a0010"/>
      <ellipse cx="122" cy="96" rx="7"  ry="5"  fill="#1a0010"/>
      <path d="M96 108 Q100 104 104 108 Q100 114 96 108Z" fill="#77cc77"/>
      <line x1="92" y1="106" x2="96" y2="112" stroke="#1a0010" strokeWidth="2"/>
      <line x1="108" y1="106" x2="104" y2="112" stroke="#1a0010" strokeWidth="2"/>
      <path d="M72 138 Q90 128 100 135 Q110 142 128 134" stroke="#1a0010" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <ellipse cx="90" cy="148" rx="12" ry="8" fill="#FF69B4" opacity="0.9"/>
      <ellipse cx="60"  cy="120" rx="16" ry="10" fill="#5fce5f" opacity="0.35"/>
      <ellipse cx="140" cy="120" rx="16" ry="10" fill="#5fce5f" opacity="0.35"/>
      <text x="100" y="200" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="Comic Neue, cursive" fontWeight="bold">🤢 the AUDACITY</text>
    </svg>
  );
}

function MemeCelebrate() {
  return (
    <svg viewBox="0 0 220 210" className="meme-svg" aria-label="celebrate">
      {[20,50,80,110,140,170,200,35,65,95,125,155,185].map((x, i) => (
        <rect key={i} x={x - 4} y={10 + i * 8} width="8" height="8" rx="1"
          fill={["#FF2D55", "#FFD700", "#00CED1", "#FF69B4", "#7B68EE"][i % 5]}
          transform={`rotate(${i * 27}, ${x}, ${18 + i * 8})`}>
          <animate attributeName="y"  values={`${10 + i * 8};${25 + i * 8};${10 + i * 8}`} dur={0.5 + i * 0.07 + "s"} repeatCount="indefinite"/>
        </rect>
      ))}
      <circle cx="110" cy="125" r="65" fill="#FFD700"/>
      <polygon points="110,38 75,92 145,92" fill="#FF2D55"/>
      <polygon points="85,80 95,56 105,80" fill="#FFD700" opacity="0.5"/>
      <circle cx="110" cy="38" r="8" fill="#FFD700"/>
      <line x1="110" y1="30" x2="110" y2="10" stroke="#FF2D55" strokeWidth="2" strokeDasharray="3,3"/>
      <circle cx="110" cy="10" r="5" fill="#FF2D55"/>
      <path d="M82 108 Q95 96 108 108"  stroke="#1a0010" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M112 108 Q125 96 138 108" stroke="#1a0010" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M72 142 Q110 182 148 142" stroke="#1a0010" strokeWidth="5" fill="#FF6B6B" strokeLinecap="round"/>
      <ellipse cx="72"  cy="148" rx="18" ry="12" fill="#FF6B6B" opacity="0.5"/>
      <ellipse cx="148" cy="148" rx="18" ry="12" fill="#FF6B6B" opacity="0.5"/>
      <text x="110" y="205" textAnchor="middle" fontSize="14" fill="#fff" fontFamily="Bangers, cursive" letterSpacing="2">BESTIE!! 🎉</text>
    </svg>
  );
}

function MemeSleep() {
  return (
    <svg viewBox="0 0 200 210" className="meme-svg" aria-label="sleeping">
      <circle cx="100" cy="110" r="72" fill="#FFD700"/>
      <path d="M66 96 Q80 88 94 96" stroke="#1a0010" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M106 96 Q120 88 134 96" stroke="#1a0010" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M82 130 Q100 140 118 130" stroke="#1a0010" strokeWidth="4" fill="none" strokeLinecap="round"/>
      {["Z", "Z", "Z"].map((z, i) => (
        <text key={i} x={130 + i * 16} y={90 - i * 15} fontSize={10 + i * 5} fill="#87CEEB" fontWeight="bold" fontFamily="Bangers, cursive" opacity="0.8">
          <animate attributeName="opacity" values="0;0.8;0" dur="2s" begin={i * 0.5 + "s"} repeatCount="indefinite"/>
          <animate attributeName="y"       values={`${90 - i * 15};${75 - i * 15};${90 - i * 15}`} dur="2s" begin={i * 0.5 + "s"} repeatCount="indefinite"/>
          {z}
        </text>
      ))}
      <ellipse cx="100" cy="175" rx="65" ry="22" fill="#ddd" opacity="0.6"/>
      <text x="100" y="205" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="Comic Neue, cursive" fontWeight="bold">😴 not my problem</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  SCREENS
// ─────────────────────────────────────────────────────────────────────────────

function Screen1({ onNext }: { onNext: () => void }) {
  return (
    <div className="screen">
      <span className="spin-slow" style={{ fontSize: "5rem" }}>💘</span>
      <h1 className="glitch" data-text="HEY BESTIE!!">HEY BESTIE!!</h1>
      <p className="subtitle">I made you a Valentine&apos;s website.</p>
      <p className="subtitle">Because a card would&apos;ve required <em>leaving the house.</em> 💀</p>
      <button className="btn" onClick={onNext}>Open this disaster →</button>
    </div>
  );
}

function Screen2({ onNext }: { onNext: () => void }) {
  const [accepted, setAccepted] = useState(false);
  const [pos, setPos] = useState({ x: 160, y: 20 });
  const [clicks, setClicks] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [noScale, setNoScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const flee = (): void => {
    const c = containerRef.current;
    if (!c) return;
    const rect = c.getBoundingClientRect();
    setPos({
      x: Math.max(0, Math.random() * (rect.width - 120)),
      y: Math.max(0, Math.random() * (rect.height - 55)),
    });
    setClicks((n) => n + 1);
    setNoScale((n) => Math.max(0.3, n - 0.1));
    setYesScale((n) => Math.min(2.4, n + 0.2));
    spawnBurst();
  };

  const noLabels = ["Nope 🙅", "NEVER", "Get away!!", "Absolutely not", "Run 🏃", "Nice try", "lol no 😂", "😤 Nah", "Not today", "I'M GONE 💨", "byeeee", "HELP 😱", "🤡 no", "pls no"];

  return (
    <div className="screen">
      {!accepted ? (
        <>
          <h2>Will you be my Valentine? 🌹</h2>
          <p>Choose carefully. Only one correct answer exists.</p>
          <MemeSideEye />
          <p style={{ color: "var(--yellow)", fontSize: "0.9rem" }}>👆 Me watching you decide</p>
          <div ref={containerRef} className="runaway-container">
            <button
              className="btn yes-btn"
              style={{ transform: `scale(${yesScale})`, transition: "transform 0.3s" }}
              onClick={() => {
                setAccepted(true);
                spawnBurst();
                spawnBurst();
              }}
            >
              💖 YES bestie!!
            </button>
            <button
              className="btn"
              style={{
                position: "absolute",
                left: pos.x,
                top: pos.y,
                transform: `scale(${noScale})`,
                transition: "left 0.15s, top 0.15s, transform 0.3s",
                background: "#444",
                fontSize: "0.9rem",
                padding: "0.5rem 1rem",
              }}
              onMouseEnter={flee}
              onClick={flee}
            >
              {noLabels[clicks % noLabels.length]}
            </button>
          </div>
        </>
      ) : (
        <div className="fade-in col-center">
          <h2 style={{ color: "var(--yellow)" }}>CORRECT ANSWER!! 🎉</h2>
          <MemeCryLaugh />
          <p style={{ margin: "0.8rem 0" }}>You passed the first test. Barely.</p>
          <button className="btn" onClick={onNext}>Continue →</button>
        </div>
      )}
    </div>
  );
}

const CRIMES = [
  { text: "Says she is just being honest. Leaves emotional casualties behind.", Meme: MemeUglyCry },
  { text: "Overthinks everything. Except when it is obvious.", Meme: MemeThisIsFine },
  { text: "Sarcasm detector permanently broken. Needs subtitles for jokes.", Meme: MemeSideEye },
  { text: "Forgets plans. Forgets dates. Forgets promises. Never forgets drama.", Meme: MemeNope },
  { text: "Claims she will cook. Opens Swiggy instead.", Meme: MemeDisgusted },
] as const;

const SENTENCE = "Sentence: Life sentence. No appeal. Kitchen duties still pending.";

function Screen3({ onNext }: { onNext: () => void }) {
  const [revealed, setRevealed] = useState<number[]>([]);
  const allDone = revealed.length === CRIMES.length;

  return (
    <div className="screen">
      <span className="spin-slow" style={{ fontSize: "3rem" }}>⚖️</span>
      <h2>Court Is In Session.</h2>
      <p style={{ color: "#aaa", marginBottom: "0.5rem" }}>Tap each charge to see the evidence 👇</p>
      <div className="crimes-list">
        {CRIMES.map((c, i) => (
          <div key={i} className="crime-item">
            <button
              className={`crime-btn ${revealed.includes(i) ? "opened" : ""}`}
              onClick={() => {
                if (!revealed.includes(i)) {
                  setRevealed((p) => [...p, i]);
                  spawnBurst();
                }
              }}
            >
              Crime #{i + 1}: {c.text}
              {!revealed.includes(i) && <span className="tap-hint"> [tap to reveal]</span>}
            </button>
            {revealed.includes(i) && (
              <div className="crime-reveal fade-in">
                <c.Meme />
              </div>
            )}
          </div>
        ))}
      </div>
      {allDone && (
        <div className="fade-in col-center" style={{ marginTop: "1rem" }}>
          <p style={{ color: "var(--yellow)", fontWeight: 700 }}>{SENTENCE}</p>
          <button className="btn" onClick={onNext}>I accept my fate →</button>
        </div>
      )}
    </div>
  );
}

function Screen4({ onNext }: { onNext: () => void }) {
  const [picked, setPicked] = useState<null | { msg: string; Meme: () => React.ReactElement }>(null);
  const moods = [
    { label: "💀 Dead inside",  msg: "Valid. Relatable. We die together.", Meme: MemeThisIsFine },
    { label: "🌸 Soft era",     msg: "Cute! I'll allow it. Today only.", Meme: MemeCelebrate },
    { label: "😤 Feral mode",   msg: "THERE IT IS. The chaos arrives.", Meme: MemeCryLaugh },
    { label: "🫠 Melting",      msg: "Same bestie. We are both soup rn.", Meme: MemeUglyCry },
    { label: "🤡 Clown hours",  msg: "Honk honk. Our natural state.", Meme: MemeShocked },
    { label: "😴 Not my problem", msg: "Valid. I'll be over here napping.", Meme: MemeSleep },
    { label: "🔥 Thriving",     msg: "PERIODT! We love this for you!", Meme: MemeDeal },
  ];

  return (
    <div className="screen">
      <h2>Valentine&apos;s Day Mood Check 🌡️</h2>
      <p>Pick your vibe. Safe space. Kinda.</p>
      <div className="choices">
        {moods.map((m) => (
          <button
            key={m.label}
            className="btn small pink"
            onClick={() => {
              setPicked(m);
              spawnBurst();
              spawnBurst();
            }}
          >
            {m.label}
          </button>
        ))}
      </div>
      {picked && (
        <div className="fade-in meme-box">
          <p className="meme-caption">{picked.msg}</p>
          <picked.Meme />
          <button className="btn" style={{ marginTop: "0.8rem" }} onClick={onNext}>That tracks. Next →</button>
        </div>
      )}
    </div>
  );
}

const Q1_OPTIONS = ["Cry", "Apologize", "Accept my fate", "Start recording evidence"];
const Q2_OPTIONS = ["Believe you", "Order food already", "Wait patiently", "Prepare emergency snacks"];

const QUIZ = [
  {
    q: "You say you are just being honest. I:",
    options: Q1_OPTIONS,
    correct: 2,
    right: "Correct. Survival instincts activated.",
    wrong: "Wrong. At this point I have adapted.",
    RightMeme: MemeDeal,
    WrongMeme: MemeShocked,
  },
  {
    q: "You say 'I will cook today.' I:",
    options: Q2_OPTIONS,
    correct: 1,
    right: "Exactly. We skip false hope.",
    wrong: "Be serious. History exists.",
    RightMeme: MemeCelebrate,
    WrongMeme: MemeMindBlown,
  },
];

function Screen5({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);
  const [answered, setAnswered] = useState<number | null>(null);
  const curr = QUIZ[step];
  const isCorrect = curr && answered === curr.correct;

  return (
    <div className="screen">
      <h2>🎯 Friendship IQ Test</h2>
      <p style={{ color: "#aaa" }}>Question {step + 1} of {QUIZ.length}</p>
      <div className="meme-box question-box" style={{ marginTop: "0.8rem" }}>
        <p style={{ fontSize: "1.2rem", fontWeight: 700 }}>{curr.q}</p>
      </div>
      <div className="choices">
        {curr.options.map((opt, i) => (
          <button
            key={i}
            className={`btn small ${answered !== null ? (i === curr.correct ? "correct-btn" : i === answered ? "wrong-btn" : "") : ""}`}
            onClick={() => {
              if (answered === null) {
                setAnswered(i);
                spawnBurst();
                spawnBurst();
              }
            }}
            disabled={answered !== null}
          >
            {opt}
          </button>
        ))}
      </div>
      {answered !== null && curr && (
        <div className="fade-in meme-box">
          <p className="meme-caption" style={{ color: isCorrect ? "var(--yellow)" : "var(--pink)" }}>
            {isCorrect ? curr.right : curr.wrong}
          </p>
          {isCorrect ? <curr.RightMeme /> : <curr.WrongMeme />}
          {step < QUIZ.length - 1 ? (
            <button className="btn" style={{ marginTop: "0.8rem" }} onClick={() => { setStep((p) => p + 1); setAnswered(null); }}>Next question →</button>
          ) : (
            <button className="btn" style={{ marginTop: "0.8rem" }} onClick={onNext}>See results 🏆</button>
          )}
        </div>
      )}
    </div>
  );
}

function Screen6({ onNext }: { onNext: () => void }) {
  return (
    <div className="screen">
      <div className="news-ticker" aria-hidden>
        📰 BREAKING&nbsp;•&nbsp;BESTIE CONFIRMED ICONIC&nbsp;•&nbsp;SCIENTISTS BAFFLED&nbsp;•&nbsp;MORE AT 11&nbsp;•&nbsp;
        📰 BREAKING&nbsp;•&nbsp;BESTIE CONFIRMED ICONIC&nbsp;•&nbsp;SCIENTISTS BAFFLED&nbsp;•&nbsp;MORE AT 11&nbsp;•&nbsp;
      </div>
      <h2 style={{ marginTop: "1rem" }}>🚨 BREAKING NEWS 🚨</h2>
      <div className="newspaper">
        <p className="headline">LOCAL BESTIE FOUND<br />OBJECTIVELY AWESOME</p>
        <MemeDeal />
        <p className="body-text">Sources confirm subject has been <strong>&quot;carrying the whole friendship&quot;</strong> since Day 1. Witnesses report she <strong>shows up</strong>, <strong>makes everything chaotic</strong>, and critically: <strong>always has snacks</strong>.</p>
        <p className="body-text" style={{ marginTop: "0.5rem" }}>When asked for comment, subject reportedly sent a meme and went offline.</p>
        <p className="byline">— The Certified Bestie Times, Feb 14</p>
      </div>
      <button className="btn pink" style={{ marginTop: "1.2rem" }} onClick={onNext}>FINAL BOSS LEVEL →</button>
    </div>
  );
}

function Screen7({ onRestart }: { onRestart: () => void }) {
  useEffect(() => {
    const id = setInterval(spawnBurst, 600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="screen">
      <div style={{ fontSize: "2.5rem" }}>🎊🎉💖🎊🎉💖</div>
      <h1 style={{ color: "var(--pink)" }}>Happy<br />Valentine&apos;s<br />Day!! 💘</h1>
      <MemeCelebrate />
      <div className="meme-box final-box">
        <p style={{ fontSize: "1.1rem", lineHeight: 1.7 }}>
          Okay one real second (just one, promise):<br />
          You are <span className="tag">hilarious</span> <span className="tag">unhinged</span>{" "}
          <span className="tag">brilliant</span> <span className="tag">chaotic good</span>{" "}
          and I wouldn&apos;t trade you for anything.
        </p>
        <p style={{ marginTop: "0.8rem", color: "var(--yellow)", fontWeight: 700 }}>You&apos;re stuck with me forever. It&apos;s legally binding. 💀</p>
        <p style={{ fontSize: "0.8rem", color: "#666", marginTop: "0.5rem" }}>Made with love and 3am coding energy 🖥️</p>
      </div>
      <button className="btn yellow" style={{ marginTop: "1rem" }} onClick={onRestart}>🔁 Play Again (for the plot)</button>
    </div>
  );
}

function FloatingHearts() {
  const items = useRef<Array<{ left: string; duration: string; delay: string; size: string; emoji: string }> | null>(null);
  if (items.current === null) {
    items.current = Array.from({ length: 24 }, () => ({
      left: Math.random() * 100 + "%",
      duration: 7 + Math.random() * 12 + "s",
      delay: Math.random() * 12 + "s",
      size: 0.8 + Math.random() * 1.6 + "rem",
      emoji: FLOATERS[Math.floor(Math.random() * FLOATERS.length)],
    }));
  }
  return (
    <div className="hearts-bg" aria-hidden>
      {items.current.map((item, i) => (
        <span
          key={i}
          className="heart-float"
          style={{
            left: item.left,
            animationDuration: item.duration,
            animationDelay: item.delay,
            fontSize: item.size,
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
}

function ProgressBar({ n, total }: { n: number; total: number }) {
  return (
    <div className="progress-track">
      <div className="progress-fill" style={{ width: (n / total) * 100 + "%" }} />
      <span className="progress-label">{n}/{total}</span>
    </div>
  );
}

type Screen = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const BG: Record<Screen, string> = {
  1: "radial-gradient(ellipse at 50% 0%,   #3d0020 0%, #1a0010 70%)",
  2: "radial-gradient(ellipse at 50% 100%, #1a0035 0%, #0d000d 70%)",
  3: "radial-gradient(ellipse at 0%   50%, #260010 0%, #0d0005 70%)",
  4: "radial-gradient(ellipse at 100% 0%,  #002035 0%, #00050d 70%)",
  5: "radial-gradient(ellipse at 50% 50%,  #1a1a00 0%, #080800 70%)",
  6: "radial-gradient(ellipse at 50% 50%,  #002020 0%, #000808 70%)",
  7: "radial-gradient(ellipse at 50% 50%,  #3d0010 0%, #1a0008 60%)",
};

export default function App() {
  const [screen, setScreen] = useState<Screen>(1);
  const TOTAL = 7;

  const goTo = (n: Screen): void => {
    spawnBurst();
    spawnBurst();
    setScreen(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    document.body.style.background = BG[screen];
  }, [screen]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: EMBEDDED_CSS }} />
      <FloatingHearts />
      <ProgressBar n={screen} total={TOTAL} />
      <main key={screen} className="screen-wrapper">
        {screen === 1 && <Screen1 onNext={() => goTo(2)} />}
        {screen === 2 && <Screen2 onNext={() => goTo(3)} />}
        {screen === 3 && <Screen3 onNext={() => goTo(4)} />}
        {screen === 4 && <Screen4 onNext={() => goTo(5)} />}
        {screen === 5 && <Screen5 onNext={() => goTo(6)} />}
        {screen === 6 && <Screen6 onNext={() => goTo(7)} />}
        {screen === 7 && <Screen7 onRestart={() => goTo(1)} />}
      </main>
    </>
  );
}
