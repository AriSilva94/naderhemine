import { ImageResponse } from "next/og";
import {
  OgFrame,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
} from "../lib/og";

export const alt = "Veja alguns casos atendidos em minha clínica · Dr. Nader Hemine";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const photo = await publicImage("assets/dr-microscope.jpg");

  return new ImageResponse(
    (
      <OgFrame
        eyebrow="Casos Clínicos"
        title="Veja alguns casos atendidos em minha clínica"
        subtitle="Casos documentados etapa por etapa sob microscópio operatório."
        photo={photo}
      />
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
