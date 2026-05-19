// // StatCard.jsx

// export default function StatCard({ label, value, sub, highlight, delay = "0ms" }) {
//   return (
//     <div className={`glass anim-up`} style={{
//       borderRadius: "16px", padding: "1.5rem",
//       animationDelay: delay,
//       borderTop: highlight ? "3px solid var(--accent)" : "none",
//       position: "relative", overflow: "hidden",
//     }}>
//       {highlight && (
//         <div style={{
//           position: "absolute", top: 0, left: 0, right: 0, height: "60px",
//           background: "var(--accent-light)", pointerEvents: "none",
//         }} />
//       )}
//       <p style={{
//         fontFamily: "var(--font-mono)", fontSize: "0.62rem",
//         color: "var(--text-muted)", letterSpacing: "0.15em",
//         marginBottom: "12px", position: "relative",
//       }}>
//         {label}
//       </p>
//       <p style={{
//         fontFamily: "var(--font-display)", fontWeight: 900,
//         fontSize: "2rem", letterSpacing: "-0.04em", lineHeight: 1,
//         color: highlight ? "var(--accent)" : "var(--text-primary)",
//         position: "relative",
//       }}>
//         {value}
//       </p>
//       {sub && (
//         <p style={{
//           marginTop: "6px", fontFamily: "var(--font-mono)",
//           fontSize: "0.68rem", color: "var(--text-muted)", position: "relative",
//         }}>
//           {sub}
//         </p>
//       )}
//     </div>
//   );
// }









export default function StatCard({ label, value, sub, highlight, delay = "0ms" }) {
  return (
    <div className="glass anim-up" style={{
      borderRadius: "16px", padding: "1.5rem",
      animationDelay: delay, position: "relative", overflow: "hidden",
      borderTop: highlight ? "3px solid var(--accent)" : "3px solid transparent",
    }}>
      {highlight && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "56px",
          background: "var(--accent-light)", pointerEvents: "none",
        }} />
      )}
      <p style={{
        fontFamily: "var(--font-mono)", fontSize: "0.62rem",
        color: "var(--text-muted)", letterSpacing: "0.15em",
        marginBottom: "12px", position: "relative",
      }}>
        {label}
      </p>
      <p style={{
        fontFamily: "var(--font-display)", fontWeight: 900,
        fontSize: "2rem", letterSpacing: "-0.04em", lineHeight: 1,
        color: highlight ? "var(--accent)" : "var(--text-primary)",
        position: "relative",
      }}>
        {value}
      </p>
      {sub && (
        <p style={{
          marginTop: "6px", fontFamily: "var(--font-mono)",
          fontSize: "0.68rem", color: "var(--text-muted)", position: "relative",
        }}>
          {sub}
        </p>
      )}
    </div>
  );
}
















// /* CSS HEX */
// --periwinkle: #e3d7ffff;
// --soft-periwinkle: #afa2ffff;
// --glaucous: #7a89c2ff;
// --slate-grey: #72788dff;
// --ebony: #636b61ff;

// /* CSS HSL */
// --periwinkle: hsla(258, 100%, 92%, 1);
// --soft-periwinkle: hsla(248, 100%, 82%, 1);
// --glaucous: hsla(228, 37%, 62%, 1);
// --slate-grey: hsla(227, 11%, 50%, 1);
// --ebony: hsla(108, 5%, 40%, 1);

// /* SCSS HEX */
// $periwinkle: #e3d7ffff;
// $soft-periwinkle: #afa2ffff;
// $glaucous: #7a89c2ff;
// $slate-grey: #72788dff;
// $ebony: #636b61ff;

// /* SCSS HSL */
// $periwinkle: hsla(258, 100%, 92%, 1);
// $soft-periwinkle: hsla(248, 100%, 82%, 1);
// $glaucous: hsla(228, 37%, 62%, 1);
// $slate-grey: hsla(227, 11%, 50%, 1);
// $ebony: hsla(108, 5%, 40%, 1);

// /* SCSS RGB */
// $periwinkle: rgba(227, 215, 255, 1);
// $soft-periwinkle: rgba(175, 162, 255, 1);
// $glaucous: rgba(122, 137, 194, 1);
// $slate-grey: rgba(114, 120, 141, 1);
// $ebony: rgba(99, 107, 97, 1);

// /* SCSS Gradient */
// $gradient-top: linear-gradient(0deg, #e3d7ffff, #afa2ffff, #7a89c2ff, #72788dff, #636b61ff);
// $gradient-right: linear-gradient(90deg, #e3d7ffff, #afa2ffff, #7a89c2ff, #72788dff, #636b61ff);
// $gradient-bottom: linear-gradient(180deg, #e3d7ffff, #afa2ffff, #7a89c2ff, #72788dff, #636b61ff);
// $gradient-left: linear-gradient(270deg, #e3d7ffff, #afa2ffff, #7a89c2ff, #72788dff, #636b61ff);
// $gradient-top-right: linear-gradient(45deg, #e3d7ffff, #afa2ffff, #7a89c2ff, #72788dff, #636b61ff);
// $gradient-bottom-right: linear-gradient(135deg, #e3d7ffff, #afa2ffff, #7a89c2ff, #72788dff, #636b61ff);
// $gradient-top-left: linear-gradient(225deg, #e3d7ffff, #afa2ffff, #7a89c2ff, #72788dff, #636b61ff);
// $gradient-bottom-left: linear-gradient(315deg, #e3d7ffff, #afa2ffff, #7a89c2ff, #72788dff, #636b61ff);
// $gradient-radial: radial-gradient(#e3d7ffff, #afa2ffff, #7a89c2ff, #72788dff, #636b61ff);