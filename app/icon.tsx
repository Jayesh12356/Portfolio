import { ImageResponse } from "next/og";
import { THEME_COLORS } from "@/lib/theme";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: THEME_COLORS.accent,
          color: THEME_COLORS.onAccent,
          fontSize: 22,
          fontWeight: 900,
          fontFamily: "Arial Black, sans-serif",
          letterSpacing: "-0.05em",
          borderRadius: "50%",
        }}
      >
        JK
      </div>
    ),
    { ...size }
  );
}
