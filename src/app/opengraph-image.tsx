import { ImageResponse } from "next/og";

export const alt =
  "MineralTrack digital mineral transport authorization platform";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          color: "#f8fafc",
          background:
            "linear-gradient(135deg, #020617 0%, #0f172a 55%, #082f49 100%)",
          fontFamily: "Arial",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-100px",
            top: "-160px",
            width: "560px",
            height: "560px",
            borderRadius: "50%",
            background:
              "linear-gradient(135deg, rgba(6,182,212,0.28), rgba(37,99,235,0.08))",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "18px",
              background: "linear-gradient(135deg, #06b6d4, #2563eb)",
              fontSize: "36px",
              fontWeight: 700,
            }}
          >
            M
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "5px",
            }}
          >
            MINERAL TRACK
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              color: "#67e8f9",
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "4px",
            }}
          >
            DIGITAL MINERAL AUTHORIZATION
          </div>
          <div
            style={{
              maxWidth: "950px",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
            }}
          >
            Mineral transport, digitally authorized.
          </div>
          <div style={{ color: "#cbd5e1", fontSize: "24px" }}>
            eForm-C · QR verification · compliance tracking
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: "64px",
            bottom: "58px",
            color: "#94a3b8",
            fontSize: "18px",
          }}
        >
          mineraltrack.shop
        </div>
      </div>
    ),
    size,
  );
}
