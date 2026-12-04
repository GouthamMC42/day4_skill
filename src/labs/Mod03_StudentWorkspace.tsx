
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

// ==================================================
// 1. TYPES
// ==================================================

type AlertType = "success" | "error" | "info";

type UserContextType = {
  user: string | null;
  login: (name: string) => void;
  logout: () => void;
};

type AlertContextType = {
  showAlert: (message: string, type?: AlertType) => void;
};

// ==================================================
// 2. CONTEXT CREATION
// ==================================================

const UserContext = createContext<UserContextType | null>(null);

const AlertContext = createContext<AlertContextType | null>(null);

// ==================================================
// 3. SHARED STYLES
// ==================================================

const panelStyle: React.CSSProperties = {
  background: "#172337",
  border: "1px solid #344963",
  borderRadius: "19px",
  padding: "25px",
};

const eyebrowStyle: React.CSSProperties = {
  color: "#54e5bc",
  fontSize: "10px",
  fontWeight: 900,
  letterSpacing: "2px",
};

const headingStyle: React.CSSProperties = {
  color: "white",
  fontSize: "24px",
  fontWeight: 900,
  margin: "12px 0",
};

const paragraphStyle: React.CSSProperties = {
  color: "#9aacc0",
  fontSize: "13px",
  lineHeight: 1.8,
};

const statCardStyle: React.CSSProperties = {
  background: "#172337",
  border: "1px solid #344963",
  borderRadius: "16px",
  padding: "22px",
  minHeight: "140px",
};

const buttonStyle = (
  background: string,
  color: string
): React.CSSProperties => ({
  background,
  color,
  border: "none",
  borderRadius: "10px",
  padding: "14px 19px",
  fontWeight: 800,
  fontSize: "12px",
  cursor: "pointer",
});

// ==================================================
// 4. CUSTOM HOOKS
// ==================================================

const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be inside UserContext.Provider");
  }

  return context;
};

const useAlert = () => {
  const context = useContext(AlertContext);

  if (!context) {
    throw new Error("useAlert must be inside AlertContext.Provider");
  }

  return context;
};

// ==================================================
// 5. ACTION BUTTON
// ==================================================

type ActionButtonProps = {
  children: React.ReactNode;
  onClick: () => void;
  background?: string;
  color?: string;
};

const ActionButton: React.FC<ActionButtonProps> = ({
  children,
  onClick,
  background = "#54e5bc",
  color = "#102033",
}) => (
  <button
    type="button"
    onClick={onClick}
    style={buttonStyle(background, color)}
  >
    {children}
  </button>
);

// ==================================================
// 6. TOAST NOTIFICATION
// ==================================================

type ToastProps = {
  message: string;
  type: AlertType;
  onClose: () => void;
};

const Toast: React.FC<ToastProps> = ({
  message,
  type,
  onClose,
}) => {
  const config = {
    success: { icon: "✓", color: "#54e5bc", title: "SUCCESS" },
    error: { icon: "✕", color: "#ff647c", title: "ERROR" },
    info: { icon: "ℹ", color: "#55aaff", title: "INFORMATION" },
  };

  const current = config[type];

  return (
    <div
      role="status"
      style={{
        position: "fixed",
        top: "22px",
        right: "22px",
        zIndex: 9999,
        width: "min(360px, calc(100vw - 44px))",
        background: "#172337",
        border: `1px solid ${current.color}`,
        borderLeft: `5px solid ${current.color}`,
        borderRadius: "14px",
        padding: "17px",
        color: "white",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        boxShadow: "0 15px 40px rgba(0,0,0,.4)",
        animation: "toastSlide .3s ease",
      }}
    >
      <strong style={{ color: current.color, fontSize: "23px" }}>
        {current.icon}
      </strong>

      <div style={{ flex: 1 }}>
        <strong style={{ fontSize: "12px" }}>
          {current.title}
        </strong>

        <p style={{ color: "#b9c8d9", fontSize: "12px", margin: "5px 0 0" }}>
          {message}
        </p>
      </div>

      <button
        type="button"
        aria-label="Close notification"
        onClick={onClose}
        style={{
          background: "transparent",
          border: "none",
          color: "white",
          fontSize: "21px",
          cursor: "pointer",
        }}
      >
        ×
      </button>
    </div>
  );
};

