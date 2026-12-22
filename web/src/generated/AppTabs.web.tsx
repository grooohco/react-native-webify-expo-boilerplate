import React, { useState } from "react";
function __WebifyTabShell(__props: any) {
  const { items = [], activeId, initialTab, onChange, variant = "default", bg = "#ffffff", activePill = "#fdffeb", inactivePill = "transparent", activeText = "#e3ff00", inactiveText = "#64748b", fontFamily = "inherit", borderColor = "#e5e7eb", hideOnNested = false, pillRadius = "9999px", renderChild } = __props;
  const [__internalTab, __setInternalTab] = React.useState(initialTab);
  const __currentId = activeId !== undefined ? activeId : __internalTab;
  const [__stacks, __setStacks] = React.useState<Record<string, Array<{ route: string; params?: any }>>>(() => {
    const init: Record<string, Array<{ route: string; params?: any }>> = {};
    items.forEach((it: any) => {
      const rootR = it.initialRoute ?? (it.routes ? Object.keys(it.routes)[0] : "index");
      init[it.id] = [{ route: rootR }];
    });
    return init;
  });
  const __selectTab = (id: string) => {
    if (activeId === undefined) __setInternalTab(id);
    onChange?.(id);
  };
  const __activeItem = items.find((i: any) => i.id === __currentId) || items[0];
  const __activeStack = __stacks[__currentId] || [{ route: __activeItem?.initialRoute ?? "index" }];
  const __entry = __activeStack[__activeStack.length - 1] || { route: "index" };
  const __nav = {
    push: (route: string, params?: any) => __setStacks((prev) => ({ ...prev, [__currentId]: [...(prev[__currentId] || [{ route: "index" }]), { route, params }] })),
    pop: () => __setStacks((prev) => { const c = prev[__currentId] || []; return c.length <= 1 ? prev : { ...prev, [__currentId]: c.slice(0, -1) }; }),
    popToTop: () => __setStacks((prev) => { const c = prev[__currentId] || []; return c.length <= 1 ? prev : { ...prev, [__currentId]: [c[0]] }; }),
    reset: (route: string, params?: any) => __setStacks((prev) => ({ ...prev, [__currentId]: [{ route, params }] })),
    switchTab: __selectTab,
    canGoBack: __activeStack.length > 1,
    currentRoute: __entry.route,
    params: __entry.params,
    stackDepth: __activeStack.length,
  };
  const __routeFn = __activeItem?.routes?.[__entry.route];
  const __page = renderChild ? renderChild(__currentId, __nav) : (__routeFn ? __routeFn(__nav) : (__activeItem?.render ? __activeItem.render(__nav) : (__activeItem?.content ?? null)));
  const __showBar = !(hideOnNested && __activeStack.length > 1);
  const __isFloating = variant === "floating";
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, height: "100%", minHeight: "320px", overflow: "hidden" }}>
      <main style={{ flex: 1, overflowY: "auto", minHeight: 0 }}>{__page}</main>
      {__showBar && (
        <nav aria-label="Bottom Navigation" style={{ display: "flex", alignItems: "center", justifyContent: "space-around", padding: "8px 12px", backgroundColor: bg, borderTop: __isFloating ? "none" : ("1px solid " + borderColor), border: __isFloating ? ("1px solid " + borderColor) : undefined, borderRadius: __isFloating ? "9999px" : undefined, margin: __isFloating ? "8px 16px 12px" : undefined, boxShadow: __isFloating ? "0 8px 20px -4px rgba(15, 23, 42, 0.14)" : undefined, width: __isFloating ? "calc(100% - 32px)" : "100%", boxSizing: "border-box", flexShrink: 0, position: "sticky", bottom: 0, zIndex: 50 }}>
          {items.map((item: any) => {
            const isActive = item.id === __currentId;
            return (
              <button key={item.id} type="button" disabled={item.disabled} onClick={() => !item.disabled && __selectTab(item.id)} style={{ background: "none", border: "none", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", cursor: item.disabled ? "not-allowed" : "pointer", opacity: item.disabled ? 0.4 : 1, color: isActive ? activeText : inactiveText, fontFamily, fontWeight: isActive ? "600" : "500", fontSize: "12px", position: "relative", padding: "4px 8px", backgroundColor: "transparent", transition: "all 0.15s ease" }}>
                {item.icon && (
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "4px 16px", borderRadius: pillRadius, backgroundColor: isActive ? activePill : inactivePill, transition: "background-color 0.15s ease" }}>
                    {isActive && item.activeIcon ? item.activeIcon : item.icon}
                  </span>
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
const Alert = { alert: (title: any, message?: any) => { if (typeof window !== "undefined") window.alert([title, message].filter(Boolean).join("\n")); } };
import { useTheme } from "./theme.web";
import { WelcomeCard } from "./WelcomeCard.web";
import { QuickSettings } from "./QuickSettings.web";
export const AppTabs = () => {
    const { bg, text, border, colors } = useTheme();
    const [activeTab, setActiveTab] = useState("home");
    return (<__WebifyTabShell items={[
        {
            id: "home",
            label: "Home",
            icon: (<svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={activeTab === "home" ? colors.secondary[500] : text.muted} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <path d="M9 22V12h6v10"/>
            </svg>),
            render: () => (<div style={{
                display: "flex",
                flexDirection: "column",
                padding: "16px",
                gap: "16px"
            }}>
              <WelcomeCard onGetStarted={() => {
                setActiveTab("profile");
            }}/>
              <QuickSettings />
            </div>),
        },
        {
            id: "profile",
            label: "Profile",
            icon: (<svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={activeTab === "profile" ? colors.secondary[500] : text.muted} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx={12} cy={7} r={4}/>
            </svg>),
            render: () => (<div style={{
                display: "flex",
                flexDirection: "column",
                padding: "16px",
                gap: "16px"
            }}>
              <article style={{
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
                gap: "16px",
                alignItems: "center"
            }}>
                    <figure style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "0px",
                overflow: "hidden",
                backgroundColor: "#e5e7eb",
                fontWeight: "600",
                color: "#4b5563",
                width: "56px",
                height: "56px"
            }}><span style={{
                color: "#374151",
                fontWeight: "700",
                fontSize: "21px",
                lineHeight: "1"
            }}>AM</span></figure>
                    <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px"
            }}>
                      <h3 style={{
                fontFamily: "Parkinsans"
            }}>Alex Morgan</h3>
                      <p style={{
                fontFamily: "Parkinsans",
                fontSize: "13px",
                color: text.secondary
            }}>
                        alex.morgan@webify.dev
                      </p>
                    </div>
                  </div>

                  <hr style={{
                border: "none",
                borderTop: "1px solid #e5e7eb",
                margin: "8px 0",
                width: "100%"
            }}/>

                  <div style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }}>
                    <p style={{
                fontFamily: "Parkinsans",
                fontSize: "13px",
                color: text.secondary
            }}>
                      Plan
                    </p>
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
            }}>Pro</span>
                  </div>

                  <div style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }}>
                    <p style={{
                fontFamily: "Parkinsans",
                fontSize: "13px",
                color: text.secondary
            }}>
                      Target Platforms
                    </p>
                    <p style={{
                fontFamily: "Parkinsans",
                fontSize: "13px",
                color: text.primary
            }}>
                      iOS • Android • Web
                    </p>
                  </div>

                  <button onClick={() => Alert.alert("Profile", "Profile saved!")} style={{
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
                    Edit Profile
                  </button>
                </div>
              </article>
            </div>),
        },
    ] || []} activeId={activeTab} initialTab={(activeTab)} onChange={setActiveTab} variant={"default"} bg={bg.surface} activePill={colors.primary[500]} inactivePill={"transparent"} activeText={colors.secondary[500]} inactiveText={text.muted} fontFamily={"Parkinsans"} borderColor={border.default} hideOnNested={Boolean(false)} pillRadius={"0px"} renderChild={undefined}></__WebifyTabShell>);
};
