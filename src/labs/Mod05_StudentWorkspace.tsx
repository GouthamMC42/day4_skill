
import React, { useRef, useState, memo } from "react";

// ==========================================
// 1. COMMON TYPES
// ==========================================

interface BoxProps {
  label: string;
  description: string;
}

// ==========================================
// 2. NORMAL BOX
// Re-renders whenever parent re-renders
// ==========================================

const NormalBox: React.FC<BoxProps> = ({ label, description }) => {
  const renderCount = useRef(0);

  renderCount.current += 1;

  return (
    <div style={styles.normalCard}>
      <div style={styles.cardHeader}>
        <span style={styles.normalBadge}>WITHOUT React.memo</span>
        <span style={styles.icon}>✕</span>
      </div>

      <h2 style={styles.cardTitle}>{label}</h2>

      <p style={styles.description}>{description}</p>

      <div style={styles.counterRed}>
        Re-rendered: {renderCount.current} time(s)
      </div>

      <p style={styles.footerText}>
        Parent changes trigger this component again.
      </p>
    </div>
  );
};

// ==========================================
// 3. MEMO BOX
// Re-renders only when props change
// ==========================================

const MemoBox = memo(({ label, description }: BoxProps) => {
  const renderCount = useRef(0);

  renderCount.current += 1;

  return (
    <div style={styles.memoCard}>
      <div style={styles.cardHeader}>
        <span style={styles.memoBadge}>WITH React.memo</span>
        <span style={styles.icon}>✓</span>
      </div>

      <h2 style={styles.cardTitle}>{label}</h2>

      <p style={styles.description}>{description}</p>

      <div style={styles.counterGreen}>
        Re-rendered: {renderCount.current} time(s)
      </div>

      <p style={styles.footerText}>
        Unchanged props? React skips this render.
      </p>
    </div>
  );
});

MemoBox.displayName = "MemoBox";

// ==========================================
// 4. MAIN PARENT COMPONENT
// ==========================================

export const Mod05_StudentWorkspace: React.FC = () => {
  const [searchText, setSearchText] = useState("");

  const [fare, setFare] = useState(240);

  return (
    <div style={styles.app}>
      <div style={styles.container}>

        {/* HEADER */}

        <header style={styles.header}>
          <div>
            <div style={styles.brand}>
              <span style={styles.logo}>M</span>

              <div>
                <h1 style={styles.brandTitle}>
                  MEMO<span style={{ color: "#48d9b0" }}>LAB</span>
                </h1>
                <p style={styles.brandSub}>
                  REACT PERFORMANCE STUDIO
                </p>
              </div>
            </div>
          </div>

          <span style={styles.status}>
            ● SYSTEM ACTIVE
          </span>
        </header>

        {/* HERO */}

        <section style={styles.hero}>
          <span style={styles.eyebrow}>
            MODULE 05 / PERFORMANCE OPTIMIZATION
          </span>

          <h1 style={styles.heroTitle}>
            Stop Rendering.
            <br />
            Start Optimizing<span style={{ color: "#48d9b0" }}>.</span>
          </h1>

          <p style={styles.heroText}>
            Experience how React.memo prevents unnecessary
            component rendering and improves application performance.
          </p>
        </section>

        {/* INPUT SECTION */}

        <section style={styles.inputPanel}>
          <label style={styles.label}>
            LIVE SEARCH SIMULATOR
          </label>

          <div style={styles.inputRow}>
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Type something here..."
              style={styles.input}
            />

            <button
              type="button"
              style={styles.fareButton}
              onClick={() => setFare((previous) => previous + 20)}
            >
              Change Fare (₹{fare})
            </button>
          </div>

          <p style={styles.hint}>
            Current search: {searchText || "Waiting for input..."}
          </p>
        </section>

        {/* COMPONENT COMPARISON */}

        <section style={styles.comparison}>
          <div style={styles.sectionHeading}>
            <span style={styles.eyebrow}>LIVE COMPARISON</span>
            <h2 style={styles.sectionTitle}>
              Performance Battle
            </h2>
            <p style={styles.sectionText}>
              Both cards receive identical props. Watch what happens
              when you type in the search field.
            </p>
          </div>

          <div style={styles.grid}>

            <NormalBox
              label="Bengaluru → Mysuru Express"
              description={`Bus Fare: ₹${fare} • 18 Seats Left`}
            />

            <MemoBox
              label="Bengaluru → Mysuru Express"
              description={`Bus Fare: ₹${fare} • 18 Seats Left`}
            />

          </div>
        </section>

        {/* EXPLANATION */}

        <section style={styles.explanation}>
          <div style={styles.explanationIcon}>⚡</div>

          <div>
            <h3 style={styles.explanationTitle}>
              Why does this happen?
            </h3>

            <p style={styles.explanationText}>
              Typing updates the parent's searchText state.
              NormalBox renders again because it is not memoized.
              MemoBox skips rendering because its props remain unchanged.
              Changing the bus fare changes its props, so MemoBox renders again.
            </p>
          </div>
        </section>

        {/* FOOTER */}

        <footer style={styles.footer}>
          <h3>MEMOLAB.</h3>
          <p>BUILT WITH REACT.MEMO + USEREF + USESTATE</p>
          <span>SMART RENDERING • BETTER PERFORMANCE • CLEAN CODE</span>
        </footer>

      </div>
    </div>
  );
};

