import { ImageResponse } from "next/og";
import {
  OgFrame,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
} from "../lib/og";

export const alt = "Parceria com quem encaminha · Dr. Nader Hemine";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const [logo, photo] = await Promise.all([
    publicImage("assets/logo.png"),
    publicImage("assets/microscope-monitor.jpg"),
  ]);

  return new ImageResponse(
    (
      <OgFrame
        eyebrow="Dentistas"
        title="Parceria com quem encaminha"
        subtitle="Cada caso documentado etapa por etapa e devolvido ao dentista que encaminhou."
        theme="dark"
        logo={logo}
        photo={photo}
      />
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
