
import React, { useEffect, useState } from "react";

export const Mod09_StudentWorkspace: React.FC = () => {
  
  const [isRunning, setIsRunning] = useState(true);

  const [prices, setPrices] = useState<number[]>([
    2450.50,
    2452.25,
    2448.75,
    2455.00,
    2453.50,
  ]);

  const [lastUpdated, setLastUpdated] = useState(
    new Date().toLocaleTimeString()
  );

  // REAL-TIME AUTO POLLING
  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setPrices((previousPrices) => {
        const lastPrice = previousPrices[0];

        const change = (Math.random() - 0.5) * 20;

        const newPrice = Math.max(
          1,
          Number((lastPrice + change).toFixed(2))
        );

        return [newPrice, ...previousPrices].slice(0, 5);
      });

      setLastUpdated(new Date().toLocaleTimeString());
    }, 1000);

    // CLEANUP
    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning]);

  const currentPrice = prices[0];
  const previousPrice = prices[1];

  const priceChange = currentPrice - previousPrice;

  const isPositive = priceChange >= 0;

  const highestPrice = Math.max(...prices);
  const lowestPrice = Math.min(...prices);

  const resetPrices = () => {
    setPrices([
      2450.50,
      2452.25,
      2448.75,
      2455.00,
      2453.50,
    ]);

    setLastUpdated(new Date().toLocaleTimeString());
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f1f5f9",
      padding: "30px",
      fontFamily: "Arial, sans-serif",
      color: "#0f172a",
    }}>

      {/* HEADER */}
      <div style={{
        background: "#0f172a",
        color: "white",
        padding: "28px",
        borderRadius: "16px",
        marginBottom: "25px",
      }}>
        <h1 style={{ margin: 0, fontSize: "30px" }}>
          📈 LIVE STOCK MARKET
        </h1>

        <p style={{ color: "#94a3b8" }}>
          Real-Time Stock Price Monitoring Dashboard
        </p>

        <span style={{
          background: isRunning ? "#14532d" : "#7f1d1d",
          color: "white",
          padding: "8px 14px",
          borderRadius: "20px",
          fontSize: "13px",
          fontWeight: "bold",
        }}>
          {isRunning ? "● LIVE STREAM ACTIVE" : "● STREAM PAUSED"}
        </span>
      </div>

      {/* MAIN PRICE CARD */}
      <div style={{
        background: "white",
        borderRadius: "16px",
        padding: "30px",
        marginBottom: "22px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
      }}>
        <p style={{
          color: "#64748b",
          fontWeight: "bold",
          letterSpacing: "1px",
        }}>
          CURRENT STOCK PRICE
        </p>

        <h1 style={{
          fontSize: "48px",
          margin: "10px 0",
          color: "#2563eb",
        }}>
          ₹{currentPrice.toFixed(2)}
        </h1>

        <span style={{
          color: isPositive ? "#16a34a" : "#dc2626",
          fontWeight: "bold",
          fontSize: "17px",
        }}>
          {isPositive ? "▲" : "▼"} ₹
          {Math.abs(priceChange).toFixed(2)}
        </span>

        <p style={{ color: "#64748b" }}>
          Last updated: {lastUpdated}
        </p>
      </div>

      {/* KPI CARDS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "18px",
        marginBottom: "22px",
      }}>

        <div style={cardStyle}>
          <p style={labelStyle}>HIGHEST PRICE</p>
          <h2 style={{ color: "#16a34a" }}>
            ₹{highestPrice.toFixed(2)}
          </h2>
        </div>

        <div style={cardStyle}>
          <p style={labelStyle}>LOWEST PRICE</p>
          <h2 style={{ color: "#dc2626" }}>
            ₹{lowestPrice.toFixed(2)}
          </h2>
        </div>

        <div style={cardStyle}>
          <p style={labelStyle}>PRICE RECORDS</p>
          <h2 style={{ color: "#7c3aed" }}>
            {prices.length} / 5
          </h2>
        </div>
      </div>

      {/* CONTROLS */}
      <div style={{
        background: "white",
        padding: "25px",
        borderRadius: "16px",
        marginBottom: "22px",
      }}>
        <h2>Stream Controls</h2>

        <p style={{ color: "#64748b" }}>
          Start or pause automatic stock price updates.
        </p>

        <div style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
        }}>

          <button
            onClick={() => setIsRunning(!isRunning)}
            style={{
              ...buttonStyle,
              background: isRunning ? "#ea580c" : "#16a34a",
            }}
          >
            {isRunning ? "⏸ Pause Stream" : "▶ Resume Stream"}
          </button>

          <button
            onClick={resetPrices}
            style={{
              ...buttonStyle,
              background: "#2563eb",
            }}
          >
            ↻ Reset Prices
          </button>

        </div>
      </div>

      {/* LIVE PRICE HISTORY */}
      <div style={{
        background: "white",
        padding: "25px",
        borderRadius: "16px",
      }}>
        <h2>📊 Live Price History</h2>

        <p style={{ color: "#64748b" }}>
          Showing the latest 5 stock price records.
        </p>

        {prices.map((price, index) => (
          <div
            key={`${index}-${price}`}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "17px",
              marginTop: "10px",
              background: index === 0 ? "#eff6ff" : "#f8fafc",
              borderRadius: "10px",
              border: "1px solid #e2e8f0",
            }}
          >
            <div>
              <strong>
                {index === 0 ? "🟢 Latest Price" : `Record ${index + 1}`}
              </strong>
              <p style={{
                margin: "5px 0 0",
                color: "#64748b",
                fontSize: "13px",
              }}>
                {index === 0 ? "Most recent update" : "Previous update"}
              </p>
            </div>

            <strong style={{
              color: "#2563eb",
              fontSize: "18px",
            }}>
              ₹{price.toFixed(2)}
            </strong>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div style={{
        textAlign: "center",
        marginTop: "25px",
        color: "#64748b",
      }}>
        <p>React useState + useEffect + setInterval</p>
        <strong>Module 09 • Real-Time Live Streams</strong>
      </div>

    </div>
  );
};

const cardStyle: React.CSSProperties = {
  background: "white",
  padding: "22px",
  borderRadius: "14px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
};

const labelStyle: React.CSSProperties = {
  color: "#64748b",
  fontWeight: "bold",
  fontSize: "13px",
};

const buttonStyle: React.CSSProperties = {
  color: "white",
  border: "none",
  padding: "13px 22px",
  borderRadius: "9px",
  fontWeight: "bold",
  fontSize: "15px",
  cursor: "pointer",
};

export default Mod09_StudentWorkspace;
