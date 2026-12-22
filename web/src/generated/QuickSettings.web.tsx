import React, { useState } from "react";
import { useTheme } from "./theme.web";
export const QuickSettings = () => {
    const { bg, border, colors } = useTheme();
    const [projectName, setProjectName] = useState("Acme Mobile");
    const [notifications, setNotifications] = useState(true);
    return (<article style={{
        backgroundColor: "#ffffff",
        borderRadius: "0px",
        border: "1px solid #e5e7eb",
        boxShadow: "none",
        padding: "24px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px"
    }}>
        <h3 style={{
        fontFamily: "Parkinsans"
    }}>Workspace Settings</h3>

        <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        width: "100%"
    }}><label style={{
        fontSize: "13px",
        fontWeight: "600",
        color: "#374151",
        fontFamily: "Parkinsans"
    }}>Project Name</label><input value={projectName} onChange={e => setProjectName(e.target.value)} placeholder="Enter project name..." style={{
        width: "100%",
        borderRadius: "0px",
        border: "1px solid #d1d5db",
        padding: "10px 14px",
        fontSize: "14px",
        boxSizing: "border-box",
        outline: "none",
        fontFamily: "Parkinsans"
    }}/></div>

        <label style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        width: "100%",
        cursor: false ? "not-allowed" : "pointer",
        opacity: false ? 0.5 : 1,
        userSelect: "none"
    }}>
      
      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        <span style={{ fontSize: "14px", fontWeight: "600", color: "#111827" }}>{"Push Notifications"}</span>
        <span style={{ fontSize: "12px", color: "#6b7280" }}>{"Receive build and release updates"}</span>
      </span>
      <input type="checkbox" role="switch" aria-checked={notifications} checked={notifications} disabled={false} onChange={e => (setNotifications)(e.target.checked)} style={{ display: "none" }}/>
      <span style={{
        width: "44px",
        height: "24px",
        borderRadius: "0px",
        backgroundColor: notifications ? ((typeof ({ false: border.default, true: colors.secondary[500] }) === "string" ? ({ false: border.default, true: colors.secondary[500] }) : (({ false: border.default, true: colors.secondary[500] })?.true || "#e3ff00"))) : ((typeof ({ false: border.default, true: colors.secondary[500] }) === "object" && ({ false: border.default, true: colors.secondary[500] })?.false ? ({ false: border.default, true: colors.secondary[500] }).false : "#cbd5e1")),
        transition: "background-color 0.2s ease",
        position: "relative",
        display: "inline-block",
        flexShrink: 0
    }}>
        <span style={{
        width: "18px",
        height: "18px",
        borderRadius: "0px",
        backgroundColor: "#ffffff",
        position: "absolute",
        top: "3px",
        left: notifications ? "23px" : "3px",
        transition: "left 0.2s ease",
        boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.2)"
    }}/>
      </span>
    </label>

        <button onClick={() => { }} style={{
        backgroundColor: colors.secondary[500],
        color: colors.primary[500],
        border: "1px solid #a2acb9",
        padding: "10px 16px",
        fontSize: "16px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontWeight: "600",
        borderRadius: "0px",
        whiteSpace: "nowrap",
        flexShrink: "0",
        fontFamily: "Parkinsans",
        borderColor: colors.secondary[500]
    }}>
          Save Preferences
        </button>
      </div>
    </article>);
};
