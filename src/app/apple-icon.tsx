import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F1E3D",
          borderRadius: "36px",
          border: "4px solid #233452",
        }}
      >
        <svg
          width="148"
          height="148"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="13.5" cy="20" r="5.5" stroke="#EEF2F9" strokeWidth="2.8" />
          <path
            d="M21.5 14.5L24 25.5L27.5 17.5L31 25.5L33.5 14.5"
            stroke="#4F86FF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
