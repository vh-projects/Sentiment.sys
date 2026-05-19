// // Analyer.jsx

// import { useState, useRef } from "react";
// import { predictSentiment, explainSentiment } from "../api/client";
// import SentimentResult from "../components/SentimentResult";
// import SentimentExplanation from "../components/SentimentExplanation";

// const EXAMPLES = [
//   { tag: "Positive", text: "Absolutely exceeded my expectations. Best purchase this year — fast shipping, flawless quality." },
//   { tag: "Negative", text: "Broke after two days. Customer support was useless. Complete waste of money, avoid at all costs." },
//   { tag: "Mixed",    text: "Decent enough for the price. Nothing spectacular but gets the job done. Shipping was slow though." },
//   { tag: "Strong",   text: "Life changing. I recommend this to every single person I know. Five stars without any hesitation." },
// ];

// export default function Analyzer() {
//   const [review, setReview]       = useState("");
//   const [result, setResult]       = useState(null);
//   const [explanation, setExplanation] = useState(null);
//   const [loading, setLoading]     = useState(false);
//   const [error, setError]         = useState(null);
//   const [history, setHistory]     = useState([]);
//   const textareaRef = useRef(null);

//   async function handleAnalyze() {
//     if (!review.trim() || loading) return;
//     setLoading(true); setError(null); setResult(null); setExplanation(null);
//     try {
//       const data = await predictSentiment(review);
//       setResult(data);
      
//       const explanationData = await explainSentiment(review);
//       setExplanation(explanationData.explanation);
      
//       setHistory(h => [{
//         preview: review.slice(0, 55) + (review.length > 55 ? "…" : ""),
//         ...data
//       }, ...h].slice(0, 6));
//     } catch {
//       setError("Cannot reach backend — is uvicorn running on port 8000?");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main style={{ minHeight: "100vh", padding: "100px 1.5rem 4rem" }}>
//       <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

//         {/* Editorial hero */}
//         <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "2rem", alignItems: "end", marginBottom: "3rem" }}>
//           <div>
//             <div className="anim-up d1" style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "1.25rem" }}>
//               <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent)", animation: "pulse 2.5s ease infinite" }} />
//               <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.2em" }}>
//                 DISTILBERT MODEL ACTIVE
//               </span>
//             </div>

//             <h1 className="anim-up d2" style={{
//               fontFamily: "var(--font-display)", fontWeight: 900,
//               fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
//               letterSpacing: "-0.04em", lineHeight: 1.0,
//               color: "var(--text-primary)",
//             }}>
//               What does<br />
//               your text<br />
//               <span style={{ color: "var(--accent)", fontStyle: "italic" }}>feel like?</span>
//             </h1>
//           </div>

//           <div className="anim-left d3" style={{
//             display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px",
//             paddingBottom: "8px",
//           }}>
//             <div style={{ width: "1px", height: "60px", background: "var(--border-mid)", marginBottom: "8px" }} />
//             <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", textAlign: "right", lineHeight: 1.8, letterSpacing: "0.05em" }}>
//               DistilBERT Fine-tuned<br />
//               SHAP Explainability<br />
//               Drift Detection<br />
//               MLflow Tracking
//             </p>
//           </div>
//         </div>

//         {/* Top row — Input + Sidebar */}
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "1.5rem", alignItems: "start", marginBottom: "1.5rem" }}>

//           {/* Input card */}
//           <div className={`glass-2 anim-up d3`} style={{ borderRadius: "24px", padding: "2rem" }}>
//             <textarea
//               ref={textareaRef}
//               value={review}
//               onChange={e => setReview(e.target.value)}
//               onKeyDown={e => { if ((e.metaKey || e.ctrlKey) && e.key === "Enter") handleAnalyze(); }}
//               placeholder="Paste a product review, feedback, or any text…"
//               rows={7}
//               style={{
//                 width: "100%", resize: "vertical",
//                 padding: "1.25rem",
//                 background: "var(--bg-input)",
//                 border: "1px solid var(--border-mid)",
//                 borderRadius: "16px",
//                 color: "var(--text-primary)",
//                 fontFamily: "var(--font-body)", fontSize: "0.95rem", lineHeight: 1.75,
//                 outline: "none", transition: "border-color 0.25s, box-shadow 0.25s",
//               }}
//               onFocus={e => { e.target.style.borderColor = "var(--border-strong)"; e.target.style.boxShadow = "0 0 0 3px var(--accent-light)"; }}
//               onBlur={e => { e.target.style.borderColor = "var(--border-mid)"; e.target.style.boxShadow = "none"; }}
//             />

