import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ReferenceLine, ResponsiveContainer, CartesianGrid
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-2" style={{
      padding: "0.75rem 1rem", borderRadius: "12px",
      fontFamily: "var(--font-mono)", fontSize: "0.72rem",
    }}>
      <p style={{ color: "var(--text-muted)", marginBottom: "4px" }}>Check {label}</p>
      <p style={{ color: "var(--accent)", fontWeight: 500 }}>
        {payload[0]?.value?.toFixed(2)}% accuracy
      </p>
    </div>
  );
};

export default function DriftChart({ driftLog }) {
  if (!driftLog?.length) return (
    <div style={{
      padding: "3rem", textAlign: "center",
      fontFamily: "var(--font-mono)", fontSize: "0.72rem",
      color: "var(--text-muted)",
    }}>
      Run the scheduler to populate drift data
    </div>
  );

  const data = driftLog.map((e, i) => ({
    run: `#${i + 1}`,
    accuracy: parseFloat((e.current_accuracy * 100).toFixed(2)),
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -24, bottom: 0 }}>
        <defs>
          <linearGradient id="oliveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8bb174" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#8bb174" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="run" tick={{ fontFamily: "var(--font-mono)", fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
        <YAxis domain={[60, 100]} tick={{ fontFamily: "var(--font-mono)", fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: "var(--border-strong)", strokeWidth: 1 }} />
        <ReferenceLine y={75} stroke="var(--negative)" strokeDasharray="5 3" strokeWidth={1.5} />
        <Area type="monotone" dataKey="accuracy" stroke="var(--positive)" strokeWidth={2.5} fill="url(#oliveGrad)" dot={{ fill: "var(--positive)", r: 4, strokeWidth: 0 }} activeDot={{ r: 6, fill: "var(--positive)" }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}