// ==========================================
// 5. CREATIVE STYLES
// ==========================================

const styles: Record<string, React.CSSProperties> = {
  app: {
    minHeight: "100vh",
    background: "#0b1220",
    color: "#f8fafc",
    padding: "30px 20px",
    fontFamily: "Arial, sans-serif",
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    paddingBottom: "22px",
    borderBottom: "1px solid #263449",
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  logo: {
    width: "48px",
    height: "48px",
    display: "grid",
    placeItems: "center",
    borderRadius: "14px",
    background: "linear-gradient(135deg,#48d9b0,#3289ef)",
    color: "#071525",
    fontSize: "25px",
    fontWeight: 900,
  },

  brandTitle: {
    fontSize: "21px",
    margin: 0,
    fontWeight: 900,
  },

  brandSub: {
    fontSize: "9px",
    color: "#8fa5bd",
    letterSpacing: "2px",
    margin: "5px 0 0",
  },

  status: {
    color: "#48d9b0",
    background: "#14352f",
    borderRadius: "30px",
    padding: "10px 16px",
    fontSize: "10px",
    fontWeight: 800,
  },

  hero: {
    padding: "45px 0 35px",
  },

  eyebrow: {
    color: "#48d9b0",
    fontSize: "10px",
    letterSpacing: "2px",
    fontWeight: 900,
  },

  heroTitle: {
    fontSize: "clamp(38px,6vw,60px)",
    lineHeight: 1.1,
    letterSpacing: "-2px",
    margin: "16px 0",
    fontWeight: 900,
  },

  heroText: {
    maxWidth: "650px",
    color: "#9aacc2",
    fontSize: "14px",
    lineHeight: 1.8,
  },

  inputPanel: {
    background: "#172438",
    border: "1px solid #34465c",
    padding: "24px",
    borderRadius: "18px",
  },

  label: {
    display: "block",
    color: "#48d9b0",
    fontSize: "10px",
    fontWeight: 900,
    letterSpacing: "2px",
    marginBottom: "12px",
  },

  inputRow: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },

  input: {
    flex: "1 1 250px",
    minWidth: 0,
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #40536c",
    background: "#0b1525",
    color: "white",
    outline: "none",
    fontSize: "14px",
  },

  fareButton: {
    padding: "14px 20px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "white",
    fontWeight: 800,
    cursor: "pointer",
  },

  hint: {
    color: "#8da4bb",
    fontSize: "11px",
    marginBottom: 0,
  },

  comparison: {
    marginTop: "42px",
  },

  sectionHeading: {
    marginBottom: "22px",
  },

  sectionTitle: {
    fontSize: "27px",
    margin: "10px 0",
    fontWeight: 900,
  },

  sectionText: {
    color: "#93a7be",
    fontSize: "13px",
    lineHeight: 1.7,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
    gap: "18px",
  },

  normalCard: {
    background: "#291a28",
    border: "1px solid #a94a64",
    borderRadius: "18px",
    padding: "24px",
    borderTopWidth: "4px",
    borderTopColor: "#f16b83",
  },

  memoCard: {
    background: "#123027",
    border: "1px solid #278c69",
    borderRadius: "18px",
    padding: "24px",
    borderTopWidth: "4px",
    borderTopColor: "#48d9b0",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
  },

  normalBadge: {
    color: "#ff8da2",
    fontSize: "10px",
    fontWeight: 900,
  },

  memoBadge: {
    color: "#48d9b0",
    fontSize: "10px",
    fontWeight: 900,
  },

  icon: {
    fontSize: "21px",
    fontWeight: 900,
  },

  cardTitle: {
    fontSize: "19px",
    margin: "23px 0 10px",
  },

  description: {
    color: "#b2c0d0",
    fontSize: "13px",
    lineHeight: 1.7,
  },

  counterRed: {
    color: "#ff8499",
    fontSize: "17px",
    fontWeight: 900,
    marginTop: "25px",
  },

  counterGreen: {
    color: "#48d9b0",
    fontSize: "17px",
    fontWeight: 900,
    marginTop: "25px",
  },

  footerText: {
    color: "#9aacc0",
    fontSize: "11px",
    marginTop: "14px",
  },

  explanation: {
    display: "flex",
    alignItems: "flex-start",
    gap: "16px",
    padding: "23px",
    marginTop: "28px",
    background: "#142c29",
    border: "1px solid #276c58",
    borderRadius: "16px",
  },

  explanationIcon: {
    fontSize: "28px",
  },

  explanationTitle: {
    margin: "0 0 9px",
    fontSize: "16px",
  },

  explanationText: {
    color: "#b0c9c0",
    fontSize: "12px",
    lineHeight: 1.8,
    margin: 0,
  },

  footer: {
    textAlign: "center",
    borderTop: "1px solid #263449",
    marginTop: "45px",
    padding: "25px 10px",
    color: "#8fa5bd",
    fontSize: "10px",
    letterSpacing: "1px",
    lineHeight: 2,
  },
};

export default Mod05_StudentWorkspace;
