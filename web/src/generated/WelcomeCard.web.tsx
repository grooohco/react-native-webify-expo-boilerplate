import React from "react";
import { useTheme } from "./theme.web";
export interface WelcomeCardProps {
    onGetStarted?: () => void;
}
export const WelcomeCard = ({ onGetStarted }: WelcomeCardProps) => {
    const { bg, text, border, colors } = useTheme();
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
        <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap"
    }}>
          <span style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "0px",
        fontWeight: "600",
        backgroundColor: colors.primary[500],
        color: text.brand,
        fontFamily: "Parkinsans",
        fontSize: "12px",
        padding: "4px 10px"
    }}>Expo + Web</span>
          <p style={{
        fontFamily: "Parkinsans",
        fontSize: "11px",
        color: text.muted
    }}>0px Radius • Parkinsans</p>
        </div>

        <h2 style={{
        fontFamily: "Parkinsans"
    }}>Build Once, Ship Everywhere</h2>

        <p style={{
        fontFamily: "Parkinsans",
        fontSize: "15px",
        color: text.secondary,
        whiteSpace: "normal",
        flexShrink: "1"
    }}>
          Write standard React Native UI with your single theme file and compile to zero-runtime React Web.
        </p>

        <button onClick={onGetStarted} style={{
        backgroundColor: "#e3ff00",
        color: text.brand,
        border: "none",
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
        fontFamily: "Parkinsans"
    }}>
          Get Started
        </button>
      </div>
    </article>);
};
