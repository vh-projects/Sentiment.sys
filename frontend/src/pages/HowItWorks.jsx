// import { useState } from "react";
// import { predictSentiment } from "../api/client.js";

// const STAGES = [
//   {
//     id:    "input",
//     title: "Raw Text Input",
//     color: "#3b82f6",
//     description: "Your review enters the system and gets preprocessed — URLs, HTML tags, and noise are stripped out.",
//   },
//   {
//     id:    "tokenize",
//     title: "Tokenization",
//     color: "#8b5cf6",
//     description: "DeBERTa's SentencePiece tokenizer splits text into subword tokens. Each token maps to an embedding vector.",
//   },
//   {
//     id:    "encode",
//     title: "DeBERTa Encoding",
//     color: "#ec4899",
//     description: "44M parameters process the tokens through 6 transformer layers with disentangled attention — separating content and position signals.",
//   },
//   {
//     id:    "classify",
//     title: "Classification Head",
//     color: "#f97316",
//     description: "A pooling layer followed by a linear classifier maps the encoded representation to 5 sentiment logits.",
//   },
//   {
//     id:    "output",
//     title: "Softmax Output",
//     color: "#22c55e",
//     description: "Logits are converted to probabilities via softmax. The highest probability class is the prediction.",
//   },
// ];

// const LABEL_NAMES  = ["Strongly Negative", "Negative", "Neutral", "Positive", "Strongly Positive"];
// const CLASS_COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#16a34a"];

// const EXAMPLES = [
//   "This product is absolutely amazing, exceeded all my expectations!",
//   "Terrible quality, broke after one day. Complete waste of money.",
//   "It's okay I guess, nothing special but does the job.",
//   "Pretty good overall, minor issues but would recommend.",
//   "Worst purchase of my life. Do not buy this garbage.",
// ];

// export default function HowItWorks() {
//   const [text,        setText]        = useState("");
//   const [activeStage, setActiveStage] = useState(null);
//   const [result,      setResult]      = useState(null);
//   const [loading,     setLoading]     = useState(false);
//   const [error,       setError]       = useState(null);

//   async function runDemo(inputText) {
//     const t = inputText || text;
//     if (!t.trim()) return;

//     setLoading(true);
//     setResult(null);
//     setError(null);

//     // Animate through stages
//     for (let i = 0; i < STAGES.length; i++) {
//       setActiveStage(i);
//       await new Promise(r => setTimeout(r, 600));
//     }

//     try {
//       const res = await predictSentiment(t);
//       setResult(res);
//     } catch (e) {
//       setError(e.message);
//     } finally {
//       setLoading(false);
//       setActiveStage(null);
//     }
//   }

//   return (
//     <div style={{ padding: "2rem", fontFamily: "monospace", background: "#0f0f1a", minHeight: "100vh", color: "#fff" }}>
//       <h1 style={{ fontSize: "1.4rem", marginBottom: "0.25rem" }}>How It Works</h1>
//       <p style={{ color: "#555", fontSize: "0.8rem", marginBottom: "2rem" }}>
//         Interactive walkthrough of the DeBERTa-v3-small sentiment pipeline.
//       </p>

//       {/* Pipeline stages */}
//       <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem", flexWrap: "wrap" }}>
//         {STAGES.map((stage, i) => (
//           <div key={stage.id} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
//             <div style={{
//               background:   activeStage === i ? stage.color : "#1e1e2e",
//               border:       `2px solid ${activeStage === i ? stage.color : "#2a2a3e"}`,
//               borderRadius: "10px",
//               padding:      "0.75rem 1rem",
//               minWidth:     "140px",
//               transition:   "all 0.3s ease",
//               boxShadow:    activeStage === i ? `0 0 20px ${stage.color}44` : "none",
//             }}>
//               <div style={{ fontSize: "0.65rem", color: activeStage === i ? "#fff" : "#555", marginBottom: "0.25rem" }}>
//                 STEP {i + 1}
//               </div>
//               <div style={{ fontSize: "0.8rem", fontWeight: 600, color: activeStage === i ? "#fff" : "#888" }}>
//                 {stage.title}
//               </div>
//             </div>
//             {i < STAGES.length - 1 && (
//               <div style={{ color: activeStage === i ? STAGES[i].color : "#333", fontSize: "1.2rem", transition: "color 0.3s" }}>
//                 →
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Stage description */}
//       <div style={{
//         background:    "#1e1e2e",
//         border:        `1px solid ${activeStage !== null ? STAGES[activeStage].color : "#2a2a3e"}`,
//         borderRadius:  "10px",
//         padding:       "1rem 1.25rem",
//         marginBottom:  "2rem",
//         minHeight:     "3rem",
//         transition:    "border-color 0.3s",
//         fontSize:      "0.82rem",
//         color:         "#ccc",
//         lineHeight:    1.6,
//       }}>
//         {activeStage !== null
//           ? `[${STAGES[activeStage].title}] — ${STAGES[activeStage].description}`
//           : "Run the demo below to see each stage activate in real time."}
//       </div>

