import { ImageResponse } from "next/og";

export const alt = "Octant Digital — Engenharia da performance";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Baixa a Geist em TTF do Google Fonts no build (sem User-Agent de navegador, a API entrega TTF).
async function loadGeist(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Geist:wght@${weight}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [medium, semibold] = await Promise.all([loadGeist(500), loadGeist(600)]);
  const fonts = [
    medium && { name: "Geist", data: medium, weight: 500 as const, style: "normal" as const },
    semibold && { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0F1C24",
          color: "#F2F0EA",
          fontFamily: "Geist",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 20, height: 20, background: "#FF7A45", transform: "rotate(45deg)" }} />
            <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.035em" }}>octant</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 92, fontWeight: 500, lineHeight: 0.98, letterSpacing: "-0.035em" }}>
              Engenharia da performance.
            </div>
            <div style={{ marginTop: 28, fontSize: 28, color: "#B9C6CC", lineHeight: 1.4 }}>
              Estratégia, mídia e tecnologia para crescimento mensurável.
            </div>
          </div>
          <div style={{ fontSize: 22, color: "#8FA3AC" }}>octantdigital.com.br</div>
        </div>
        {/* mostrador simplificado */}
        <svg width="380" height="380" viewBox="0 0 480 480" style={{ position: "absolute", right: 64, top: 125 }}>
          <circle cx="240" cy="240" r="200" fill="none" stroke="rgba(242,240,234,0.18)" strokeWidth="1.5" />
          <circle cx="240" cy="240" r="140" fill="none" stroke="rgba(242,240,234,0.12)" strokeWidth="1.5" />
          <circle cx="240" cy="240" r="80" fill="none" stroke="rgba(242,240,234,0.12)" strokeWidth="1.5" />
          <line x1="240" y1="20" x2="240" y2="460" stroke="rgba(242,240,234,0.12)" strokeWidth="1.5" />
          <line x1="20" y1="240" x2="460" y2="240" stroke="rgba(242,240,234,0.12)" strokeWidth="1.5" />
          <path d="M240 240 L240 40 A200 200 0 0 1 381.42 98.58 Z" fill="rgba(255,122,69,0.16)" stroke="#FF7A45" strokeWidth="2.5" />
          <rect x="323" y="122" width="20" height="20" fill="#FF7A45" transform="rotate(45 333 132)" />
        </svg>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
