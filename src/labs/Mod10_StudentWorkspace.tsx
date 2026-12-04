
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";

// ==========================================
// TYPES
// ==========================================

type MetricsState = {
  metrics: number[];
  isRunning: boolean;
};

type MetricsAction =
  | { type: "ADD_TICK"; payload: number }
  | { type: "TOGGLE_STREAM" }
  | { type: "RESET" };

// ==========================================
// REDUCER
// ==========================================

const initialState: MetricsState = {
  metrics: [42, 55, 38, 61, 48],
  isRunning: true,
};

function metricsReducer(
  state: MetricsState,
  action: MetricsAction
): MetricsState {
  switch (action.type) {
    case "ADD_TICK":
      return {
        ...state,
        metrics: [...state.metrics, action.payload].slice(-8),
      };

    case "TOGGLE_STREAM":
      return {
        ...state,
        isRunning: !state.isRunning,
      };

    case "RESET":
      return {
        metrics: [42, 55, 38, 61, 48],
        isRunning: true,
      };

    default:
      return state;
  }
}

// ==========================================
// THEME CONTEXT
// ==========================================

type ThemeContextType = {
  dark: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeContext.Provider");
  }

  return context;
}

// ==========================================
// KPI CARD
// ==========================================

const KPICard = React.memo(function KPICard({
  title,
  value,
  unit,
}: {
  title: string;
  value: number;
  unit: string;
}) {
  return (
    <div className="kpi-card">
      <span>{title}</span>
      <h2>
        {value} {unit}
      </h2>
    </div>
  );
});

// ==========================================
// SVG BAR CHART
// ==========================================