// ==================================================
// 7. HEADER BAR
// ==================================================

const HeaderBar: React.FC = () => {
  const { user, logout } = useUser();
  const { showAlert } = useAlert();

  const handleLogout = () => {
    logout();
    showAlert("You have successfully logged out!", "info");
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        padding: "20px 0",
        borderBottom: "1px solid #344963",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "14px",
            background: "linear-gradient(135deg,#54e5bc,#55aaff)",
            display: "grid",
            placeItems: "center",
            color: "#102033",
            fontWeight: 900,
            fontSize: "24px",
          }}
        >
          N
        </div>

        <div>
          <h2 style={{ color: "white", margin: 0 }}>
            NEXUS<span style={{ color: "#54e5bc" }}>.</span>
          </h2>
          <span style={{ color: "#849ab2", fontSize: "9px", letterSpacing: "3px" }}>
            STUDENT PORTAL
          </span>
        </div>
      </div>

      {user ? (
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{ textAlign: "right" }}>
            <span style={{ color: "#54e5bc", fontSize: "10px" }}>
              LOGGED IN AS
            </span>
            <div style={{ color: "white", fontWeight: 800 }}>
              {user}
            </div>
          </div>

          <ActionButton
            background="#ff647c"
            color="white"
            onClick={handleLogout}
          >
            Logout ↗
          </ActionButton>
        </div>
      ) : (
        <span
          style={{
            background: "#422a34",
            color: "#ff8395",
            padding: "11px 17px",
            borderRadius: "30px",
            fontSize: "11px",
            fontWeight: 900,
          }}
        >
          ● GUEST MODE
        </span>
      )}
    </header>
  );
};

// ==================================================
// 8. LOGIN PANEL
// ==================================================

const LoginPanel: React.FC = () => {
  const [name, setName] = useState("");

  const { user, login } = useUser();
  const { showAlert } = useAlert();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanName = name.trim();

    if (!cleanName) {
      showAlert("Please enter your name first!", "error");
      return;
    }

    login(cleanName);
    setName("");

    showAlert(`Welcome to NEXUS, ${cleanName}!`, "success");
  };

  if (user) return null;

  return (
    <section style={{ ...panelStyle, marginTop: "25px" }}>
      <span style={eyebrowStyle}>01 / ACCOUNT ACCESS</span>

      <h2 style={headingStyle}>Welcome Back.</h2>

      <p style={paragraphStyle}>
        Enter your name to unlock your personalized student dashboard.
      </p>

      <form
        onSubmit={handleLogin}
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginTop: "22px",
        }}
      >
        <input
          type="text"
          name="username"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name..."
          style={{
            flex: "1 1 220px",
            minWidth: 0,
            padding: "15px",
            background: "#0c1727",
            border: "1px solid #344963",
            borderRadius: "11px",
            color: "white",
            fontSize: "14px",
          }}
        />

        <button
          type="submit"
          style={buttonStyle("#54e5bc", "#102033")}
        >
          Login Now →
        </button>
      </form>
    </section>
  );
};

// ==================================================
// 9. STUDENT DASHBOARD
// ==================================================

