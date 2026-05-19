// Dashboard.jsx

// import { useEffect, useState } from "react";
// import { getMetrics } from "../api/client";
// import DriftChart from "../components/DriftChart";
// import RetrainTable from "../components/RetrainTable";
// import StatCard from "../components/StatCard";
// import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// export default function Dashboard() {
//   const [metrics, setMetrics] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError]     = useState(null);

//   useEffect(() => {
//     getMetrics()
//       .then(setMetrics)
//       .catch(() => setError("Cannot reach backend."))
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) return (
//     <div style={{ height: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
//       <div style={{ textAlign: "center" }}>
//         <div style={{ width: "28px", height: "28px", border: "2px solid var(--border-mid)", borderTopColor: "var(--accent)", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 1rem" }} />
//         <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>Loading metrics</p>
//       </div>
//     </div>
//   );

//   if (error) return (
//     <div style={{ height: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
//       <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--negative)" }}>⚠ {error}</p>
//     </div>
//   );

//   const { best_model, drift_log, retrain_log } = metrics;
//   const lastDrift     = drift_log?.at(-1);
//   const totalRetrains = retrain_log?.length ?? 0;
//   const promotions    = retrain_log?.filter(r => r.promoted).length ?? 0;
//   const driftsFound   = drift_log?.filter(d => d.drift_detected).length ?? 0;

//   const pieData = [
//     { name: "Promoted", value: promotions },
//     { name: "Rejected", value: Math.max(0, totalRetrains - promotions) },
//   ];

//   return (
//     <main style={{ minHeight: "100vh", padding: "100px 1.5rem 4rem" }}>
//       <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

//         {/* Header */}
//         <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "end", marginBottom: "3rem", gap: "2rem" }}>
//           <div>
//             <p className="anim-up d1" style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "1rem" }}>
//               PIPELINE OVERVIEW
//             </p>
//             <h1 className="anim-up d2" style={{
//               fontFamily: "var(--font-display)", fontWeight: 900,
//               fontSize: "clamp(2rem,5vw,3.5rem)",
//               letterSpacing: "-0.04em", lineHeight: 1.05,
//               color: "var(--text-primary)",
//             }}>
//               Model Health &<br />
//               <span style={{ fontStyle: "italic", color: "var(--accent)" }}>Pipeline Status</span>
//             </h1>
//           </div>
//           <div className="anim-left d3" style={{ paddingBottom: "8px", textAlign: "right" }}>
//             <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", lineHeight: 2, letterSpacing: "0.05em" }}>
//               Experiment Tracking<br />
//               Drift Monitoring<br />
//               Auto Promotion
//             </p>
//           </div>
//         </div>

//         {/* Stat cards */}
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
//           <StatCard label="BEST ACCURACY" value={best_model ? `${(best_model.accuracy * 100).toFixed(2)}%` : "—"} sub={best_model ? `F1 score ${(best_model.f1_score * 100).toFixed(2)}%` : null} highlight delay="0ms" />
//           <StatCard label="TOTAL RETRAINS" value={totalRetrains} sub={`${promotions} model${promotions !== 1 ? "s" : ""} promoted`} delay="80ms" />
//           <StatCard label="DRIFTS CAUGHT" value={driftsFound} sub={`of ${drift_log?.length ?? 0} total checks`} delay="160ms" />
//           <StatCard label="MODEL STATUS" value={lastDrift ? (lastDrift.drift_detected ? "Drifting" : "Stable") : "—"} sub={lastDrift?.timestamp ?? "No checks yet"} delay="240ms" />
//         </div>

//         {/* Charts row */}
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: "1rem", marginBottom: "1.5rem" }}>

//           {/* Area chart */}
//           <div className="glass anim-up d4" style={{ borderRadius: "20px", padding: "1.75rem" }}>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
//               <div>
//                 <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em" }}>
//                   ACCURACY TREND
//                 </p>
//                 <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginTop: "4px" }}>
//                   Drift Monitoring
//                 </p>
//               </div>
//               <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//                 <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                   <div style={{ width: "16px", height: "2px", background: "var(--positive)", borderRadius: "1px" }} />
//                   <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)" }}>Accuracy</span>
//                 </div>
//                 <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                   <div style={{ width: "16px", height: "2px", background: "var(--negative)", borderRadius: "1px", backgroundImage: "repeating-linear-gradient(90deg, var(--negative) 0 5px, transparent 5px 8px)" }} />
//                   <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)" }}>Threshold</span>
//                 </div>
//               </div>
//             </div>
//             <DriftChart driftLog={drift_log} />
//           </div>