function LiveChart({ metrics }: { metrics: number[] }) {
  const maxValue = Math.max(100, ...metrics);

  return (
    <div className="chart-container">
      <h3>Live Power Consumption</h3>

      <svg
        viewBox="0 0 700 260"
        width="100%"
        role="img"
        aria-label="Live power consumption bar chart"
      >
        {[0, 25, 50, 75, 100].map((value) => {
          const y = 210 - (value / maxValue) * 170;

          return (
            <g key={value}>
              <line
                x1="55"
                y1={y}
                x2="675"
                y2={y}
                stroke="currentColor"
                opacity="0.12"
              />
              <text x="15" y={y + 5} fontSize="12" fill="currentColor">
                {value}
              </text>
            </g>
          );
        })}

        {metrics.map((value, index) => {
          const barHeight = (value / maxValue) * 170;
          const x = 75 + index * 75;

          return (
            <g key={`${index}-${value}`}>
              <rect
                x={x}
                y={210 - barHeight}
                width="42"
                height={barHeight}
                rx="7"
                fill="#38bdf8"
              />
              <text
                x={x + 21}
                y={200 - barHeight}
                textAnchor="middle"
                fill="currentColor"
                fontSize="12"
                fontWeight="bold"
              >
                {value}
              </text>
              <text
                x={x + 21}
                y="232"
                textAnchor="middle"
                fill="currentColor"
                fontSize="11"
              >
                T{index + 1}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Mod10_StudentWorkspace() {
  const [dark, setDark] = useState(false);

  const [state, dispatch] = useReducer(
    metricsReducer,
    initialState
  );

  const average = useMemo(() => {
    const total = state.metrics.reduce((sum, value) => sum + value, 0);
    return Math.round(total / state.metrics.length);
  }, [state.metrics]);

  const peak = useMemo(() => {
    return Math.max(...state.metrics);
  }, [state.metrics]);

  const currentPower =
    state.metrics[state.metrics.length - 1];

  // ========================================
  // REAL-TIME STREAM
  // ========================================

  useEffect(() => {
    if (!state.isRunning) return;

    const interval = window.setInterval(() => {
      const newValue = Math.floor(Math.random() * 65) + 25;

      dispatch({
        type: "ADD_TICK",
        payload: newValue,
      });
    }, 2000);

    return () => window.clearInterval(interval);
  }, [state.isRunning]);

  // ========================================
  // STYLES
  // ========================================

  const styles: React.CSSProperties = {
    background: dark ? "#101827" : "#f1f5f9",
    color: dark ? "#f8fafc" : "#172033",
    minHeight: "100%",
    padding: "28px",
    borderRadius: "12px",
    fontFamily: "Arial, sans-serif",
    transition: "all 0.3s ease",
  };

  const cardStyle: React.CSSProperties = {
    background: dark ? "#1e293b" : "#ffffff",
    border: `1px solid ${dark ? "#334155" : "#dbe3ee"}`,
    borderRadius: "14px",
    padding: "22px",
  };

  const buttonStyle: React.CSSProperties = {
    border: "none",
    borderRadius: "9px",
    padding: "11px 18px",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "14px",
    marginRight: "8px",
    marginBottom: "8px",
  };

  return (
    <ThemeContext.Provider
      value={{
        dark,
        toggleTheme: () => setDark((previous) => !previous),
      }}
    >
      <DashboardContent
        state={state}
        dispatch={dispatch}
        average={average}
        peak={peak}
        currentPower={currentPower}
        styles={styles}
        cardStyle={cardStyle}
        buttonStyle={buttonStyle}
      />
    </ThemeContext.Provider>
  );
}

// ==========================================
// DASHBOARD CONTENT
// ==========================================

function DashboardContent({
  state,
  dispatch,
  average,
  peak,
  currentPower,
  styles,
  cardStyle,
  buttonStyle,
}: any) {
  const { dark, toggleTheme } = useTheme();

  return (
    <div style={styles}>
      <style>{`
        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 18px;
          margin: 24px 0;
        }
        .kpi-card {
          background: ${dark ? "#1e293b" : "#ffffff"};
          border: 1px solid ${dark ? "#334155" : "#dbe3ee"};
          padding: 22px;
          border-radius: 14px;
        }
        .kpi-card span {
          color: #38bdf8;
          font-weight: bold;
          font-size: 13px;
          text-transform: uppercase;
        }
        .kpi-card h2 {
          font-size: 28px;
          margin: 12px 0 0;
        }
        .chart-container {
          background: ${dark ? "#1e293b" : "#ffffff"};
          border: 1px solid ${dark ? "#334155" : "#dbe3ee"};
          padding: 22px;
          border-radius: 14px;
          margin-top: 20px;
          overflow: hidden;
        }
        .chart-container svg {
          display: block;
          min-width: 400px;
        }
        .status {
          color: ${state.isRunning ? "#16a34a" : "#f59e0b"};
          font-weight: bold;
        }
      `}</style>

      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "28px" }}>
            ⚡ SJBIT Campus Solar & Power Monitor
          </h1>
          <p style={{ opacity: 0.7 }}>
            Real-time energy analytics dashboard
          </p>
        </div>

        <div>
          <button
            style={{ ...buttonStyle, background: "#2563eb", color: "white" }}
            onClick={toggleTheme}
          >
            {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          <button
            style={{ ...buttonStyle, background: "#d97706", color: "white" }}
            onClick={() => dispatch({ type: "TOGGLE_STREAM" })}
          >
            {state.isRunning ? "⏸ Pause" : "▶ Resume"}
          </button>

          <button
            style={{ ...buttonStyle, background: "#64748b", color: "white" }}
            onClick={() => dispatch({ type: "RESET" })}
          >
            ↻ Reset
          </button>
        </div>
      </div>

      {/* STATUS */}

      <div style={{ ...cardStyle, marginTop: "20px" }}>
        <span className="status">
          ● {state.isRunning ? "LIVE STREAM ACTIVE" : "STREAM PAUSED"}
        </span>
        <span style={{ float: "right", opacity: 0.7 }}>
          Updates every 2 seconds
        </span>
      </div>

      {/* KPI CARDS */}

      <div className="kpi-grid">
        <KPICard
          title="Live Power"
          value={currentPower}
          unit="kW"
        />

        <KPICard
          title="Average Power"
          value={average}
          unit="kW"
        />

        <KPICard
          title="Peak Load"
          value={peak}
          unit="kW"
        />

        <KPICard
          title="Data Points"
          value={state.metrics.length}
          unit="Ticks"
        />
      </div>

      {/* SVG CHART */}

      <LiveChart metrics={state.metrics} />

      {/* DATA HISTORY */}

      <div style={{ ...cardStyle, marginTop: "20px" }}>
        <h3>📊 Recent Power Readings</h3>

        {state.metrics
          .slice()
          .reverse()
          .map((value: number, index: number) => (
            <div
              key={`${index}-${value}`}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px",
                borderBottom: `1px solid ${dark ? "#334155" : "#e2e8f0"}`,
              }}
            >
              <span>Reading #{index + 1}</span>
              <strong>{value} kW</strong>
            </div>
          ))}
      </div>

      {/* FOOTER */}

      <p style={{ textAlign: "center", opacity: 0.6, marginTop: "28px" }}>
        SJBIT | Day 4 React Advanced UI Development | Module 10
      </p>
    </div>
  );
}
