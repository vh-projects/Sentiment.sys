import { useState } from "react";

export default function RetrainTable({ retrainLog }) {
  const [expandedRow, setExpandedRow] = useState(null);

  if (!retrainLog?.length) return (
    <div style={{
      padding: "3rem", textAlign: "center",
      fontFamily: "var(--font-mono)", fontSize: "0.72rem",
      color: "var(--text-muted)",
    }}>
      No retrain events recorded yet
    </div>
  );

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {["Label", "Timestamp", "Trigger", "Old Acc", "New Acc", "Δ", "Status", ""].map(h => (
              <th key={h} style={{
                padding: "0.6rem 1rem", textAlign: "left",
                fontFamily: "var(--font-mono)", fontSize: "0.62rem",
                letterSpacing: "0.12em", fontWeight: 500,
                color: "var(--text-muted)",
                borderBottom: "1px solid var(--border-mid)",
              }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[...retrainLog].reverse().map((e, i) => {
            const up = e.improvement > 0;
            const isExpanded = expandedRow === i;
            
            return (
              <>
                <tr key={i}
                  style={{ 
                    borderBottom: isExpanded ? "none" : "1px solid var(--border)", 
                    transition: "background 0.2s",
                    cursor: "pointer"
                  }}
                  onClick={() => setExpandedRow(isExpanded ? null : i)}
                  onMouseEnter={ev => ev.currentTarget.style.background = "var(--accent-light)"}
                  onMouseLeave={ev => ev.currentTarget.style.background = "transparent"}
                >
                  {/* Label */}
                  <td style={{ padding: "0.85rem 1rem" }}>
                    <span style={{
                      fontFamily: "var(--font-body)", fontSize: "0.8rem",
                      fontWeight: 500, color: "var(--text-primary)"
                    }}>
                      {e.label}
                    </span>
                  </td>

                  {/* Timestamp */}
                  <td style={{ 
                    padding: "0.85rem 1rem", 
                    fontFamily: "var(--font-mono)", 
                    fontSize: "0.72rem", 
                    color: "var(--text-muted)" 
                  }}>
                    {e.timestamp}
                  </td>

                  {/* Trigger badge */}
                  <td style={{ padding: "0.85rem 1rem" }}>
                    <span style={{
                      padding: "0.2rem 0.65rem", borderRadius: "20px",
                      fontFamily: "var(--font-mono)", fontSize: "0.62rem",
                      letterSpacing: "0.08em", fontWeight: 500,
                      background: e.trigger === "manual" ? "var(--accent-light)" : "var(--positive-bg)",
                      color: e.trigger === "manual" ? "var(--accent)" : "var(--positive)",
                      border: `1px solid ${e.trigger === "manual" ? "var(--border-strong)" : "var(--positive-border)"}`,
                    }}>
                      {e.trigger === "manual" ? "MANUAL" : "AUTO"}
                    </span>
                  </td>

                  {/* Old accuracy */}
                  <td style={{ 
                    padding: "0.85rem 1rem", 
                    fontFamily: "var(--font-mono)", 
                    fontSize: "0.75rem", 
                    color: "var(--text-secondary)" 
                  }}>
                    {(e.old_accuracy * 100).toFixed(2)}%
                  </td>

                  {/* New accuracy */}
                  <td style={{ 
                    padding: "0.85rem 1rem", 
                    fontFamily: "var(--font-mono)", 
                    fontSize: "0.75rem", 
                    color: "var(--text-secondary)" 
                  }}>
                    {(e.new_accuracy * 100).toFixed(2)}%
                  </td>

                  {/* Delta */}
                  <td style={{ 
                    padding: "0.85rem 1rem", 
                    fontFamily: "var(--font-mono)", 
                    fontSize: "0.75rem", 
                    fontWeight: 500, 
                    color: up ? "var(--positive)" : "var(--negative)" 
                  }}>
                    {up ? "+" : ""}{(e.improvement * 100).toFixed(2)}%
                  </td>

                  {/* Promoted */}
                  <td style={{ padding: "0.85rem 1rem" }}>
                    <span style={{ 
                      fontFamily: "var(--font-mono)", 
                      fontSize: "0.72rem", 
                      color: e.promoted ? "var(--positive)" : "var(--text-muted)" 
                    }}>
                      {e.promoted ? "✓ Yes" : "— No"}
                    </span>
                  </td>

                  {/* Expand icon */}
                  <td style={{ padding: "0.85rem 1rem", textAlign: "right" }}>
                    <span style={{
                      fontFamily: "var(--font-mono)", fontSize: "0.8rem",
                      color: "var(--text-muted)",
                      transition: "transform 0.2s",
                      display: "inline-block",
                      transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)"
                    }}>
                      ▼
                    </span>
                  </td>
                </tr>

                {/* Expandable description row */}
                {isExpanded && (
                  <tr key={`${i}-desc`} style={{ 
                    borderBottom: "1px solid var(--border)",
                    background: "var(--accent-light)",
                    animation: "fadeIn 0.2s ease"
                  }}>
                    <td colSpan="8" style={{ padding: "1rem 1.5rem" }}>
                      <p style={{
                        fontFamily: "var(--font-mono)", fontSize: "0.62rem",
                        color: "var(--text-muted)", letterSpacing: "0.12em",
                        marginBottom: "6px"
                      }}>
                        DESCRIPTION
                      </p>
                      <p style={{
                        fontFamily: "var(--font-body)", fontSize: "0.8rem",
                        color: "var(--text-secondary)", lineHeight: 1.6
                      }}>
                        {e.description}
                      </p>
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}