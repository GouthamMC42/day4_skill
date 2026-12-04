
import React, { useReducer } from "react";

// ==========================================
// 1. TYPES
// ==========================================

type WalletState = {
  balance: number;
  log: string;
};

type WalletAction =
  | { type: "DEPOSIT_100" }
  | { type: "SPEND_40" }
  | { type: "RESET" };

// ==========================================
// 2. INITIAL STATE
// ==========================================

const initialState: WalletState = {
  balance: 200,
  log: "Wallet started with ₹200",
};

// ==========================================
// 3. WALLET REDUCER
// ==========================================

function walletReducer(
  state: WalletState,
  action: WalletAction
): WalletState {
  switch (action.type) {
    case "DEPOSIT_100":
      return {
        balance: state.balance + 100,
        log: "₹100 deposited successfully!",
      };

    case "SPEND_40":
      if (state.balance < 40) {
        return {
          ...state,
          log: "Transaction failed! Insufficient balance.",
        };
      }

      return {
        balance: state.balance - 40,
        log: "₹40 spent successfully!",
      };

    case "RESET":
      return {
        balance: 200,
        log: "Wallet reset to ₹200",
      };

    default:
      return state;
  }
}

// ==========================================
// 4. MAIN COMPONENT
// ==========================================

export const Mod04_StudentWorkspace: React.FC = () => {
  const [state, dispatch] = useReducer(
    walletReducer,
    initialState
  );

  const transactions = [
    {
      title: "Deposit Money",
      amount: "+ ₹100",
      description: "Add money to your campus wallet",
      type: "DEPOSIT_100" as const,
      icon: "↗",
      color: "#16a779",
    },
    {
      title: "Spend Money",
      amount: "- ₹40",
      description: "Make a campus purchase",
      type: "SPEND_40" as const,
      icon: "↙",
      color: "#4388ef",
    },
  ];

  return (
    <div style={styles.app}>
      <style>{`
        * {
          box-sizing: border-box;
        }

        button {
          transition: all .2s ease;
        }

        button:hover {
          transform: translateY(-3px);
          filter: brightness(1.12);
        }

        button:active {
          transform: scale(.97);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .wallet-content {
          animation: fadeIn .4s ease;
        }
      `}</style>

      <div style={styles.container}>

        {/* HEADER */}

        <header style={styles.header}>
          <div style={styles.brand}>
            <div style={styles.logo}>₹</div>

            <div>
              <h2 style={styles.brandName}>
                CAMPUS<span style={{ color: "#54e5bc" }}>PAY</span>
              </h2>
              <p style={styles.brandSub}>
                STUDENT DIGITAL WALLET
              </p>
            </div>
          </div>

          <div style={styles.status}>
            <span style={styles.statusDot}></span>
            SYSTEM ONLINE
          </div>
        </header>

        {/* HERO */}

        <section style={styles.hero}>
          <span style={styles.eyebrow}>
            YOUR MONEY. YOUR CONTROL.
          </span>

          <h1 style={styles.heroTitle}>
            Campus Wallet<span style={{ color: "#54e5bc" }}>.</span>
          </h1>

          <p style={styles.heroDescription}>
            Manage your campus money with a simple,
            smart and interactive digital wallet.
          </p>
        </section>

        {/* BALANCE CARD */}

        <section className="wallet-content" style={styles.balanceCard}>
          <div style={styles.balanceHeader}>
            <div>
              <p style={styles.cardLabel}>
                AVAILABLE BALANCE
              </p>

              <h2 style={styles.balance}>
                ₹{state.balance}
              </h2>
            </div>

            <div style={styles.cardIcon}>✦</div>
          </div>

          <div style={styles.cardLine}></div>

          <div style={styles.cardFooter}>
            <span>ACCOUNT TYPE</span>
            <strong>STUDENT WALLET</strong>
          </div>
        </section>

        {/* ACTIONS */}

        <section style={styles.section}>
          <span style={styles.eyebrow}>
            01 / WALLET CONTROLS
          </span>

          <h2 style={styles.sectionTitle}>
            Manage Your Money
          </h2>

          <div style={styles.actionGrid}>
            {transactions.map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() =>
                  dispatch({ type: item.type })
                }
                style={{
                  ...styles.actionCard,
                  borderTop: `4px solid ${item.color}`,
                }}
              >
                <div
                  style={{
                    ...styles.actionIcon,
                    background: `${item.color}25`,
                    color: item.color,
                  }}
                >
                  {item.icon}
                </div>

                <strong style={styles.actionTitle}>
                  {item.title}
                </strong>

                <span style={styles.actionAmount}>
                  {item.amount}
                </span>

                <small style={styles.actionDescription}>
                  {item.description}
                </small>
              </button>
            ))}
          </div>

          {/* RESET BUTTON */}

          <button
            type="button"
            onClick={() => dispatch({ type: "RESET" })}
            style={styles.resetButton}
          >
            ↻ RESET WALLET
          </button>
        </section>

        {/* TRANSACTION LOG */}

        <section style={styles.logSection}>
          <div style={styles.logHeader}>
            <div>
              <span style={styles.eyebrow}>
                02 / LIVE ACTIVITY
              </span>

              <h2 style={styles.sectionTitle}>
                Transaction Log
              </h2>
            </div>

            <span style={styles.liveBadge}>
              LIVE UPDATE
            </span>
          </div>

          <div className="wallet-content" style={styles.logCard}>
            <div style={styles.logIcon}>◈</div>

            <div style={{ flex: 1 }}>
              <strong style={styles.logText}>
                {state.log}
              </strong>

              <p style={styles.logSub}>
                Latest wallet activity
              </p>
            </div>

            <span style={styles.logStatus}>
              UPDATED
            </span>
          </div>
        </section>

        {/* REDUCER EXPLANATION */}

        <section style={styles.infoSection}>
          <span style={styles.eyebrow}>
            UNDER THE HOOD
          </span>

          <h2 style={styles.sectionTitle}>
            Powered by useReducer
          </h2>

          <div style={styles.infoGrid}>
            <div style={styles.infoCard}>
              <strong>01. STATE</strong>
              <p>Stores wallet balance and transaction log.</p>
            </div>

            <div style={styles.infoCard}>
              <strong>02. DISPATCH</strong>
              <p>Sends actions to the reducer function.</p>
            </div>

            <div style={styles.infoCard}>
              <strong>03. REDUCER</strong>
              <p>Processes actions using a switch statement.</p>
            </div>
          </div>
        </section>

        {/* FOOTER */}

        <footer style={styles.footer}>
          CAMPUS PAY © 2026
          <p>BUILT WITH REACT useReducer HOOK</p>
          ONE STATE. THREE ACTIONS. COMPLETE CONTROL.
        </footer>

      </div>
    </div>
  );
};