//       {/* Input + run */}
//       <div style={{ background: "#1e1e2e", border: "1px solid #2a2a3e", borderRadius: "12px", padding: "1.5rem", marginBottom: "1.5rem" }}>
//         <h2 style={{ fontSize: "0.85rem", color: "#888", letterSpacing: "0.08em", marginBottom: "1rem" }}>
//           TRY IT YOURSELF
//         </h2>

//         <textarea
//           value={text}
//           onChange={e => setText(e.target.value)}
//           placeholder="Type a review or pick an example below..."
//           rows={3}
//           style={{
//             width:        "100%",
//             background:   "#0f0f1a",
//             border:       "1px solid #2a2a3e",
//             borderRadius: "8px",
//             color:        "#fff",
//             padding:      "0.75rem",
//             fontSize:     "0.85rem",
//             fontFamily:   "monospace",
//             resize:       "vertical",
//             marginBottom: "1rem",
//             boxSizing:    "border-box",
//           }}
//         />

//         {/* Example pills */}
//         <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
//           {EXAMPLES.map((ex, i) => (
//             <button
//               key={i}
//               onClick={() => { setText(ex); runDemo(ex); }}
//               style={{
//                 background:   "#0f0f1a",
//                 border:       "1px solid #2a2a3e",
//                 borderRadius: "20px",
//                 color:        "#888",
//                 padding:      "0.3rem 0.75rem",
//                 fontSize:     "0.72rem",
//                 cursor:       "pointer",
//               }}
//             >
//               Example {i + 1}
//             </button>
//           ))}
//         </div>

//         <button
//           onClick={() => runDemo()}
//           disabled={loading || !text.trim()}
//           style={{
//             background:   loading ? "#1a1a2e" : "#2563eb",
//             border:       "none",
//             borderRadius: "8px",
//             color:        "#fff",
//             padding:      "0.6rem 1.5rem",
//             fontSize:     "0.85rem",
//             cursor:       loading ? "not-allowed" : "pointer",
//             fontFamily:   "monospace",
//           }}
//         >
//           {loading ? "Processing..." : "Run Pipeline →"}
//         </button>
//       </div>

//       {/* Result */}
//       {error && (
//         <div style={{ background: "#1a0f0f", border: "1px solid #ef4444", borderRadius: "10px", padding: "1rem", color: "#ef4444", fontSize: "0.8rem" }}>
//           Error: {error}
//         </div>
//       )}

//       {result && (
//         <div style={{ background: "#1e1e2e", border: "1px solid #2a2a3e", borderRadius: "12px", padding: "1.5rem" }}>
//           <h2 style={{ fontSize: "0.85rem", color: "#888", letterSpacing: "0.08em", marginBottom: "1.25rem" }}>
//             PIPELINE OUTPUT
//           </h2>

//           {/* Prediction badge */}
//           <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
//             <div style={{
//               background:   CLASS_COLORS[result.label] + "22",
//               border:       `2px solid ${CLASS_COLORS[result.label]}`,
//               borderRadius: "10px",
//               padding:      "0.6rem 1.25rem",
//               color:        CLASS_COLORS[result.label],
//               fontWeight:   700,
//               fontSize:     "1rem",
//             }}>
//               {result.sentiment}
//             </div>
//             <div style={{ color: "#666", fontSize: "0.8rem" }}>
//               Confidence: <span style={{ color: "#fff", fontWeight: 600 }}>{(result.confidence * 100).toFixed(1)}%</span>
//               {result.flagged && (
//                 <span style={{ marginLeft: "0.5rem", color: "#f97316" }}>⚠ Low confidence</span>
//               )}
//             </div>
//           </div>

//           {/* All class probabilities */}
//           <div>
//             <div style={{ fontSize: "0.75rem", color: "#555", marginBottom: "0.75rem" }}>
//               ALL CLASS PROBABILITIES
//             </div>
//             {LABEL_NAMES.map((name, i) => {
//               const val = result.all_scores?.[name] ?? 0;
//               return (
//                 <div key={name} style={{ marginBottom: "0.6rem" }}>
//                   <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.2rem" }}>
//                     <span style={{ fontSize: "0.78rem", color: result.label === i ? CLASS_COLORS[i] : "#888" }}>
//                       {result.label === i ? `▶ ${name}` : name}
//                     </span>
//                     <span style={{ fontSize: "0.78rem", color: "#fff" }}>
//                       {(val * 100).toFixed(1)}%
//                     </span>
//                   </div>
//                   <div style={{ background: "#0f0f1a", borderRadius: "4px", height: "6px" }}>
//                     <div style={{
//                       width:        `${val * 100}%`,
//                       background:   CLASS_COLORS[i],
//                       borderRadius: "4px",
//                       height:       "6px",
//                       transition:   "width 0.6s ease",
//                     }} />
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


