//             {/* Example chips */}
//             <div style={{ marginTop: "1rem", display: "flex", flexWrap: "wrap", gap: "6px" }}>
//               <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.1em", alignSelf: "center", marginRight: "4px" }}>
//                 TRY:
//               </span>
//               {EXAMPLES.map((ex, i) => (
//                 <button key={i} onClick={() => { setReview(ex.text); setResult(null); setExplanation(null); }} style={{
//                   padding: "0.3rem 0.8rem", borderRadius: "20px",
//                   border: "1px solid var(--border-mid)", background: "transparent",
//                   color: "var(--text-muted)", cursor: "pointer",
//                   fontFamily: "var(--font-mono)", fontSize: "0.65rem",
//                   transition: "all 0.2s",
//                 }}
//                   onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "var(--accent-light)"; }}
//                   onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-mid)"; e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent"; }}
//                 >
//                   {ex.tag}
//                 </button>
//               ))}
//               <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", alignSelf: "center" }}>
//                 {review.length}
//               </span>
//             </div>

//             {/* CTA */}
//             <button
//               onClick={handleAnalyze}
//               disabled={loading || !review.trim()}
//               style={{
//                 marginTop: "1.25rem", width: "100%",
//                 padding: "1rem 1.5rem", borderRadius: "14px", border: "none",
//                 cursor: review.trim() && !loading ? "pointer" : "not-allowed",
//                 background: review.trim() && !loading
//                   ? "linear-gradient(135deg, var(--pine,#426b69) 0%, var(--slate,#2a4849) 100%)"
//                   : "var(--border)",
//                 color: review.trim() && !loading ? "#e8ede0" : "var(--text-muted)",
//                 fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.95rem",
//                 letterSpacing: "-0.01em", transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
//                 transform: "translateY(0)", boxShadow: "none",
//               }}
//               onMouseEnter={e => {
//                 if (review.trim() && !loading) {
//                   e.currentTarget.style.transform = "translateY(-2px)";
//                   e.currentTarget.style.boxShadow = "0 8px 24px rgba(34,46,80,0.25)";
//                 }
//               }}
//               onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
//             >
//               {loading ? (
//                 <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
//                   <span style={{ width: "14px", height: "14px", border: "2px solid rgba(232,237,224,0.3)", borderTopColor: "#e8ede0", borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block" }} />
//                   Analyzing…
//                 </span>
//               ) : "Analyze Sentiment →"}
//             </button>

//             {error && (
//               <p style={{ marginTop: "0.75rem", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--negative)" }}>
//                 ⚠ {error}
//               </p>
//             )}
//           </div>

//           {/* Sidebar */}
//           <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
//             {/* Live indicator */}
//             <div className="glass anim-up d4" style={{ borderRadius: "16px", padding: "1.25rem" }}>
//               <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "12px" }}>
//                 SYSTEM
//               </p>
//               <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
//                 {[
//                   { label: "Model", val: "DistilBERT" },
//                   { label: "Status", val: "Active" },
//                   { label: "Hint", val: "⌘ + Enter" },
//                 ].map(({ label, val }) => (
//                   <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                     <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)" }}>{label}</span>
//                     <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-secondary)", fontWeight: 500 }}>{val}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Recent predictions */}
//             <div className="glass anim-up d5" style={{ borderRadius: "16px", padding: "1.25rem" }}>
//               <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "12px" }}>
//                 RECENT
//               </p>
//               {history.length === 0 ? (
//                 <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
//                   Your predictions will appear here
//                 </p>
//               ) : (
//                 <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
//                   {history.map((h, i) => (
//                     <div key={i} style={{
//                       padding: "0.6rem 0.75rem", borderRadius: "10px",
//                       background: "var(--accent-light)", border: "1px solid var(--border)",
//                       animation: i === 0 ? "scaleIn 0.35s cubic-bezier(0.16,1,0.3,1)" : "none",
//                     }}>
//                       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
//                         <span style={{
//                           fontFamily: "var(--font-mono)", fontSize: "0.62rem",
//                           color: h.sentiment === "Positive" ? "var(--positive)" : "var(--negative)",
//                           fontWeight: 500,
//                         }}>
//                           {h.sentiment} · {Math.round(h.confidence * 100)}%
//                         </span>
//                       </div>
//                       <p style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", color: "var(--text-muted)", lineHeight: 1.4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
//                         {h.preview}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Results section — Full width below */}
//         {(result || explanation) && (
//           <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
//             {result && <SentimentResult result={result} />}
//             {explanation && <SentimentExplanation explanation={explanation} />}
//           </div>
//         )}

