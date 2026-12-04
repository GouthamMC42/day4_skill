
import React, { useState } from "react";

// ============================================
// ATOM 1 - PLAN BADGE
// ============================================

type PlanBadgeProps = {
  text: string;
  color: "green" | "blue" | "gold";
};

const PlanBadge: React.FC<PlanBadgeProps> = ({ text, color }) => {
  const colors = {
    green: { bg: "#163c2b", text: "#7cffb2" },
    blue: { bg: "#172c4b", text: "#78baff" },
    gold: { bg: "#493819", text: "#ffd477" },
  };

  return (
    <span
      style={{
        background: colors[color].bg,
        color: colors[color].text,
        padding: "7px 13px",
        borderRadius: "30px",
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "1.5px",
        display: "inline-block",
        width: "fit-content",
      }}
    >
      {text}
    </span>
  );
};

// ============================================
// ATOM 2 - ACTION BUTTON
// ============================================

type ActionButtonProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  active,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "15px",
        borderRadius: "12px",
        border: active ? "1px solid #72ffae" : "none",
        background: active
          ? "rgba(114,255,174,0.12)"
          : "linear-gradient(100deg,#a3ff6f,#42e695)",
        color: active ? "#72ffae" : "#07130c",
        fontWeight: 900,
        fontSize: "14px",
        letterSpacing: "0.5px",
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}
    >
      {label}
    </button>
  );
};

// ============================================
// MOLECULE - PLAN CARD
// ============================================

type PlanCardProps = {
  title: string;
  price: string;
  period: string;
  description: string;
  badge: string;
  color: "green" | "blue" | "gold";
  features: string[];
  active: boolean;
  featured?: boolean;
  onClick: () => void;
};