import { useState } from "react";
import { predictSentiment } from "../api/client";

const LABEL_NAMES  = ["Strongly Negative","Negative","Neutral","Positive","Strongly Positive"];
const LABEL_COLORS = ["#66101f","#855a5c","#8a8e91","#7ab893","#4a7c59"];

const STAGES = [
  { title: "Raw Input",       color: "#b8d4e3", description: "Your text enters the system. URLs, HTML tags, and noise are stripped via regex preprocessing." },
  { title: "Tokenization",    color: "#8a8e91", description: "DeBERTa's SentencePiece tokenizer splits text into subword tokens, each mapped to a 768-dim embedding." },
  { title: "Transformer",     color: "#855a5c", description: "6 transformer layers with disentangled attention process tokens — content and position signals are separated." },
  { title: "Classifier Head", color: "#66101f", description: "A pooled representation passes through a linear layer mapping to 5 sentiment logits." },
  { title: "Softmax Output",  color: "#4a7c59", description: "Logits become probabilities. The highest is the prediction. Below 60% confidence is flagged as uncertain." },
];

const EXAMPLES = [
  "This product is absolutely amazing, exceeded all my expectations!",
  "Terrible quality, broke after one day. Complete waste of money.",
  "It's okay I guess, nothing special but does the job.",
  "Pretty good overall, minor issues but would recommend.",
  "Worst purchase of my life. Do not buy this garbage.",
];