//           {/* Donut */}
//           <div className="glass anim-up d5" style={{ borderRadius: "20px", padding: "1.75rem" }}>
//             <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "4px" }}>
//               OUTCOMES
//             </p>
//             <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: "1rem" }}>
//               Retrain Results
//             </p>
//             {totalRetrains > 0 ? (
//               <>
//                 <ResponsiveContainer width="100%" height={140}>
//                   <PieChart>
//                     <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={4} dataKey="value" startAngle={90} endAngle={450}>
//                       <Cell fill="#8bb174" />
//                       <Cell fill="#7a3e3e" />
//                     </Pie>
//                     <Tooltip
//                       contentStyle={{
//                         background: "var(--bg-glass-2)", border: "1px solid var(--border-strong)",
//                         borderRadius: "10px", fontFamily: "var(--font-mono)", fontSize: "0.72rem",
//                         backdropFilter: "blur(12px)",
//                       }}
//                     />
//                   </PieChart>
//                 </ResponsiveContainer>
//                 <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "0.75rem" }}>
//                   {[
//                     { label: "Promoted", color: "#8bb174", val: promotions },
//                     { label: "Rejected", color: "#7a3e3e", val: totalRetrains - promotions },
//                   ].map(l => (
//                     <div key={l.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                       <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//                         <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: l.color, flexShrink: 0 }} />
//                         <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)" }}>{l.label}</span>
//                       </div>
//                       <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)" }}>{l.val}</span>
//                     </div>
//                   ))}
//                 </div>
//               </>
//             ) : (
//               <div style={{ padding: "2rem 0", textAlign: "center", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)" }}>
//                 No retrain data yet
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Retrain history table */}
//         <div className="glass anim-up d6" style={{ borderRadius: "20px", padding: "1.75rem" }}>
//           <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
//             <div>
//               <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em" }}>
//                 HISTORY
//               </p>
//               <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginTop: "4px" }}>
//                 Retraining Log
//               </p>
//             </div>
//             <span style={{
//               fontFamily: "var(--font-mono)", fontSize: "0.65rem",
//               padding: "0.3rem 0.75rem", borderRadius: "20px",
//               background: "var(--accent-light)", color: "var(--accent)",
//               border: "1px solid var(--border-strong)",
//             }}>
//               {totalRetrains} events
//             </span>
//           </div>
//           <RetrainTable retrainLog={retrain_log} />
//         </div>
//       </div>
//     </main>
//   );
// }














import { useEffect, useState } from "react";
import { getMetrics, getHealth } from "../api/client";
import StatCard from "../components/StatCard";

const LABEL_NAMES  = ["Strongly Negative","Negative","Neutral","Positive","Strongly Positive"];
const LABEL_COLORS = ["#66101f","#855a5c","#8a8e91","#7ab893","#4a7c59"];

