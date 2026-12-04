
import React, {
  createContext,
  useContext,
  useState,
} from "react";

// ================================================
// 1. CREATE FONT CONTEXT
// ================================================

type FontContextType = {
  size: number;
  toggleSize: () => void;
};

const FontContext = createContext<FontContextType | undefined>(
  undefined
);

// ================================================
// 2. DEEP READER
// Reads Context directly without receiving props
// ================================================

const DeepReader: React.FC = () => {
  const context = useContext(FontContext);

  if (!context) {
    throw new Error("DeepReader must be inside FontContext.Provider");
  }

  const { size, toggleSize } = context;

  return (
    <div
      style={{
        background: "#172337",
        border: "1px solid #344963",
        borderRadius: "20px",
        padding: "28px",
        marginTop: "20px",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <span
            style={{
              color: "#61e7bd",
              fontSize: "11px",
              fontWeight: 900,
              letterSpacing: "2px",
            }}
          >
            LEVEL 03 / DEEP READER
          </span>

          <h2 style={{ fontSize: "24px", margin: "10px 0" }}>
            Your Reading Space
          </h2>
        </div>

        <span
          style={{
            background: "#254b46",
            color: "#76f5ce",
            borderRadius: "30px",
            padding: "9px 15px",
            fontSize: "12px",
            fontWeight: 800,
          }}
        >
          CONTEXT CONNECTED ●
        </span>
      </div>

      {/* FONT SIZE DISPLAY */}

      <div
        style={{
          background: "#101a29",
          padding: "15px",
          borderRadius: "12px",
          margin: "20px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ color: "#a9b8ca", fontSize: "13px" }}>
          CURRENT FONT SIZE
        </span>

        <strong
          style={{
            color: "#61e7bd",
            fontSize: "25px",
          }}
        >
          {size}px
        </strong>
      </div>

      {/* TEXT CHANGES USING CONTEXT */}

      <div
        style={{
          background: "#f4f7fb",
          color: "#172337",
          padding: "24px",
          borderRadius: "14px",
        }}
      >
        <h3 style={{ fontSize: size + 6, marginTop: 0 }}>
          Understanding React Context
        </h3>

        <p
          style={{
            fontSize: size,
            lineHeight: 1.8,
            transition: "font-size 0.2s ease",
          }}
        >
          React Context API allows components to share information
          without passing props manually through every level.
          It makes applications cleaner, easier to maintain and
          more organized.
        </p>

        <p
          style={{
            fontSize: size,
            lineHeight: 1.8,
            transition: "font-size 0.2s ease",
          }}
        >
          When the font size changes, this deeply nested component
          immediately receives the updated value using useContext().
        </p>
      </div>

      {/* TOGGLE BUTTON */}

      <button
        onClick={toggleSize}
        style={{
          marginTop: "20px",
          padding: "15px 22px",
          width: "100%",
          background: "linear-gradient(100deg,#61e7bd,#47b8ed)",
          border: "none",
          borderRadius: "12px",
          color: "#102030",
          fontWeight: 900,
          fontSize: "14px",
          cursor: "pointer",
        }}
      >
        {size === 14
          ? "A+  Switch to Large Font (20px)"
          : "A-  Switch to Normal Font (14px)"}
      </button>

      <p
        style={{
          color: "#92a5ba",
          textAlign: "center",
          fontSize: "12px",
          marginBottom: 0,
        }}
      >
        Updated directly through useContext() — No props passed!
      </p>
    </div>
  );
};

// ================================================
// 3. MIDDLE BOX
// ZERO PROPS - DOES NOT PASS FONT SETTINGS
// ================================================

const MiddleBox: React.FC = () => {
  return (
    <div
      style={{
        border: "1px dashed #7893b0",
        background: "#172337",
        borderRadius: "22px",
        padding: "22px",
        marginTop: "25px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "12px",
        }}
      >
        <span style={{ fontSize: "25px" }}>📦</span>

        <div>
          <h3
            style={{
              color: "white",
              fontSize: "17px",
              margin: 0,
            }}
          >
            Middle Wrapper
          </h3>

          <span style={{ color: "#8fa6bf", fontSize: "11px" }}>
            LEVEL 02 / ZERO PROPS
          </span>
        </div>

        <span
          style={{
            marginLeft: "auto",
            color: "#70e8bc",
            background: "#24453e",
            padding: "7px 10px",
            borderRadius: "20px",
            fontSize: "10px",
            fontWeight: 900,
          }}
        >
          CLEAN COMPONENT
        </span>
      </div>

      <p
        style={{
          color: "#a9b8ca",
          fontSize: "13px",
          lineHeight: 1.7,
        }}
      >
        I don't receive font size or toggle functions as props.
        React Context allows my child to access shared data directly.
      </p>

      {/* No props passed here! */}

      <DeepReader />
    </div>
  );
};

// ================================================
// 4. UNIVERSITY DASHBOARD
// ================================================

const UniversityDashboard: React.FC = () => {
  return (
    <div
      style={{
        maxWidth: "1050px",
        margin: "auto",
      }}
    >
      {/* TOP HEADER */}

      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          paddingBottom: "22px",
          borderBottom: "1px solid #344357",
        }}
      >
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              display: "grid",
              placeItems: "center",
              background: "linear-gradient(135deg,#61e7bd,#47b8ed)",
              color: "#142238",
              fontSize: "23px",
              fontWeight: 900,
            }}
          >
            N
          </div>

          <div>
            <h2
              style={{
                margin: 0,
                color: "white",
                fontSize: "21px",
                fontWeight: 900,
              }}
            >
              NEXUS<span style={{ color: "#61e7bd" }}>.</span>
            </h2>

            <span
              style={{
                color: "#8297ad",
                fontSize: "10px",
                letterSpacing: "2px",
              }}
            >
              SMART STUDENT SPACE
            </span>
          </div>
        </div>

        <span
          style={{
            background: "#1d3939",
            color: "#61e7bd",
            borderRadius: "30px",
            padding: "10px 15px",
            fontSize: "11px",
            fontWeight: 800,
          }}
        >
          ● CONTEXT API ACTIVE
        </span>
      </header>

      {/* HERO */}

      <section style={{ padding: "40px 0 25px" }}>
        <span
          style={{
            color: "#61e7bd",
            fontSize: "11px",
            fontWeight: 900,
            letterSpacing: "3px",
          }}
        >
          REACT CONTEXT LAB / MODULE 02
        </span>

        <h1
          style={{
            color: "white",
            fontSize: "clamp(30px,5vw,48px)",
            fontWeight: 900,
            lineHeight: 1.15,
            margin: "14px 0",
          }}
        >
          One Context.
          <br />
          <span style={{ color: "#61e7bd" }}>
            Unlimited Connections.
          </span>
        </h1>

        <p
          style={{
            color: "#a3b1c1",
            fontSize: "14px",
            lineHeight: 1.8,
            maxWidth: "650px",
          }}
        >
          Experience how React Context broadcasts shared data
          across multiple component levels without prop drilling.
        </p>
      </section>

      {/* COMPONENT TREE */}

      <section
        style={{
          background: "#172337",
          border: "1px solid #344963",
          borderRadius: "20px",
          padding: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <div>
            <span
              style={{
                color: "#61e7bd",
                fontSize: "10px",
                fontWeight: 900,
                letterSpacing: "2px",
              }}
            >
              COMPONENT ARCHITECTURE
            </span>

            <h2 style={{ color: "white", fontSize: "21px" }}>
              How Data Travels
            </h2>
          </div>

          <span
            style={{
              color: "#61e7bd",
              fontSize: "11px",
              background: "#24453e",
              padding: "8px 12px",
              borderRadius: "20px",
              height: "fit-content",
            }}
          >
            3 LEVELS CONNECTED
          </span>
        </div>

        {/* LEVEL 1 */}

        <div
          style={{
            padding: "18px",
            border: "1px solid #397c73",
            background: "#203b43",
            borderRadius: "14px",
          }}
        >
          <span style={{ color: "#61e7bd", fontSize: "11px" }}>
            LEVEL 01 / PROVIDER
          </span>

          <h3 style={{ color: "white", margin: "8px 0" }}>
            🏛️ University App Root
          </h3>

          <p style={{ color: "#b2c5d3", fontSize: "12px", margin: 0 }}>
            Broadcasting shared font settings through FontContext.Provider
          </p>
        </div>

        <div
          style={{
            textAlign: "center",
            color: "#61e7bd",
            fontSize: "25px",
            padding: "7px",
          }}
        >
          ↓
        </div>

        {/* LEVEL 2 AND 3 */}

        <MiddleBox />
      </section>

      {/* FOOTER */}

      <footer
        style={{
          textAlign: "center",
          color: "#75889f",
          fontSize: "11px",
          padding: "30px 0 10px",
        }}
      >
        <p>BUILT WITH REACT CONTEXT API</p>
        <p style={{ letterSpacing: "2px" }}>
          CREATE CONTEXT → PROVIDER → USE CONTEXT
        </p>
      </footer>
    </div>
  );
};

// ================================================
// 5. MAIN COMPONENT - PROVIDER AND STATE
// ================================================

export const Mod02_StudentWorkspace: React.FC = () => {
  const [size, setSize] = useState<number>(14);

  const toggleSize = () => {
    setSize((previous) => (previous === 14 ? 20 : 14));
  };

  return (
    <FontContext.Provider value={{ size, toggleSize }}>
      <div
        style={{
          minHeight: "100vh",
          background: "#0c1421",
          padding: "30px 20px",
          fontFamily: "Arial, sans-serif",
          boxSizing: "border-box",
        }}
      >
        <UniversityDashboard />
      </div>
    </FontContext.Provider>
  );
};

export default Mod02_StudentWorkspace;