const StudentDashboard: React.FC = () => {
  const { user } = useUser();
  const { showAlert } = useAlert();

  const stats = [
    { icon: "🎓", title: "Student Status", value: "Active" },
    { icon: "📚", title: "Learning Space", value: "Unlocked" },
    { icon: "⚡", title: "Account Access", value: "Verified" },
  ];

  return (
    <main style={{ marginTop: "35px" }}>
      <span style={eyebrowStyle}>YOUR PERSONAL WORKSPACE</span>

      <h1
        style={{
          color: "white",
          fontSize: "clamp(32px,5vw,52px)",
          fontWeight: 900,
          margin: "12px 0",
          lineHeight: 1.15,
        }}
      >
        {user ? `Hello, ${user}!` : "Your Future Starts Here."}
      </h1>

      <p style={paragraphStyle}>
        {user
          ? "Welcome to your personalized student workspace."
          : "Sign in to unlock your personalized student experience."}
      </p>

      {!user ? (
        <div
          style={{
            marginTop: "25px",
            padding: "20px",
            background: "#172337",
            border: "1px dashed #455a72",
            borderRadius: "15px",
            color: "#b5c6d8",
          }}
        >
          🔒 Your dashboard features will be available after login.
        </div>
      ) : (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
              gap: "17px",
              marginTop: "28px",
            }}
          >
            {stats.map((item) => (
              <div key={item.title} style={statCardStyle}>
                <div style={{ fontSize: "27px" }}>{item.icon}</div>
                <p style={{ color: "#91a5bc", fontSize: "12px" }}>
                  {item.title}
                </p>
                <h3 style={{ color: "#54e5bc", margin: 0 }}>
                  {item.value}
                </h3>
              </div>
            ))}
          </div>

          <section style={{ ...panelStyle, marginTop: "25px" }}>
            <span style={eyebrowStyle}>02 / QUICK ACTIONS</span>

            <h2 style={headingStyle}>Manage Your Account</h2>

            <p style={paragraphStyle}>
              Test the live notification system using these actions.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))",
                gap: "13px",
                marginTop: "22px",
              }}
            >
              <ActionButton
                onClick={() =>
                  showAlert("Your profile was saved successfully!", "success")
                }
              >
                💾 Save Profile
              </ActionButton>

              <ActionButton
                background="#338df5"
                color="white"
                onClick={() =>
                  showAlert("Attendance marked successfully!", "success")
                }
              >
                ✓ Mark Attendance
              </ActionButton>

              <ActionButton
                background="#ff647c"
                color="white"
                onClick={() =>
                  showAlert("Something went wrong. Please try again!", "error")
                }
              >
                ⚠ Test Error Toast
              </ActionButton>
            </div>
          </section>
        </>
      )}
    </main>
  );
};

// ==================================================
// 10. MAIN APP - TWO CONTEXT PROVIDERS
// ==================================================

export const Mod03_StudentWorkspace: React.FC = () => {
  const [user, setUser] = useState<string | null>(null);

  const [toast, setToast] = useState<{
    message: string;
    type: AlertType;
  } | null>(null);

  const login = (name: string) => {
    setUser(name);
  };

  const logout = () => {
    setUser(null);
  };

  const showAlert = (
    message: string,
    type: AlertType = "info"
  ) => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      <AlertContext.Provider value={{ showAlert }}>
        <div
          style={{
            minHeight: "100vh",
            background: "#0b1421",
            padding: "25px",
            fontFamily: "Arial, sans-serif",
            boxSizing: "border-box",
          }}
        >
          <style>{`
            * { box-sizing: border-box; }

            button {
              transition: all 0.2s ease;
            }

            button:hover {
              filter: brightness(1.12);
              transform: translateY(-2px);
            }

            input:focus {
              border-color: #54e5bc !important;
              outline: none;
            }

            @keyframes toastSlide {
              from {
                opacity: 0;
                transform: translateX(35px);
              }
              to {
                opacity: 1;
                transform: translateX(0);
              }
            }
          `}</style>

          <div style={{ maxWidth: "1100px", margin: "auto" }}>
            <HeaderBar />

            <LoginPanel />

            <StudentDashboard />

            <footer
              style={{
                textAlign: "center",
                borderTop: "1px solid #293b50",
                marginTop: "50px",
                padding: "30px 10px",
                color: "#71869e",
                fontSize: "10px",
                letterSpacing: "2px",
                lineHeight: 2,
              }}
            >
              NEXUS STUDENT PORTAL © 2026
              <br />
              POWERED BY REACT MULTI-CONTEXT API
            </footer>
          </div>

          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}
        </div>
      </AlertContext.Provider>
    </UserContext.Provider>
  );
};

export default Mod03_StudentWorkspace;