//       </div>
//     </main>
//   );
// }














// Analyzer.jsx

import { useState, useRef } from "react";
import { predictSentiment, explainSentiment } from "../api/client";

const LABEL_NAMES  = ["Strongly Negative","Negative","Neutral","Positive","Strongly Positive"];
const LABEL_COLORS = ["#66101f","#855a5c","#8a8e91","#7ab893","#4a7c59"];

const EXAMPLES = [
  { tag: "Strong +", text: "Absolutely exceeded my expectations. Best purchase this year — fast shipping, flawless quality." },
  { tag: "Strong −", text: "Broke after two days. Customer support was useless. Complete waste of money, avoid at all costs." },
  { tag: "Neutral",  text: "Decent enough for the price. Nothing spectacular but gets the job done. Shipping was slow though." },
  { tag: "Mild +",   text: "Pretty good overall, a few minor issues but I would still recommend it to a friend." },
];

export default function Analyzer() {
  const [review,      setReview]      = useState("");
  const [result,      setResult]      = useState(null);
  const [explanation, setExplanation] = useState(null);
  const [loading,     setLoading]     = useState(false);
  const [exLoading,   setExLoading]   = useState(false);
  const [error,       setError]       = useState(null);
  const [history,     setHistory]     = useState([]);
  const textareaRef = useRef(null);

  async function handleAnalyze() {
    if (!review.trim() || loading) return;
    setLoading(true); setError(null); setResult(null); setExplanation(null);
    try {
      const data = await predictSentiment(review);
      setResult(data);
      setHistory(h => [{ preview: review.slice(0,55) + (review.length > 55 ? "…" : ""), ...data }, ...h].slice(0,6));
    } catch {
      setError("Cannot reach backend — is uvicorn running on port 8000?");
    } finally {
      setLoading(false);
    }
  }

  async function handleExplain() {
    if (!review.trim() || exLoading) return;
    setExLoading(true);
    try {
      const data = await explainSentiment(review);
      setExplanation(data);
    } catch {
      setError("Explanation failed.");
    } finally {
      setExLoading(false);
    }
  }

  const activeColor = result ? LABEL_COLORS[result.label] : "var(--accent)";

  return (
    <main style={{ minHeight: "100vh", padding: "100px 1.5rem 4rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Hero */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "2rem", alignItems: "end", marginBottom: "3rem" }}>
          <div>
            <div className="anim-up d1" style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "1.25rem" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent)", animation: "pulse 2.5s ease infinite" }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.2em" }}>
                DEBERTA-V3-SMALL · 5-CLASS
              </span>
            </div>
            <h1 className="anim-up d2" style={{
              fontFamily: "var(--font-display)", fontWeight: 900,
              fontSize: "clamp(2.5rem,6vw,4.5rem)",
              letterSpacing: "-0.04em", lineHeight: 1.0,
              color: "var(--text-primary)",
            }}>
              What does<br />your text<br />
              <span style={{ color: "var(--accent)", fontStyle: "italic" }}>feel like?</span>
            </h1>
          </div>
          <div className="anim-left d3" style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px", paddingBottom: "8px" }}>
            <div style={{ width: "1px", height: "60px", background: "var(--border-mid)", marginBottom: "8px" }} />
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", textAlign: "right", lineHeight: 1.8, letterSpacing: "0.05em" }}>
              DeBERTa-v3-small<br />Gradient Saliency<br />5-Class Sentiment<br />MLflow Tracked
            </p>
          </div>
        </div>

        {/* Input + sidebar */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "1.5rem", alignItems: "start", marginBottom: "1.5rem" }}>

          {/* Input card */}
          <div className="glass-2 anim-up d3" style={{ borderRadius: "24px", padding: "2rem" }}>
            <textarea
              ref={textareaRef}
              value={review}
              onChange={e => setReview(e.target.value)}
              onKeyDown={e => { if ((e.metaKey || e.ctrlKey) && e.key === "Enter") handleAnalyze(); }}
              placeholder="Paste a product review, feedback, or any text…"
              rows={7}
              style={{
                width: "100%", resize: "vertical", padding: "1.25rem",
                background: "var(--bg-input)", border: "1px solid var(--border-mid)",
                borderRadius: "16px", color: "var(--text-primary)",
                fontFamily: "var(--font-body)", fontSize: "0.95rem", lineHeight: 1.75,
                outline: "none", transition: "border-color 0.25s, box-shadow 0.25s",
              }}
              onFocus={e => { e.target.style.borderColor = "var(--border-strong)"; e.target.style.boxShadow = "0 0 0 3px var(--accent-light)"; }}
              onBlur={e => { e.target.style.borderColor = "var(--border-mid)"; e.target.style.boxShadow = "none"; }}
            />

            {/* Example chips */}
            <div style={{ marginTop: "1rem", display: "flex", flexWrap: "wrap", gap: "6px" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.1em", alignSelf: "center", marginRight: "4px" }}>TRY:</span>
              {EXAMPLES.map((ex, i) => (
                <button key={i} onClick={() => { setReview(ex.text); setResult(null); setExplanation(null); }} style={{
                  padding: "0.3rem 0.8rem", borderRadius: "20px",
                  border: "1px solid var(--border-mid)", background: "transparent",
                  color: "var(--text-muted)", cursor: "pointer",
                  fontFamily: "var(--font-mono)", fontSize: "0.65rem", transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "var(--accent-light)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-mid)"; e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent"; }}
                >
                  {ex.tag}
                </button>
              ))}
              <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", alignSelf: "center" }}>{review.length}</span>
            </div>

            {/* Analyze button */}
            <button onClick={handleAnalyze} disabled={loading || !review.trim()} style={{
              marginTop: "1.25rem", width: "100%", padding: "1rem 1.5rem",
              borderRadius: "14px", border: "none",
              cursor: review.trim() && !loading ? "pointer" : "not-allowed",
              background: review.trim() && !loading
                ? "linear-gradient(135deg, var(--night-bordeaux) 0%, var(--smoky-rose) 100%)"
                : "var(--border)",
              color: review.trim() && !loading ? "#eeffdb" : "var(--text-muted)",
              fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.95rem",
              letterSpacing: "-0.01em", transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
            }}
              onMouseEnter={e => { if (review.trim() && !loading) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(102,16,31,0.3)"; }}}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                  <span style={{ width: "14px", height: "14px", border: "2px solid rgba(238,255,219,0.3)", borderTopColor: "#eeffdb", borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block" }} />
                  Analyzing…
                </span>
              ) : "Analyze Sentiment →"}
            </button>

            {error && <p style={{ marginTop: "0.75rem", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--negative)" }}>⚠ {error}</p>}
          </div>

          {/* Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div className="glass anim-up d4" style={{ borderRadius: "16px", padding: "1.25rem" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "12px" }}>SYSTEM</p>
              {[
                { label: "Model",  val: "DeBERTa-v3-small" },
                { label: "Labels", val: "5 classes" },
                { label: "Hint",   val: "⌘ + Enter" },
              ].map(({ label, val }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)" }}>{label}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-secondary)", fontWeight: 500 }}>{val}</span>
                </div>
              ))}
            </div>

            <div className="glass anim-up d5" style={{ borderRadius: "16px", padding: "1.25rem" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "12px" }}>RECENT</p>
              {history.length === 0 ? (
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)", lineHeight: 1.6 }}>Your predictions will appear here</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {history.map((h, i) => (
                    <div key={i} style={{
                      padding: "0.6rem 0.75rem", borderRadius: "10px",
                      background: "var(--accent-light)", border: "1px solid var(--border)",
                      animation: i === 0 ? "scaleIn 0.35s cubic-bezier(0.16,1,0.3,1)" : "none",
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: LABEL_COLORS[h.label], fontWeight: 500 }}>
                          {h.sentiment} · {Math.round(h.confidence * 100)}%
                        </span>
                        {h.flagged && <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "#8a8e91" }}>⚠ low conf</span>}
                      </div>
                      <p style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", color: "var(--text-muted)", lineHeight: 1.4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {h.preview}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

            {/* Prediction card */}
            <div className="glass anim-up" style={{ borderRadius: "20px", padding: "1.75rem", borderTop: `3px solid ${activeColor}` }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "4px" }}>PREDICTION</p>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: "1.5rem" }}>Sentiment Analysis Result</p>

              {/* Badge + confidence */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.75rem", flexWrap: "wrap" }}>
                <div style={{
                  background: activeColor + "18", border: `2px solid ${activeColor}`,
                  borderRadius: "12px", padding: "0.6rem 1.25rem",
                  color: activeColor, fontFamily: "var(--font-display)",
                  fontWeight: 700, fontSize: "1.1rem",
                }}>
                  {result.sentiment}
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  Confidence: <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{(result.confidence * 100).toFixed(1)}%</span>
                  {result.flagged && <span style={{ marginLeft: "0.75rem", color: "var(--grey-olive)" }}>⚠ boundary case</span>}
                </div>
              </div>

              {/* All class scores */}
              <div>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.12em", marginBottom: "0.75rem" }}>ALL CLASS PROBABILITIES</p>
                {LABEL_NAMES.map((name, i) => {
                  const val = result.all_scores?.[name] ?? 0;
                  return (
                    <div key={name} style={{ marginBottom: "0.65rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: result.label === i ? LABEL_COLORS[i] : "var(--text-muted)", fontWeight: result.label === i ? 600 : 400 }}>
                          {result.label === i ? `▶ ${name}` : name}
                        </span>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-primary)" }}>
                          {(val * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div style={{ background: "var(--border)", borderRadius: "4px", height: "6px", overflow: "hidden" }}>
                        <div style={{ width: `${val * 100}%`, background: LABEL_COLORS[i], borderRadius: "4px", height: "6px", transition: "width 0.8s cubic-bezier(0.16,1,0.3,1)" }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Explain button */}
              <button onClick={handleExplain} disabled={exLoading} style={{
                marginTop: "1.5rem", padding: "0.65rem 1.5rem",
                borderRadius: "10px", border: `1px solid ${activeColor}40`,
                background: activeColor + "12", color: activeColor,
                fontFamily: "var(--font-mono)", fontSize: "0.78rem",
                cursor: exLoading ? "not-allowed" : "pointer", transition: "all 0.25s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = activeColor + "22"; }}
                onMouseLeave={e => { e.currentTarget.style.background = activeColor + "12"; }}
              >
                {exLoading ? "Generating explanation…" : "Explain this prediction →"}
              </button>
            </div>

            {/* Explanation card */}
            {explanation && (
              <div className="glass anim-up" style={{ borderRadius: "20px", padding: "1.75rem", borderTop: `3px solid ${activeColor}` }}>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "4px" }}>EXPLANATION</p>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: "1.25rem" }}>Word Importance</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {explanation.explanation.map(({ word, impact }, i) => (
                    <span key={i} style={{
                      padding: "0.25rem 0.6rem", borderRadius: "6px",
                      background: `${activeColor}${Math.round(10 + impact * 35).toString(16).padStart(2,"0")}`,
                      border: `1px solid ${activeColor}${Math.round(impact * 80).toString(16).padStart(2,"0")}`,
                      fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-primary)",
                    }}>
                      {word}
                      <span style={{ color: "var(--text-muted)", marginLeft: "4px", fontSize: "0.65rem" }}>{impact.toFixed(2)}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}