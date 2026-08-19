import { ImageResponse } from "next/og";
import {
  OgFrame,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
} from "../lib/og";

export const alt = "Prazer, eu sou o Dr. Nader Hemine · Dr. Nader Hemine";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const [logo, photo] = await Promise.all([
    publicImage("assets/logo.png"),
    publicImage("assets/dr-sobre.jpg"),
  ]);

  return new ImageResponse(
    (
      <OgFrame
        eyebrow="Sobre"
        title="Prazer, eu sou o Dr. Nader Hemine"
        subtitle="Um pouco sobre mim e minha trajetória dentro da Endodontia."
        theme="dark"
        logo={logo}
        photo={photo}
      />
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
