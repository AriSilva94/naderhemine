import { ImageResponse } from "next/og";
import {
  OgFrame,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
} from "../lib/og";

export const alt = "Venha conhecer meu consultório · Dr. Nader Hemine";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const [logo, photo] = await Promise.all([
    publicImage("assets/logo.png"),
    publicImage("assets/operatory-wide.jpg"),
  ]);

  return new ImageResponse(
    (
      <OgFrame
        eyebrow="Clínica"
        title="Venha conhecer meu consultório"
        subtitle="Estrutura, equipamentos e tecnologia no Edifício América, em Araraquara/SP."
        theme="dark"
        logo={logo}
        photo={photo}
      />
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
