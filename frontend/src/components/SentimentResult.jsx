// export default function SentimentResult({ result }) {
//   const isPositive = result.sentiment === "Positive";
//   const color = isPositive ? "var(--positive)" : "var(--negative)";
//   const dimColor = isPositive ? "var(--positive-dim)" : "var(--negative-dim)";
//   const pct = Math.round(result.confidence * 100);

//   return (
//     <div style={{
//       marginTop: "2rem",
//       border: `1px solid ${color}`,
//       borderRadius: "8px",
//       padding: "1.5rem 2rem",
//       background: dimColor,
//       animation: "fadeSlideIn 0.4s ease forwards",
//     }}>
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
//         <div>
//           <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-secondary)", marginBottom: "0.4rem", letterSpacing: "0.1em" }}>
//             PREDICTION
//           </p>
//           <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "2rem", color, letterSpacing: "-0.03em" }}>
//             {result.sentiment}
//           </p>
//         </div>

//         <div style={{ textAlign: "right" }}>
//           <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-secondary)", marginBottom: "0.4rem", letterSpacing: "0.1em" }}>
//             CONFIDENCE
//           </p>
//           <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "2rem", color, letterSpacing: "-0.03em" }}>
//             {pct}%
//           </p>
//         </div>
//       </div>

//       {/* Confidence bar */}
//       <div style={{ marginTop: "1.25rem", height: "4px", background: "var(--border)", borderRadius: "2px", overflow: "hidden" }}>
//         <div style={{
//           height: "100%", width: `${pct}%`,
//           background: color, borderRadius: "2px",
//           transition: "width 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
//         }} />
//       </div>

//       <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", marginTop: "0.75rem" }}>
//         {result.timestamp}
//       </p>
//     </div>
//   );
// }

















// // export default function SentimentResult({ result }) {
// //   const isPos = result.sentiment === "Positive";
// //   const themeColor = isPos ? "#4ade80" : "#f87171"; // Keep slight semantic colors for UX

// //   return (
// //     <div className="glass-card" style={{ 
// //       marginTop: "2rem", padding: "2.5rem", textAlign: "center",
// //       animation: "fadeSlideIn 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards" 
// //     }}>
// //       <p style={{ textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: "0.2em", color: "var(--text-sub)", marginBottom: "0.5rem" }}>
// //         Result Detected
// //       </p>
      
// //       <h2 style={{ fontSize: "3rem", color: themeColor, marginBottom: "1rem" }}>
// //         {result.sentiment}
// //       </h2>

// //       <div style={{ width: "100%", maxWidth: "300px", margin: "0 auto" }}>
// //         <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem", fontSize: "0.9rem" }}>
// //           <span>Confidence</span>
// //           <span>{Math.round(result.confidence * 100)}%</span>
// //         </div>
// //         <div style={{ height: "8px", background: "rgba(0,0,0,0.05)", borderRadius: "10px", overflow: "hidden" }}>
// //           <div style={{ 
// //             height: "100%", width: `${result.confidence * 100}%`, 
// //             background: `linear-gradient(90deg, var(--accent), ${themeColor})`,
// //             borderRadius: "10px"
// //           }} />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }









import { useEffect, useRef } from "react";

export default function SentimentResult({ result }) {
  const isPos = result.sentiment === "Positive";
  const pct = Math.round(result.confidence * 100);
  const barRef = useRef(null);

  useEffect(() => {
    if (!barRef.current) return;
    setTimeout(() => {
      if (barRef.current) barRef.current.style.width = `${pct}%`;
    }, 100);
  }, [pct]);

  return (
    <div className="anim-scale" style={{
      marginTop: "1.75rem", borderRadius: "20px", overflow: "hidden",
      border: `1px solid ${isPos ? "var(--positive-border)" : "var(--negative-border)"}`,
      background: isPos ? "var(--positive-bg)" : "var(--negative-bg)",
    }}>
      {/* Top accent bar */}
      <div style={{
        height: "4px",
        background: isPos
          ? "linear-gradient(90deg, var(--olive-2,#8bb174), var(--olive,#b5ca8d))"
          : "linear-gradient(90deg, #7a3e3e, #b56060)",
      }} />

      <div style={{ padding: "1.5rem 1.75rem" }}>
        {/* Main row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "8px" }}>
              VERDICT
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{
                width: "12px", height: "12px", borderRadius: "50%",
                background: isPos ? "var(--positive)" : "var(--negative)",
                boxShadow: `0 0 0 4px ${isPos ? "var(--positive-bg)" : "var(--negative-bg)"}`,
                flexShrink: 0,
              }} />
              <span style={{
                fontFamily: "var(--font-display)", fontWeight: 700, fontStyle: "italic",
                fontSize: "2.2rem", letterSpacing: "-0.03em",
                color: isPos ? "var(--positive)" : "var(--negative)",
              }}>
                {result.sentiment}
              </span>
            </div>
          </div>

          {/* Big percentage */}
          <div style={{ textAlign: "right" }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "8px" }}>
              CONFIDENCE
            </p>
            <span style={{
              fontFamily: "var(--font-display)", fontWeight: 900,
              fontSize: "3rem", letterSpacing: "-0.05em", lineHeight: 1,
              color: isPos ? "var(--positive)" : "var(--negative)",
            }}>
              {pct}<span style={{ fontSize: "1.5rem", fontWeight: 700 }}>%</span>
            </span>
          </div>
        </div>

        {/* Confidence bar */}
        <div style={{ marginTop: "1.5rem" }}>
          <div style={{ height: "6px", background: "var(--border)", borderRadius: "3px", overflow: "hidden" }}>
            <div ref={barRef} style={{
              height: "100%", width: "0%", borderRadius: "3px",
              background: isPos
                ? "linear-gradient(90deg, #8bb174, #b5ca8d)"
                : "linear-gradient(90deg, #7a3e3e, #b56060)",
              transition: "width 1.2s cubic-bezier(0.16,1,0.3,1)",
            }} />
          </div>
        </div>

        <p style={{ marginTop: "0.75rem", fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)" }}>
          {result.timestamp}
        </p>
      </div>
    </div>
  );
}