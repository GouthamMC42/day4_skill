
import React from "react";

const Mod07_SettingsPanel: React.FC = () => {
  return (
    <div style={{
      background: "#172b46",
      color: "white",
      padding: "30px",
      borderRadius: "15px",
      marginTop: "20px"
    }}>
      <h2>⚙️ Settings Panel</h2>
      <p>Welcome to your Settings Dashboard!</p>
      <p>🌙 Dark Mode: Active</p>
      <p>🔔 Notifications: Enabled</p>
      <p>🔐 Security: Protected</p>
      <p style={{color: "#55e6c1"}}>
        Successfully loaded using React.lazy()!
      </p>
    </div>
  );
};

export default Mod07_SettingsPanel;