function F1Bar({ label, value, color, delay }) {
  return (
    <div className="anim-up" style={{ marginBottom: "0.9rem", animationDelay: delay }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
          {label}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-primary)", fontWeight: 600 }}>
          {(value * 100).toFixed(1)}%
        </span>
      </div>
      <div style={{ background: "var(--border)", borderRadius: "4px", height: "7px", overflow: "hidden" }}>
        <div style={{
          width: `${value * 100}%`, height: "7px",
          background: color, borderRadius: "4px",
          transition: "width 1s cubic-bezier(0.16,1,0.3,1)",
        }} />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [health,  setHealth]  = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    Promise.all([getMetrics(), getHealth()])
      .then(([m, h]) => { setMetrics(m.best_model); setHealth(h); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ height: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: "28px", height: "28px", border: "2px solid var(--border-mid)", borderTopColor: "var(--accent)", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 1rem" }} />
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>Loading metrics</p>
      </div>
    </div>
  );

  if (error) return (
    <div style={{ height: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--negative)" }}>⚠ {error}</p>
    </div>
  );

  const perClass = LABEL_NAMES.map((name, i) => ({
    name, color: LABEL_COLORS[i],
    value: metrics?.[`test_f1_${name.toLowerCase().replace(/ /g,"_")}`] ?? 0,
  }));

  return (
    <main style={{ minHeight: "100vh", padding: "100px 1.5rem 4rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "3rem" }}>
          <p className="anim-up d1" style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "1rem" }}>
            MODEL DASHBOARD
          </p>
          <h1 className="anim-up d2" style={{
            fontFamily: "var(--font-display)", fontWeight: 900,
            fontSize: "clamp(2rem,5vw,3.5rem)",
            letterSpacing: "-0.04em", lineHeight: 1.05,
            color: "var(--text-primary)",
          }}>
            Performance &<br />
            <span style={{ fontStyle: "italic", color: "var(--accent)" }}>Model Health</span>
          </h1>
          <p className="anim-up d3" style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "0.75rem" }}>
            DeBERTa-v3-small · 5-class sentiment · Device: {health?.device ?? "—"} · {health?.timestamp}
          </p>
        </div>

        {/* Stat cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
          <StatCard label="TEST MACRO F1"   value={metrics ? `${(metrics.test_macro_f1*100).toFixed(2)}%`    : "—"} sub="Primary metric"                                                               highlight delay="0ms" />
          <StatCard label="TEST ACCURACY"   value={metrics ? `${(metrics.test_accuracy*100).toFixed(2)}%`    : "—"} sub={metrics ? `Weighted F1 ${(metrics.test_weighted_f1*100).toFixed(2)}%` : null} delay="80ms" />
          <StatCard label="BEST EPOCH"      value={metrics?.epoch ?? "—"}                                          sub={metrics ? `Train loss ${metrics.train_loss?.toFixed(4)}` : null}              delay="160ms" />
          <StatCard label="MODEL STATUS"    value={health?.status === "healthy" ? "Healthy" : "Offline"}           sub="DeBERTa-v3-small"                                                              delay="240ms" />
        </div>

        {/* Per-class F1 + model info */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>

          <div className="glass anim-up d4" style={{ borderRadius: "20px", padding: "1.75rem" }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "4px" }}>
              PER-CLASS PERFORMANCE
            </p>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: "1.5rem" }}>
              F1 Score Breakdown
            </p>
            {perClass.map(({ name, value, color }, i) => (
              <F1Bar key={name} label={name} value={value} color={color} delay={`${i * 60}ms`} />
            ))}
          </div>

          <div className="glass anim-up d5" style={{ borderRadius: "20px", padding: "1.75rem" }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "4px" }}>
              RUN DETAILS
            </p>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: "1.5rem" }}>
              Model Info
            </p>
            {[
              ["Model",          metrics?.model           ?? "DeBERTa-v3-small"],
              ["Labels",         "5 classes"],
              ["Train Macro F1", metrics?.macro_f1         ? `${(metrics.macro_f1*100).toFixed(2)}%`         : "—"],
              ["Val Macro F1",   metrics?.macro_f1         ? `${(metrics.macro_f1*100).toFixed(2)}%`         : "—"],
              ["Test Macro F1",  metrics?.test_macro_f1    ? `${(metrics.test_macro_f1*100).toFixed(2)}%`    : "—"],
              ["Test Accuracy",  metrics?.test_accuracy    ? `${(metrics.test_accuracy*100).toFixed(2)}%`    : "—"],
              ["Trained",        metrics?.timestamp        ?? "—"],
              ["Run",            metrics?.run_name         ?? "—"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "0.45rem 0", borderBottom: "1px solid var(--border)" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)" }}>{k}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-secondary)", maxWidth: "55%", textAlign: "right", wordBreak: "break-all" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Confidence note */}
        <div className="glass anim-up d6" style={{ borderRadius: "16px", padding: "1.25rem", fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", lineHeight: 1.7 }}>
          <span style={{ color: "var(--accent)", fontWeight: 600 }}>Note — </span>
          Predictions with confidence below 60% are flagged as uncertain. These typically occur at class
          boundaries (e.g. Negative vs Neutral). Phase 3 domain specialists and Phase 4 augmentation
          will target these boundary cases.
        </div>

      </div>
    </main>
  );
}