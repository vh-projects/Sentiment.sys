// Navbar.jsx

// import { Link, useLocation } from "react-router-dom";
// import { useEffect, useState } from "react";

// export default function Navbar({ theme, toggleTheme }) {
//   const { pathname } = useLocation();
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const fn = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", fn);
//     return () => window.removeEventListener("scroll", fn);
//   }, []);

//   return (
//     <header style={{
//       position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
//       height: "64px",
//       background: scrolled ? "var(--bg-glass-2)" : "transparent",
//       backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
//       WebkitBackdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
//       borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
//       transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
//       display: "flex", alignItems: "center", justifyContent: "space-between",
//       padding: "0 2.5rem",
//     }}>

//       {/* Wordmark */}
//       <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "baseline", gap: "3px" }}>
//         <span style={{
//           fontFamily: "var(--font-display)", fontWeight: 900,
//           fontSize: "1.25rem", color: "var(--text-primary)",
//           letterSpacing: "-0.03em", fontStyle: "italic",
//         }}>
//           Sentiment
//         </span>
//         <span style={{
//           fontFamily: "var(--font-mono)", fontSize: "0.65rem",
//           color: "var(--accent)", letterSpacing: "0.12em",
//           fontWeight: 500, textTransform: "uppercase",
//         }}>
//           .sys
//         </span>
//       </Link>

//       {/* Nav */}
//       <nav style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//         {[
//           { label: "Analyzer", path: "/" },
//          { label: "Dashboard", path: "/dashboard" },
//          {label: "How It Works", path: "/howitworks"}
        
//         ].map(({ label, path }) => {
//           const active = pathname === path;
//           return (
//             <Link key={path} to={path} style={{
//               textDecoration: "none", padding: "0.4rem 1.1rem",
//               borderRadius: "40px", fontSize: "0.85rem", fontWeight: 500,
//               fontFamily: "var(--font-body)",
//               background: active ? "var(--accent-light)" : "transparent",
//               color: active ? "var(--accent)" : "var(--text-muted)",
//               border: `1px solid ${active ? "var(--border-strong)" : "transparent"}`,
//               transition: "all 0.25s ease",
//             }}
//               onMouseEnter={e => { if (!active) { e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "var(--accent-light)"; }}}
//               onMouseLeave={e => { if (!active) { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent"; }}}
//             >
//               {label}
//             </Link>
//           );
//         })}

//         {/* Theme toggle */}
//         <button
//           onClick={toggleTheme}
//           style={{
//             marginLeft: "8px", width: "40px", height: "40px", borderRadius: "50%",
//             border: "1px solid var(--border-mid)", background: "var(--bg-glass)",
//             backdropFilter: "blur(8px)", cursor: "pointer",
//             display: "flex", alignItems: "center", justifyContent: "center",
//             transition: "all 0.25s ease", color: "var(--text-secondary)",
//           }}
//           onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.transform = "rotate(20deg)"; }}
//           onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-mid)"; e.currentTarget.style.transform = "rotate(0deg)"; }}
//         >
//           <span style={{ fontSize: "16px", lineHeight: 1 }}>
//             {theme === "light" ? "◐" : "○"}
//           </span>
//         </button>
//       </nav>
//     </header>
//   );
// }













// Navbar.jsx

import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const LINKS = [
  { label: "Analyzer",     path: "/" },
  { label: "Dashboard",    path: "/dashboard" },
  { label: "How It Works", path: "/howitworks" },
];

export default function Navbar({ theme, toggleTheme }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: "64px",
      background:    scrolled ? "var(--bg-glass-2)" : "transparent",
      backdropFilter:scrolled ? "blur(24px) saturate(180%)" : "none",
      WebkitBackdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
      borderBottom:  scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition:    "all 0.4s cubic-bezier(0.16,1,0.3,1)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 2.5rem",
    }}>
      <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "baseline", gap: "3px" }}>
        <span style={{
          fontFamily: "var(--font-display)", fontWeight: 900,
          fontSize: "1.25rem", color: "var(--text-primary)",
          letterSpacing: "-0.03em", fontStyle: "italic",
        }}>Sentiment</span>
        <span style={{
          fontFamily: "var(--font-mono)", fontSize: "0.65rem",
          color: "var(--accent)", letterSpacing: "0.12em", fontWeight: 500,
        }}>.sys</span>
      </Link>

      <nav style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        {LINKS.map(({ label, path }) => {
          const active = pathname === path;
          return (
            <Link key={path} to={path} style={{
              textDecoration: "none", padding: "0.4rem 1.1rem",
              borderRadius: "40px", fontSize: "0.85rem", fontWeight: 500,
              fontFamily: "var(--font-body)",
              background: active ? "var(--accent-light)" : "transparent",
              color:      active ? "var(--accent)" : "var(--text-muted)",
              border:     `1px solid ${active ? "var(--border-strong)" : "transparent"}`,
              transition: "all 0.25s ease",
            }}
              onMouseEnter={e => { if (!active) { e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "var(--accent-light)"; }}}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent"; }}}
            >
              {label}
            </Link>
          );
        })}

        <button onClick={toggleTheme} style={{
          marginLeft: "8px", width: "40px", height: "40px", borderRadius: "50%",
          border: "1px solid var(--border-mid)", background: "var(--bg-glass)",
          backdropFilter: "blur(8px)", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.25s ease", color: "var(--text-secondary)",
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.transform = "rotate(20deg)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-mid)"; e.currentTarget.style.transform = "rotate(0deg)"; }}
        >
          <span style={{ fontSize: "16px", lineHeight: 1 }}>{theme === "light" ? "◐" : "○"}</span>
        </button>
      </nav>
    </header>
  );
}