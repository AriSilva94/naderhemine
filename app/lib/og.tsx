import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactElement } from "react";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fontsDir = join(process.cwd(), "assets/fonts");

const [serifRegular, serifSemiBold, sansRegular, sansMedium] =
  await Promise.all([
    readFile(join(fontsDir, "CormorantGaramond-Regular.ttf")),
    readFile(join(fontsDir, "CormorantGaramond-SemiBold.ttf")),
    readFile(join(fontsDir, "Jost-Regular.ttf")),
    readFile(join(fontsDir, "Jost-Medium.ttf")),
  ]);

export const ogFonts = [
  { name: "Cormorant", data: serifRegular, style: "normal", weight: 400 },
  { name: "Cormorant", data: serifSemiBold, style: "normal", weight: 600 },
  { name: "Jost", data: sansRegular, style: "normal", weight: 400 },
  { name: "Jost", data: sansMedium, style: "normal", weight: 500 },
] as const;

const palette = {
  cream: "#F7F4ED",
  ink: "#111111",
  gold: "#A08349",
  goldLight: "#C4A461",
  muted: "#6B6459",
};

/** Lê um arquivo de /public e devolve como data URI para o Satori. */
export async function publicImage(path: string) {
  const file = await readFile(join(process.cwd(), "public", path));
  const ext = path.split(".").pop()?.toLowerCase();
  const mime = ext === "png" ? "image/png" : "image/jpeg";
  return `data:${mime};base64,${file.toString("base64")}`;
}

export type OgTheme = "light" | "dark";

export function OgFrame({
  eyebrow,
  title,
  subtitle,
  theme = "light",
  photo,
  seal,
  badge,
  logo,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: OgTheme;
  /** data URI de uma imagem que ocupa a coluna direita */
  photo?: string;
  /** data URI do selo dourado usado como marca d'água */
  seal?: string;
  /** etiqueta pequena sobre a foto (ex.: nº de imagens) */
  badge?: string;
  /** data URI da logotipia; quando presente assume o topo da coluna esquerda */
  logo?: string;
}): ReactElement {
  const dark = theme === "dark";
  const bg = dark ? palette.ink : palette.cream;
  const fg = dark ? palette.cream : palette.ink;
  const soft = dark ? "rgba(247,244,237,0.62)" : palette.muted;
  const hairline = dark ? "rgba(196,164,97,0.30)" : "rgba(160,131,73,0.26)";
  const accent = dark ? palette.goldLight : palette.gold;
  const len = title.length;
  const baseSize = len > 58 ? 50 : len > 42 ? 58 : len > 30 ? 68 : 76;
  // com a logotipia no topo sobra menos altura para o título
  const titleSize = logo ? Math.round(baseSize * 0.86) : baseSize;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: dark
          ? `linear-gradient(135deg, #1A1713 0%, ${palette.ink} 46%, #0C0C0C 100%)`
          : `linear-gradient(135deg, #FBF8F1 0%, ${palette.cream} 44%, #EFE9DC 100%)`,
        fontFamily: "Jost",
      }}
    >

      {photo ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: 500,
            display: "flex",
          }}
        >
          <img
            src={photo}
            width={500}
            height={630}
            style={{ width: 500, height: 630, objectFit: "cover" }}
            alt=""
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              background: `linear-gradient(90deg, ${bg} 0%, ${bg} 14%, ${
                dark ? "rgba(17,17,17,0.78)" : "rgba(247,244,237,0.70)"
              } 38%, ${
                dark ? "rgba(17,17,17,0.20)" : "rgba(247,244,237,0.18)"
              } 66%, rgba(0,0,0,0) 88%)`,
            }}
          />
          {badge ? (
            <div
              style={{
                position: "absolute",
                right: 34,
                top: 34,
                display: "flex",
                padding: "9px 16px",
                borderRadius: 2,
                border: "1px solid rgba(196,164,97,0.45)",
                background: "rgba(17,17,17,0.55)",
                color: palette.goldLight,
                fontSize: 15,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {badge}
            </div>
          ) : null}
        </div>
      ) : null}

      {seal && !photo ? (
        <img
          src={seal}
          width={360}
          height={360}
          style={{
            position: "absolute",
            right: 74,
            top: 135,
            width: 360,
            height: 360,
            opacity: dark ? 0.24 : 0.16,
          }}
          alt=""
        />
      ) : null}

      {/* moldura interna */}
      <div
        style={{
          position: "absolute",
          top: 36,
          right: 36,
          bottom: 36,
          left: 36,
          border: `1px solid ${hairline}`,
          borderRadius: 3,
        }}
      />

      {/* filete dourado superior */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 6,
          background: `linear-gradient(90deg, ${palette.gold}, ${palette.goldLight} 45%, rgba(160,131,73,0.15))`,
        }}
      />

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: logo ? "60px 92px 58px" : "86px 92px 78px",
          width: photo ? 740 : "100%",
          height: "100%",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          {logo ? (
            <img
              src={logo}
              width={233}
              height={84}
              style={{ width: 233, height: 84, marginBottom: 30 }}
              alt=""
            />
          ) : null}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 46, height: 1, background: accent }} />
            <div
              style={{
                fontSize: 17,
                letterSpacing: 5,
                textTransform: "uppercase",
                color: accent,
                fontWeight: 500,
              }}
            >
              {eyebrow}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: logo ? 26 : 34,
              fontFamily: "Cormorant",
              fontWeight: 600,
              fontSize: titleSize,
              lineHeight: 1.08,
              letterSpacing: -0.5,
              color: fg,
            }}
          >
            {title}
          </div>

          {subtitle ? (
            <div
              style={{
                display: "flex",
                marginTop: logo ? 18 : 26,
                maxWidth: photo ? 520 : 700,
                fontSize: logo ? 21 : 23,
                lineHeight: 1.5,
                color: soft,
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              width: photo ? 480 : 620,
              height: 1,
              background: hairline,
              marginBottom: logo ? 20 : 24,
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              width: photo ? 480 : 620,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              {logo ? null : (
                <div
                  style={{
                    fontFamily: "Cormorant",
                    fontWeight: 600,
                    fontSize: 30,
                    color: fg,
                  }}
                >
                  Dr. Nader Hemine
                </div>
              )}
              <div
                style={{
                  marginTop: logo ? 0 : 6,
                  fontSize: 14,
                  letterSpacing: 3.4,
                  textTransform: "uppercase",
                  color: accent,
                }}
              >
                Dentista especialista em Endodontia
              </div>
            </div>
            {photo ? null : (
              <div style={{ fontSize: 15, letterSpacing: 1.6, color: soft }}>
                Araraquara · SP
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
