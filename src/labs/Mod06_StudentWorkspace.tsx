
import React, {
  useState,
  useMemo,
  useCallback,
  useRef,
  memo,
} from "react";

// ==========================================
// MEMOIZED CHILD BUTTON
// ==========================================

interface MemoButtonProps {
  onAdd: () => void;
}

const MemoizedAddButton = memo(({ onAdd }: MemoButtonProps) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <button onClick={onAdd} style={styles.addButton}>
      + Add One
      <span style={styles.renderTag}>
        Child renders: {renderCount.current}
      </span>
    </button>
  );
});

MemoizedAddButton.displayName = "MemoizedAddButton";

// ==========================================
// MAIN STUDENT WORKSPACE
// ==========================================

export const Mod06_StudentWorkspace: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [note, setNote] = useState<string>("");

  // useMemo: Cache expensive calculation
  const heavyResult = useMemo(() => {
    console.log("Heavy calculation executed!");
    return count * 1000;
  }, [count]);

  // useCallback: Keep function reference stable
  const addOne = useCallback(() => {
    setCount((previousCount) => previousCount + 1);
  }, []);

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <header style={styles.header}>
          <div>
            <span style={styles.eyebrow}>
              DAY 04 • REACT PERFORMANCE LAB
            </span>
            <h1 style={styles.title}>
              Performance <span style={styles.gradient}>Playground.</span>
            </h1>
            <p style={styles.subtitle}>
              Explore useMemo, useCallback and React.memo
              through a live interactive experiment.
            </p>
          </div>

          <div style={styles.status}>
            <span style={styles.statusDot}></span>
            LIVE
          </div>
        </header>

        {/* COUNTER SECTION */}

        <section style={styles.card}>
          <div style={styles.sectionHeader}>
            <span style={styles.number}>01</span>
            <div>
              <h2>Counter Engine</h2>
              <p>Update the counter using the memoized child button.</p>
            </div>
          </div>

          <div style={styles.counterDisplay}>
            <span style={styles.counterLabel}>CURRENT COUNT</span>
            <h1 style={styles.counter}>{count}</h1>
            <p style={styles.counterHint}>
              Every click increases the value by one.
            </p>
          </div>

          <div style={styles.buttonRow}>
            <MemoizedAddButton onAdd={addOne} />

            <button onClick={resetCount} style={styles.resetButton}>
              Reset Counter
            </button>
          </div>
        </section>

        {/* USEMEMO SECTION */}

        <section style={styles.card}>
          <div style={styles.sectionHeader}>
            <span style={styles.number}>02</span>
            <div>
              <h2>useMemo • Calculation Cache</h2>
              <p>Expensive calculation runs only when count changes.</p>
            </div>
          </div>

          <div style={styles.resultBox}>
            <span style={styles.resultLabel}>
              CACHED RESULT
            </span>
            <h1 style={styles.result}>
              {heavyResult.toLocaleString("en-IN")}
            </h1>
            <p style={styles.formula}>
              {count} × 1000 = {heavyResult.toLocaleString("en-IN")}
            </p>
          </div>
        </section>

        {/* UNRELATED INPUT */}

        <section style={styles.card}>
          <div style={styles.sectionHeader}>
            <span style={styles.number}>03</span>
            <div>
              <h2>Unrelated Input Test</h2>
              <p>Type anything here without changing the counter.</p>
            </div>
          </div>

          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Type your notes here..."
            style={styles.input}
          />

          <div style={styles.noteInfo}>
            <span>NOTE LENGTH</span>
            <strong>{note.length} characters</strong>
          </div>
        </section>

        {/* CONCEPT EXPLANATION */}

        <section style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <span style={styles.infoIcon}>⚡</span>
            <h3>useMemo()</h3>
            <p>Caches calculated values between renders.</p>
          </div>

          <div style={styles.infoCard}>
            <span style={styles.infoIcon}>🔒</span>
            <h3>useCallback()</h3>
            <p>Keeps the same function reference.</p>
          </div>

          <div style={styles.infoCard}>
            <span style={styles.infoIcon}>🚀</span>
            <h3>React.memo()</h3>
            <p>Skips child rendering when props are unchanged.</p>
          </div>
        </section>

        <footer style={styles.footer}>
          SJBIT • DAY 04 • ADVANCED REACT WORKSHOP
        </footer>

      </div>
    </div>
  );
};