// ==========================================
// 5. STYLES
// ==========================================

const styles: Record<string, React.CSSProperties> = {
  app: {
    minHeight: "100vh",
    background: "#0b1422",
    color: "#ffffff",
    padding: "28px 20px",
    fontFamily: "Arial, sans-serif",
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
    gap: "15px",
    paddingBottom: "23px",
    borderBottom: "1px solid #29384d",
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
  },

  logo: {
    width: "48px",
    height: "48px",
    borderRadius: "14px",
    background: "linear-gradient(135deg,#54e5bc,#3989f5)",
    color: "#102033",
    display: "grid",
    placeItems: "center",
    fontSize: "25px",
    fontWeight: 900,
  },

  brandName: {
    margin: 0,
    fontSize: "21px",
    fontWeight: 900,
  },

  brandSub: {
    color: "#8da0b8",
    fontSize: "9px",
    letterSpacing: "2px",
    margin: "5px 0 0",
  },

  status: {
    background: "#17382f",
    color: "#54e5bc",
    padding: "10px 15px",
    borderRadius: "30px",
    fontSize: "10px",
    fontWeight: 900,
  },

  statusDot: {
    display: "inline-block",
    width: "7px",
    height: "7px",
    background: "#54e5bc",
    borderRadius: "50%",
    marginRight: "8px",
  },

  hero: {
    padding: "38px 0 28px",
  },

  eyebrow: {
    color: "#54e5bc",
    fontSize: "10px",
    fontWeight: 900,
    letterSpacing: "2px",
  },

  heroTitle: {
    fontSize: "clamp(35px,6vw,55px)",
    fontWeight: 900,
    margin: "12px 0",
    letterSpacing: "-2px",
  },

  heroDescription: {
    color: "#9aacc0",
    fontSize: "14px",
    lineHeight: 1.7,
  },

  balanceCard: {
    background: "linear-gradient(125deg,#164b4b,#17435a,#172c47)",
    border: "1px solid #397a72",
    borderRadius: "22px",
    padding: "30px",
    boxShadow: "0 18px 45px rgba(0,0,0,.25)",
  },

  balanceHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardLabel: {
    color: "#a9ceca",
    fontSize: "11px",
    letterSpacing: "2px",
    fontWeight: 800,
  },

  balance: {
    fontSize: "clamp(40px,7vw,56px)",
    margin: "12px 0",
    fontWeight: 900,
  },

  cardIcon: {
    fontSize: "45px",
    color: "#54e5bc",
  },

  cardLine: {
    height: "1px",
    background: "rgba(255,255,255,.2)",
    margin: "20px 0",
  },

  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    color: "#b1cece",
    fontSize: "10px",
    letterSpacing: "1px",
  },

  section: {
    marginTop: "38px",
  },

  sectionTitle: {
    fontSize: "23px",
    fontWeight: 900,
    margin: "10px 0 20px",
  },

  actionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: "16px",
  },

  actionCard: {
    background: "#172438",
    border: "1px solid #34465c",
    borderRadius: "15px",
    padding: "22px",
    minHeight: "180px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "11px",
    color: "white",
    cursor: "pointer",
    textAlign: "left",
  },

  actionIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "12px",
    display: "grid",
    placeItems: "center",
    fontSize: "24px",
    fontWeight: 900,
  },

  actionTitle: {
    fontSize: "16px",
  },

  actionAmount: {
    color: "#54e5bc",
    fontSize: "18px",
    fontWeight: 900,
  },

  actionDescription: {
    color: "#91a5bd",
    fontSize: "11px",
  },

  resetButton: {
    width: "100%",
    marginTop: "15px",
    padding: "15px",
    border: "1px solid #e16b7b",
    background: "#3b202d",
    color: "#ff8495",
    borderRadius: "12px",
    fontWeight: 900,
    cursor: "pointer",
    letterSpacing: "1px",
  },

  logSection: {
    marginTop: "38px",
  },

  logHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
  },

  liveBadge: {
    background: "#17382f",
    color: "#54e5bc",
    padding: "9px 13px",
    borderRadius: "20px",
    fontSize: "9px",
    fontWeight: 900,
  },

  logCard: {
    background: "#172438",
    border: "1px solid #34465c",
    borderRadius: "15px",
    padding: "20px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  logIcon: {
    width: "42px",
    height: "42px",
    borderRadius: "12px",
    background: "#203b4d",
    color: "#54e5bc",
    display: "grid",
    placeItems: "center",
    fontSize: "23px",
  },

  logText: {
    color: "#ffffff",
    fontSize: "13px",
  },

  logSub: {
    color: "#91a5bd",
    fontSize: "10px",
    margin: "6px 0 0",
  },

  logStatus: {
    color: "#54e5bc",
    fontSize: "9px",
    fontWeight: 900,
  },

  infoSection: {
    marginTop: "38px",
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
    gap: "13px",
  },

  infoCard: {
    background: "#172438",
    border: "1px solid #34465c",
    borderRadius: "13px",
    padding: "18px",
  },

  footer: {
    textAlign: "center",
    borderTop: "1px solid #29384d",
    marginTop: "45px",
    padding: "28px 10px",
    color: "#54e5bc",
    fontSize: "10px",
    letterSpacing: "2px",
    lineHeight: 2,
    fontWeight: 800,
  },
};

export { walletReducer, initialState };

export default Mod04_StudentWorkspace;