export default function HowItWorks() {
  const [text,        setText]        = useState("");
  const [activeStage, setActiveStage] = useState(null);
  const [result,      setResult]      = useState(null);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState(null);

  async function runDemo(inputText) {
    const t = inputText || text;
    if (!t.trim()) return;
    setLoading(true); setResult(null); setError(null);

    for (let i = 0; i < STAGES.length; i++) {
      setActiveStage(i);
      await new Promise(r => setTimeout(r, 550));
    }

    try {
      const res = await predictSentiment(t);
      setResult(res);
    } catch {
      setError("Cannot reach backend.");
    } finally {
      setLoading(false);
      setActiveStage(null);
    }
  }

  return (
    <main style={{ minHeight: "100vh", padding: "100px 1.5rem 4rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "3rem" }}>
          <p className="anim-up d1" style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "1rem" }}>
            PIPELINE WALKTHROUGH
          </p>
          <h1 className="anim-up d2" style={{
            fontFamily: "var(--font-display)", fontWeight: 900,
            fontSize: "clamp(2rem,5vw,3.5rem)",
            letterSpacing: "-0.04em", lineHeight: 1.05, color: "var(--text-primary)",
          }}>
            How the model<br />
            <span style={{ fontStyle: "italic", color: "var(--accent)" }}>thinks</span>
          </h1>
          <p className="anim-up d3" style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "0.75rem", maxWidth: "520px", lineHeight: 1.7 }}>
            Watch each stage of the DeBERTa-v3-small pipeline activate in real time as your text is processed.
          </p>
        </div>

        {/* Pipeline stages */}
        <div className="glass anim-up d3" style={{ borderRadius: "20px", padding: "1.75rem", marginBottom: "1.5rem" }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "1.5rem" }}>
            PIPELINE STAGES
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
            {STAGES.map((stage, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{
                  background:   activeStage === i ? stage.color : "var(--bg-input)",
                  border:       `2px solid ${activeStage === i ? stage.color : "var(--border-mid)"}`,
                  borderRadius: "12px", padding: "0.75rem 1.1rem",
                  transition:   "all 0.35s cubic-bezier(0.16,1,0.3,1)",
                  boxShadow:    activeStage === i ? `0 0 24px ${stage.color}55` : "none",
                  minWidth:     "110px",
                }}>
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: activeStage === i ? "rgba(238,255,219,0.7)" : "var(--text-muted)", marginBottom: "3px" }}>
                    STEP {i + 1}
                  </p>
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 600, color: activeStage === i ? "#eeffdb" : "var(--text-secondary)" }}>
                    {stage.title}
                  </p>
                </div>
                {i < STAGES.length - 1 && (
                  <span style={{ color: activeStage === i ? STAGES[i].color : "var(--border-strong)", fontSize: "1.1rem", transition: "color 0.3s", fontFamily: "var(--font-mono)" }}>→</span>
                )}
              </div>
            ))}
          </div>

          {/* Stage description */}
          <div style={{
            marginTop: "1.25rem", padding: "1rem 1.25rem",
            background: "var(--bg-input)", borderRadius: "10px",
            border: `1px solid ${activeStage !== null ? STAGES[activeStage].color + "60" : "var(--border)"}`,
            transition: "border-color 0.35s", minHeight: "3.5rem",
            fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-muted)", lineHeight: 1.7,
          }}>
            {activeStage !== null
              ? <><span style={{ color: STAGES[activeStage].color, fontWeight: 600 }}>[{STAGES[activeStage].title}]</span> — {STAGES[activeStage].description}</>
              : "Run the demo below to see each stage activate in real time."
            }
          </div>
        </div>

        {/* Input */}
        <div className="glass-2 anim-up d4" style={{ borderRadius: "20px", padding: "1.75rem", marginBottom: "1.5rem" }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "4px" }}>INTERACTIVE DEMO</p>
          <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: "1.25rem" }}>Try It Yourself</p>

          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Type a review or pick an example…"
            rows={3}
            style={{
              width: "100%", background: "var(--bg-input)", border: "1px solid var(--border-mid)",
              borderRadius: "12px", color: "var(--text-primary)", padding: "1rem",
              fontFamily: "var(--font-body)", fontSize: "0.9rem", lineHeight: 1.7,
              resize: "vertical", outline: "none", marginBottom: "1rem", boxSizing: "border-box",
              transition: "border-color 0.25s",
            }}
            onFocus={e => { e.target.style.borderColor = "var(--border-strong)"; }}
            onBlur={e => { e.target.style.borderColor = "var(--border-mid)"; }}
          />

          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "1rem" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", alignSelf: "center", marginRight: "4px" }}>EXAMPLES:</span>
            {EXAMPLES.map((ex, i) => (
              <button key={i} onClick={() => { setText(ex); runDemo(ex); }} style={{
                padding: "0.3rem 0.8rem", borderRadius: "20px",
                border: "1px solid var(--border-mid)", background: "transparent",
                color: "var(--text-muted)", cursor: "pointer",
                fontFamily: "var(--font-mono)", fontSize: "0.65rem", transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "var(--accent-light)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-mid)"; e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent"; }}
              >
                Example {i + 1}
              </button>
            ))}
          </div>

          <button onClick={() => runDemo()} disabled={loading || !text.trim()} style={{
            padding: "0.75rem 1.75rem", borderRadius: "12px", border: "none",
            background: loading || !text.trim()
              ? "var(--border)"
              : "linear-gradient(135deg, var(--night-bordeaux) 0%, var(--smoky-rose) 100%)",
            color: loading || !text.trim() ? "var(--text-muted)" : "#eeffdb",
            fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.9rem",
            cursor: loading || !text.trim() ? "not-allowed" : "pointer",
            transition: "all 0.3s", display: "flex", alignItems: "center", gap: "8px",
          }}
            onMouseEnter={e => { if (!loading && text.trim()) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(102,16,31,0.3)"; }}}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            {loading && <span style={{ width: "14px", height: "14px", border: "2px solid rgba(238,255,219,0.3)", borderTopColor: "#eeffdb", borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block" }} />}
            {loading ? "Processing pipeline…" : "Run Pipeline →"}
          </button>

          {error && <p style={{ marginTop: "0.75rem", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--negative)" }}>⚠ {error}</p>}
        </div>

        {/* Result */}
        {result && (
          <div className="glass anim-up" style={{ borderRadius: "20px", padding: "1.75rem", borderTop: `3px solid ${LABEL_COLORS[result.label]}` }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "4px" }}>PIPELINE OUTPUT</p>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: "1.5rem" }}>Result</p>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.75rem", flexWrap: "wrap" }}>
              <div style={{
                background: LABEL_COLORS[result.label] + "18",
                border: `2px solid ${LABEL_COLORS[result.label]}`,
                borderRadius: "12px", padding: "0.6rem 1.25rem",
                color: LABEL_COLORS[result.label],
                fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem",
              }}>
                {result.sentiment}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                Confidence: <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{(result.confidence * 100).toFixed(1)}%</span>
                {result.flagged && <span style={{ marginLeft: "0.75rem", color: "#8a8e91" }}>⚠ low confidence</span>}
              </div>
            </div>

            {LABEL_NAMES.map((name, i) => {
              const val = result.all_scores?.[name] ?? 0;
              return (
                <div key={name} style={{ marginBottom: "0.65rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: result.label === i ? LABEL_COLORS[i] : "var(--text-muted)", fontWeight: result.label === i ? 600 : 400 }}>
                      {result.label === i ? `▶ ${name}` : name}
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-primary)" }}>{(val * 100).toFixed(1)}%</span>
                  </div>
                  <div style={{ background: "var(--border)", borderRadius: "4px", height: "6px", overflow: "hidden" }}>
                    <div style={{ width: `${val * 100}%`, background: LABEL_COLORS[i], borderRadius: "4px", height: "6px", transition: "width 0.8s cubic-bezier(0.16,1,0.3,1)" }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}