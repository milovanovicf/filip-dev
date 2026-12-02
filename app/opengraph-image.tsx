import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "./data/profile";

export const alt = `${profile.name}, ${profile.role} in ${profile.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const portrait = await readFile(join(process.cwd(), "public/images/portrait.jpg"));
  const src = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0d1717", position: "relative" }}>
        <img src={src} alt="" width={1400} height={674} style={{ position: "absolute", left: -200, top: -20 }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, rgba(13,23,23,0.1) 0%, rgba(13,23,23,0.6) 42%, rgba(13,23,23,0.93) 68%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 70,
            top: 0,
            bottom: 0,
            width: 560,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            color: "#f4efe9",
          }}
        >
          <div style={{ fontSize: 76, lineHeight: 1.05, textTransform: "uppercase" }}>{profile.name}</div>
          <div style={{ marginTop: 30, width: 72, height: 6, background: "#e27b5d" }} />
          <div style={{ marginTop: 28, fontSize: 32, color: "rgba(244,239,233,0.8)" }}>
            {`${profile.role} in ${profile.location.split(",")[0]}`}
          </div>
          <div style={{ marginTop: 14, fontSize: 26, color: "#e27b5d" }}>
            Next.js · TypeScript · BigQuery · PostgreSQL
          </div>
        </div>
      </div>
    ),
    size,
  );
}
