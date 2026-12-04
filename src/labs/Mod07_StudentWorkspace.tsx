
import React, { lazy, Suspense, useState } from "react";

// Lazy loading: Settings component downloads on demand
const LazySettingsPanel = React.lazy(
  () => import("./Mod07_SettingsPanel")
);

const Mod07_StudentWorkspace: React.FC = () => {
  const [showPanel, setShowPanel] = useState(false);

  return (
    <div style={styles.page}>
      <main style={styles.container}>

        {/* HEADER */}

        <header style={styles.header}>
          <div>
            <span style={styles.eyebrow}>
              SJBIT • DAY 04 • MODULE 07
            </span>

            <h1 style={styles.title}>
              Smart Loading
              <span style={styles.highlight}> Studio.</span>
            </h1>

            <p style={styles.subtitle}>
              Experience React.lazy() and Suspense
              through an interactive application.
            </p>
          </div>

          <div style={styles.liveBadge}>
            <span style={styles.dot}></span>
            PERFORMANCE MODE
          </div>
        </header>

        {/* HERO */}

        <section style={styles.hero}>
          <div style={styles.heroIcon}>🚀</div>

          <span style={styles.heroLabel}>
            ON-DEMAND COMPONENT LOADING
          </span>

          <h2 style={styles.heroTitle}>
            Load What You Need.
            <br />
            Nothing More.
          </h2>

          <p style={styles.heroDescription}>
            The Settings component is separated from
            the main application. It will load only
            when you request it.
          </p>

          <button
            style={{
              ...styles.button,
              background: showPanel
                ? "#ef4444"
                : "linear-gradient(90deg,#0cbd91,#55e6c1)",
            }}
            onClick={() =>
              setShowPanel((previous) => !previous)
            }
          >
            {showPanel
              ? "✕ Close Settings"
              : "⚙️ Open Settings"}
          </button>
        </section>

        {/* STATUS */}

        <section style={styles.statusCard}>
          <h3 style={styles.statusHeading}>
            📡 Module Loading Monitor
          </h3>

          <div style={styles.statusRow}>
            <span>Settings Module</span>

            <strong
              style={{
                color: showPanel ? "#55e6c1" : "#fbbf24",
              }}
            >
              {showPanel ? "REQUESTED" : "NOT REQUESTED"}
            </strong>
          </div>

          <div style={styles.progressTrack}>
            <div
              style={{
                ...styles.progressBar,
                width: showPanel ? "100%" : "0%",
              }}
            />
          </div>

          <p style={styles.statusDescription}>
            {showPanel
              ? "Settings module requested. Suspense handles the loading state."
              : "Waiting for your command to load the Settings module."}
          </p>
        </section>

        {/* LAZY COMPONENT */}

        {showPanel && (
          <Suspense
            fallback={
              <div style={styles.loading}>
                <div style={styles.loader}>⏳</div>

                <h3>Downloading Settings...</h3>

                <p>
                  Please wait while React loads the
                  separate component.
                </p>
              </div>
            }
          >
            <LazySettingsPanel />
          </Suspense>
        )}

        {/* CONCEPT CARDS */}

        <section style={styles.cards}>
          <div style={styles.infoCard}>
            <span>⚡</span>
            <h3>React.lazy()</h3>
            <p>
              Dynamically imports a component when required.
            </p>
          </div>

          <div style={styles.infoCard}>
            <span>⏳</span>
            <h3>Suspense</h3>
            <p>
              Displays fallback content while loading.
            </p>
          </div>

          <div style={styles.infoCard}>
            <span>📦</span>
            <h3>Code Splitting</h3>
            <p>
              Separates application code into smaller chunks.
            </p>
          </div>
        </section>

        {/* FOOTER */}

        <footer style={styles.footer}>
          SJBIT DEPARTMENT OF CSE
          <br />
          ADVANCED REACT WORKSHOP • MODULE 07
        </footer>

      </main>
    </div>
  );
};

// STYLES

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#080e1b",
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
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "35px",
  },

  eyebrow: {
    color: "#55e6c1",
    fontSize: "12px",
    letterSpacing: "3px",
    fontWeight: 800,
  },

  title: {
    fontSize: "clamp(32px,5vw,48px)",
    fontWeight: 900,
    margin: "14px 0",
  },

  highlight: {
    color: "#55e6c1",
  },

  subtitle: {
    color: "#94a3b8",
    lineHeight: 1.7,
  },

  liveBadge: {
    background: "#173a36",
    color: "#55e6c1",
    padding: "12px 18px",
    borderRadius: "30px",
    fontSize: "11px",
    fontWeight: 800,
  },

  dot: {
    display: "inline-block",
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#55e6c1",
    marginRight: "8px",
  },

  hero: {
    background: "linear-gradient(135deg,#172b46,#102d32)",
    border: "1px solid #34516a",
    borderRadius: "22px",
    padding: "45px 25px",
    textAlign: "center",
  },

  heroIcon: {
    fontSize: "55px",
    marginBottom: "15px",
  },

  heroLabel: {
    color: "#55e6c1",
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "3px",
  },

  heroTitle: {
    fontSize: "clamp(30px,5vw,45px)",
    lineHeight: 1.2,
    margin: "20px 0",
  },

  heroDescription: {
    color: "#a8b8ca",
    maxWidth: "550px",
    margin: "0 auto",
    lineHeight: 1.8,
  },

  button: {
    border: "none",
    borderRadius: "10px",
    padding: "16px 28px",
    marginTop: "25px",
    fontSize: "15px",
    fontWeight: 900,
    color: "#06251f",
    cursor: "pointer",
  },

  statusCard: {
    background: "#131e30",
    border: "1px solid #293c56",
    borderRadius: "16px",
    padding: "25px",
    marginTop: "22px",
  },

  statusHeading: {
    marginTop: 0,
  },

  statusRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap",
    marginTop: "25px",
  },

  progressTrack: {
    height: "10px",
    background: "#29384e",
    borderRadius: "20px",
    marginTop: "15px",
    overflow: "hidden",
  },

  progressBar: {
    height: "100%",
    background: "#55e6c1",
    borderRadius: "20px",
    transition: "width 0.5s ease",
  },

  statusDescription: {
    color: "#94a3b8",
    fontSize: "13px",
    marginTop: "15px",
  },

  loading: {
    background: "#1d293b",
    border: "1px solid #fbbf24",
    borderRadius: "16px",
    padding: "35px",
    marginTop: "22px",
    textAlign: "center",
    color: "#fbbf24",
  },

  loader: {
    fontSize: "42px",
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: "15px",
    marginTop: "25px",
  },

  infoCard: {
    background: "#131e30",
    border: "1px solid #293c56",
    borderRadius: "14px",
    padding: "23px",
  },

  footer: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "11px",
    letterSpacing: "2px",
    lineHeight: 2,
    marginTop: "40px",
  },
};

// Named export for LabsShell compatibility
export { Mod07_StudentWorkspace };

export default Mod07_StudentWorkspace;
