export default function SentimentExplanation({ explanation }) {
  if (!explanation || !explanation.length) return null;

  // Find max absolute impact for scaling
  const maxImpact = Math.max(...explanation.map(w => Math.abs(w.impact)));

  // Sort by absolute impact (most important first)
  const sorted = [...explanation].sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));

  return (
    <div className="anim-scale" style={{ marginTop: "1.5rem" }}>
      <p style={{
        fontFamily: "var(--font-mono)", fontSize: "0.62rem",
        color: "var(--text-muted)", letterSpacing: "0.15em",
        marginBottom: "1rem"
      }}>
        WORD IMPACT ANALYSIS
      </p>

      {/* Word cloud with color coding */}
      <div style={{
        padding: "1.5rem", borderRadius: "16px",
        background: "var(--bg-glass)", border: "1px solid var(--border-mid)",
        display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center",
        marginBottom: "1rem"
      }}>
        {explanation.map((item, i) => {
          const intensity = Math.abs(item.impact) / maxImpact;
          const isPositive = item.impact > 0;
          
          return (
            <span key={i} style={{
              padding: "0.4rem 0.75rem", borderRadius: "20px",
              fontFamily: "var(--font-body)", fontSize: "0.85rem",
              background: isPositive
                ? `rgba(139,177,116,${0.1 + intensity * 0.25})`
                : `rgba(122,62,62,${0.1 + intensity * 0.25})`,
              color: isPositive ? "var(--positive)" : "var(--negative)",
              border: `1px solid ${isPositive ? "var(--positive-border)" : "var(--negative-border)"}`,
              fontWeight: 400 + Math.round(intensity * 200),
              transition: "all 0.2s",
              cursor: "default"
            }}
              title={`Impact: ${item.impact > 0 ? '+' : ''}${item.impact.toFixed(4)}`}
            >
              {item.word}
            </span>
          );
        })}
      </div>

      {/* Top contributors table */}
      <div style={{
        padding: "1rem", borderRadius: "12px",
        background: "var(--bg-3)", border: "1px solid var(--border)"
      }}>
        <p style={{
          fontFamily: "var(--font-mono)", fontSize: "0.6rem",
          color: "var(--text-muted)", letterSpacing: "0.12em",
          marginBottom: "0.75rem"
        }}>
          TOP CONTRIBUTORS
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {sorted.slice(0, 5).map((item, i) => {
            const isPositive = item.impact > 0;
            const barWidth = (Math.abs(item.impact) / maxImpact) * 100;
            
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.7rem",
                  color: "var(--text-secondary)", minWidth: "80px"
                }}>
                  {item.word}
                </span>
                <div style={{
                  flex: 1, height: "18px", background: "var(--border)",
                  borderRadius: "4px", overflow: "hidden", position: "relative"
                }}>
                  <div style={{
                    width: `${barWidth}%`, height: "100%",
                    background: isPositive
                      ? "linear-gradient(90deg, #8bb174, #b5ca8d)"
                      : "linear-gradient(90deg, #7a3e3e, #b56060)",
                    transition: "width 0.8s cubic-bezier(0.16,1,0.3,1)"
                  }} />
                </div>
                <span style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.68rem",
                  color: isPositive ? "var(--positive)" : "var(--negative)",
                  fontWeight: 500, minWidth: "50px", textAlign: "right"
                }}>
                  {item.impact > 0 ? '+' : ''}{item.impact.toFixed(3)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
