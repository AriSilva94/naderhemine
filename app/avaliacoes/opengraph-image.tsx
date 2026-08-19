import { ImageResponse } from "next/og";
import {
  OgFrame,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
} from "../lib/og";

export const alt = "Feedback de pacientes que passaram por aqui · Dr. Nader Hemine";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const photo = await publicImage("assets/consultation.jpg");

  return new ImageResponse(
    (
      <OgFrame
        eyebrow="Avaliações"
        title="Feedback de pacientes que passaram por aqui"
        subtitle="Comentários de pacientes publicados no Google."
        photo={photo}
      />
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
