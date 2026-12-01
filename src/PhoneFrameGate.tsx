import { useEffect, useState, type ReactNode } from "react";

// iPhone 16 Pro screen size in CSS pixels
const SCREEN_W = 402;
const SCREEN_H = 874;
const BEZEL = 14; // thickness of the phone's edge
const FRAME_W = SCREEN_W + BEZEL * 2;
const FRAME_H = SCREEN_H + BEZEL * 2;
const PAGE_MARGIN = 32; // breathing room around the phone on screen

function shouldShowFrame() {
  // 1. Only on devices with a mouse/trackpad (laptops, desktops)
  const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  // 2. Only at the top level. Inside the frame's own iframe this is false,
  //    which is what stops the frame from nesting inside itself forever.
  const isTopWindow = window.self === window.top;
  return isDesktop && isTopWindow;
}

export default function PhoneFrameGate({ children }: { children: ReactNode }) {
  const [showFrame] = useState(shouldShowFrame);
  const [scale, setScale] = useState(1);

  // Shrink the phone to fit shorter laptop screens
  useEffect(() => {
    if (!showFrame) return;
    const update = () => {
      const fitH = (window.innerHeight - PAGE_MARGIN * 2) / FRAME_H;
      const fitW = (window.innerWidth - PAGE_MARGIN * 2) / FRAME_W;
      setScale(Math.min(1, fitH, fitW));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [showFrame]);

  // Phones and tablets: render the app exactly as before
  if (!showFrame) return <>{children}</>;

  const button = (top: number, height: number, side: "left" | "right") => ({
    position: "absolute" as const,
    top,
    height,
    width: 4,
    [side]: -4,
    background: "#2a2a2c",
    borderRadius: 2,
  });

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "#e9e9ee", // page background behind the phone; change freely
      }}
    >
      <div
        style={{
          position: "relative",
          width: FRAME_W,
          height: FRAME_H,
          flexShrink: 0,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          background: "#1c1c1e",
          borderRadius: 69,
          padding: BEZEL,
          boxSizing: "border-box",
          boxShadow:
            "0 0 0 2px #3a3a3c, 0 30px 80px rgba(0,0,0,0.35), inset 0 0 0 2px #000",
        }}
      >
        {/* Side buttons */}
        <div style={button(120, 32, "left")} />
        <div style={button(180, 60, "left")} />
        <div style={button(256, 60, "left")} />
        <div style={button(210, 96, "right")} />

        {/* Screen */}
        <div
          style={{
            position: "relative",
            width: SCREEN_W,
            height: SCREEN_H,
            borderRadius: 55,
            overflow: "hidden",
            background: "#fff",
          }}
        >
          {/* The app runs inside this iframe, so it sees a real 402 x 874
              viewport. That keeps vh units, media queries and fixed
              positioning behaving exactly as they do on the phone. */}
          <iframe
            title="Cova app"
            src={window.location.href}
            width={SCREEN_W}
            height={SCREEN_H}
            style={{ border: 0, display: "block" }}
          />

          {/* Dynamic Island */}
          <div
            style={{
              position: "absolute",
              top: 11,
              left: "50%",
              transform: "translateX(-50%)",
              width: 126,
              height: 37,
              borderRadius: 20,
              background: "#000",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </div>
  );
}