// ==========================================
// STYLES
// ==========================================

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#080d19",
    color: "#f8fafc",
    padding: "35px 20px",
    fontFamily: "Inter, Arial, sans-serif",
  },

  container: {
    maxWidth: "1050px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    marginBottom: "35px",
    flexWrap: "wrap",
  },

  eyebrow: {
    color: "#55e6c1",
    fontSize: "12px",
    fontWeight: 800,
    letterSpacing: "3px",
  },

  title: {
    fontSize: "clamp(32px, 6vw, 50px)",
    fontWeight: 900,
    margin: "12px 0",
    letterSpacing: "-2px",
  },

  gradient: {
    background: "linear-gradient(90deg,#55e6c1,#60a5fa)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: "15px",
    lineHeight: 1.7,
  },

  status: {
    background: "#123b36",
    color: "#55e6c1",
    padding: "10px 17px",
    borderRadius: "30px",
    fontSize: "12px",
    fontWeight: 800,
  },

  statusDot: {
    display: "inline-block",
    width: "8px",
    height: "8px",
    background: "#55e6c1",
    borderRadius: "50%",
    marginRight: "8px",
  },

  card: {
    background: "#131e30",
    border: "1px solid #26364d",
    borderRadius: "18px",
    padding: "25px",
    marginBottom: "22px",
  },

  sectionHeader: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
    marginBottom: "25px",
  },

  number: {
    background: "#193d49",
    color: "#55e6c1",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: 900,
  },

  counterDisplay: {
    textAlign: "center",
    background: "#0a1425",
    borderRadius: "15px",
    padding: "25px",
  },

  counterLabel: {
    color: "#55e6c1",
    fontSize: "12px",
    letterSpacing: "3px",
    fontWeight: 800,
  },

  counter: {
    fontSize: "65px",
    color: "#60a5fa",
    margin: "12px 0",
  },

  counterHint: {
    color: "#94a3b8",
  },

  buttonRow: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    marginTop: "20px",
  },

  addButton: {
    background: "linear-gradient(90deg,#0dba91,#42d9bc)",
    color: "#06251f",
    border: "none",
    borderRadius: "10px",
    padding: "14px 20px",
    fontWeight: 900,
    cursor: "pointer",
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },

  renderTag: {
    background: "#063c34",
    color: "#a7f3d0",
    padding: "5px 8px",
    borderRadius: "7px",
    fontSize: "11px",
  },

  resetButton: {
    background: "#29384e",
    color: "white",
    border: "1px solid #42536c",
    borderRadius: "10px",
    padding: "14px 20px",
    cursor: "pointer",
    fontWeight: 700,
  },

  resultBox: {
    background: "#0a1425",
    padding: "25px",
    borderRadius: "14px",
    borderLeft: "4px solid #55e6c1",
  },

  resultLabel: {
    color: "#55e6c1",
    fontSize: "12px",
    fontWeight: 800,
    letterSpacing: "2px",
  },

  result: {
    fontSize: "42px",
    color: "#60a5fa",
    margin: "12px 0",
  },

  formula: {
    color: "#94a3b8",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "16px",
    background: "#0a1425",
    border: "1px solid #34445e",
    borderRadius: "10px",
    color: "white",
    fontSize: "15px",
    outline: "none",
  },

  noteInfo: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px",
    color: "#94a3b8",
    fontSize: "12px",
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: "15px",
  },

  infoCard: {
    background: "#131e30",
    border: "1px solid #26364d",
    borderRadius: "14px",
    padding: "20px",
  },

  infoIcon: {
    fontSize: "27px",
  },

  footer: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "11px",
    letterSpacing: "2px",
    marginTop: "35px",
  },
};

export default Mod06_StudentWorkspace;