const PlanCard: React.FC<PlanCardProps> = ({
  title,
  price,
  period,
  description,
  badge,
  color,
  features,
  active,
  featured = false,
  onClick,
}) => {
  return (
    <div
      style={{
        position: "relative",
        background: featured
          ? "linear-gradient(145deg,#172b26,#101c1b)"
          : "linear-gradient(145deg,#171d25,#10151c)",
        border: featured
          ? "1px solid #70ffac"
          : active
          ? "1px solid #70ffac"
          : "1px solid #303b47",
        borderRadius: "22px",
        padding: "28px",
        display: "flex",
        flexDirection: "column",
        gap: "17px",
        boxShadow: featured
          ? "0 15px 50px rgba(68,255,145,0.12)"
          : "0 10px 30px rgba(0,0,0,0.2)",
        transition: "transform 0.25s, border 0.25s",
        minHeight: "430px",
      }}
    >
      {featured && (
        <div
          style={{
            position: "absolute",
            top: "-13px",
            right: "20px",
            background: "#a3ff6f",
            color: "#08140c",
            padding: "7px 15px",
            borderRadius: "20px",
            fontSize: "10px",
            fontWeight: 900,
            letterSpacing: "1px",
          }}
        >
          ★ MOST POPULAR
        </div>
      )}

      <PlanBadge text={badge} color={color} />

      <div>
        <h2
          style={{
            color: "#f3f7fa",
            fontSize: "23px",
            fontWeight: 900,
            margin: "0 0 9px",
          }}
        >
          {title}
        </h2>

        <p
          style={{
            color: "#8d9ba8",
            fontSize: "13px",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          {description}
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
        <span
          style={{
            color: "#a3ff6f",
            fontSize: "36px",
            fontWeight: 900,
          }}
        >
          {price}
        </span>
        <span style={{ color: "#89949e", fontSize: "12px" }}>
          {period}
        </span>
      </div>

      <div
        style={{
          height: "1px",
          background: "#303a43",
        }}
      />

      <div style={{ flex: 1 }}>
        <p
          style={{
            color: "#b5c0ca",
            fontSize: "12px",
            fontWeight: 800,
            letterSpacing: "1px",
          }}
        >
          WHAT'S INCLUDED
        </p>

        {features.map((feature, index) => (
          <p
            key={index}
            style={{
              color: "#d0d8df",
              fontSize: "13px",
              margin: "13px 0",
            }}
          >
            <span style={{ color: "#a3ff6f", marginRight: "10px" }}>
              ✓
            </span>
            {feature}
          </p>
        ))}
      </div>

      <ActionButton
        label={active ? "✓ MEMBER ACTIVE — LEAVE" : "GET STARTED →"}
        active={active}
        onClick={onClick}
      />
    </div>
  );
};

// ============================================
// MAIN PAGE - NEON FITNESS CLUB
// ============================================

export const Mod01_StudentWorkspace: React.FC = () => {
  const [joinedPlans, setJoinedPlans] = useState<string[]>([]);

  const plans = [
    {
      id: "starter",
      title: "Starter",
      price: "₹499",
      period: "/ month",
      badge: "BEGINNER",
      color: "blue" as const,
      description: "Your fitness journey starts here. Build consistency.",
      features: [
        "Gym equipment access",
        "Basic workout programs",
        "Locker facility",
        "Weekly fitness tracking",
      ],
    },
    {
      id: "pro",
      title: "Pro Athlete",
      price: "₹999",
      period: "/ month",
      badge: "ELITE ACCESS",
      color: "green" as const,
      description: "Take your performance to another level.",
      features: [
        "Unlimited gym access",
        "Personal trainer sessions",
        "Group fitness classes",
        "Nutrition consultation",
        "Progress analytics",
      ],
    },
    {
      id: "elite",
      title: "Black Edition",
      price: "₹1499",
      period: "/ month",
      badge: "EXCLUSIVE",
      color: "gold" as const,
      description: "The ultimate experience for serious athletes.",
      features: [
        "Everything in Pro",
        "Dedicated personal coach",
        "Premium recovery zone",
        "Priority reservations",
        "Custom fitness strategy",
      ],
    },
  ];

  const togglePlan = (id: string) => {
    setJoinedPlans((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#090e13",
        color: "white",
        fontFamily: "Arial, sans-serif",
        padding: "35px 22px",
        boxSizing: "border-box",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        .neon-card:hover {
          transform: translateY(-8px);
          border-color: #a3ff6f;
        }
        .neon-btn:hover {
          filter: brightness(1.15);
          transform: scale(1.02);
        }
        @keyframes pulse {
          0%,100% { opacity: 1; }
          50% { opacity: .45; }
        }
        .live-dot {
          animation: pulse 1.5s infinite;
        }
      `}</style>

      <div style={{ maxWidth: "1150px", margin: "auto" }}>

        {/* NAVIGATION */}

        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
            paddingBottom: "28px",
            borderBottom: "1px solid #29323c",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                background: "#a3ff6f",
                color: "#07130c",
                width: "43px",
                height: "43px",
                borderRadius: "12px",
                display: "grid",
                placeItems: "center",
                fontSize: "23px",
                fontWeight: 900,
              }}
            >
              N
            </div>

            <div>
              <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 900 }}>
                NEON<span style={{ color: "#a3ff6f" }}>FIT</span>
              </h2>
              <span
                style={{
                  color: "#788894",
                  fontSize: "9px",
                  letterSpacing: "3px",
                }}
              >
                FITNESS CLUB
              </span>
            </div>
          </div>

          <span
            style={{
              color: "#a3ff6f",
              fontSize: "11px",
              letterSpacing: "2px",
              fontWeight: 800,
            }}
          >
            ● YOUR FITNESS. YOUR RULES.
          </span>
        </nav>

        {/* HERO SECTION */}

        <section
          style={{
            padding: "65px 10px 45px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "9px 18px",
              border: "1px solid #37533e",
              borderRadius: "30px",
              color: "#a3ff6f",
              fontSize: "11px",
              fontWeight: 900,
              letterSpacing: "2px",
              marginBottom: "22px",
            }}
          >
            ⚡ THE NEXT LEVEL STARTS HERE
          </div>

          <h1
            style={{
              fontSize: "clamp(38px, 7vw, 76px)",
              fontWeight: 1000,
              lineHeight: 1.05,
              margin: "0 auto",
              maxWidth: "850px",
              letterSpacing: "-3px",
            }}
          >
            BUILD YOUR
            <br />
            <span style={{ color: "#a3ff6f" }}>STRONGER SELF.</span>
          </h1>

          <p
            style={{
              color: "#8e9aa5",
              fontSize: "15px",
              lineHeight: 1.8,
              maxWidth: "550px",
              margin: "22px auto",
            }}
          >
            No shortcuts. No excuses. Just progress.
            Choose a membership and transform your fitness journey.
          </p>
        </section>

        {/* LIVE COUNTER */}

        <section
          style={{
            background: "linear-gradient(110deg,#14271e,#14212a)",
            border: "1px solid #365542",
            borderRadius: "18px",
            padding: "22px",
            marginBottom: "45px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
          }}
        >
          <div>
            <div
              style={{
                color: "#a3ff6f",
                fontSize: "11px",
                letterSpacing: "2px",
                fontWeight: 900,
              }}
            >
              LIVE MEMBERSHIP TRACKER
            </div>

            <h2 style={{ fontSize: "20px", margin: "8px 0 0" }}>
              Your Fitness Journey
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  color: "#a3ff6f",
                  fontSize: "35px",
                  fontWeight: 900,
                }}
              >
                {joinedPlans.length}
                <span style={{ color: "#82918a", fontSize: "20px" }}>
                  /3
                </span>
              </div>
              <span style={{ color: "#9ba9a2", fontSize: "11px" }}>
                PLANS JOINED
              </span>
            </div>

            <div
              className="live-dot"
              style={{
                background: "#a3ff6f",
                width: "11px",
                height: "11px",
                borderRadius: "50%",
                boxShadow: "0 0 15px #a3ff6f",
              }}
            />
          </div>
        </section>

        {/* MEMBERSHIP PLANS */}

        <section>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              flexWrap: "wrap",
              gap: "15px",
              marginBottom: "30px",
            }}
          >
            <div>
              <p
                style={{
                  color: "#a3ff6f",
                  fontSize: "11px",
                  fontWeight: 900,
                  letterSpacing: "3px",
                }}
              >
                MEMBERSHIP PROGRAMS
              </p>

              <h2
                style={{
                  fontSize: "clamp(26px, 4vw, 36px)",
                  margin: "8px 0",
                  fontWeight: 900,
                }}
              >
                Choose Your Weapon.
              </h2>
            </div>

            <p style={{ color: "#81909b", fontSize: "12px" }}>
              03 PLANS • ONE GOAL • ZERO LIMITS
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,270px),1fr))",
              gap: "22px",
              alignItems: "stretch",
            }}
          >
            {plans.map((plan) => (
              <div className="neon-card" key={plan.id}>
                <PlanCard
                  title={plan.title}
                  price={plan.price}
                  period={plan.period}
                  badge={plan.badge}
                  color={plan.color}
                  description={plan.description}
                  features={plan.features}
                  active={joinedPlans.includes(plan.id)}
                  featured={plan.id === "pro"}
                  onClick={() => togglePlan(plan.id)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM CTA */}

        <section
          style={{
            marginTop: "55px",
            padding: "35px 20px",
            textAlign: "center",
            borderTop: "1px solid #29323c",
          }}
        >
          <h2 style={{ fontSize: "25px", fontWeight: 900 }}>
            DON'T WISH FOR IT. <span style={{ color: "#a3ff6f" }}>WORK FOR IT.</span>
          </h2>

          <p style={{ color: "#7f8d99", fontSize: "12px" }}>
            NEONFIT FITNESS CLUB © 2026 | POWERED BY YOUR DISCIPLINE
          </p>

          <p
            style={{
              color: "#50616e",
              fontSize: "10px",
              letterSpacing: "2px",
              marginTop: "25px",
            }}
          >
            ATOMS → MOLECULES → ORGANISMS
          </p>
        </section>

      </div>
    </div>
  );
};

export default Mod01_StudentWorkspace;
