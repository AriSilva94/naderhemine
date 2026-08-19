import { ImageResponse } from "next/og";
import {
  OgFrame,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
} from "./lib/og";
import { copy } from "./site";

export const alt =
  "Dr. Nader Hemine · Endodontia de alto padrão em Araraquara/SP";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const [logo, photo] = await Promise.all([
    publicImage("assets/logo.png"),
    publicImage("assets/og-portrait.jpg"),
  ]);

  return new ImageResponse(
    (
      <OgFrame
        eyebrow={copy.hero.eyebrow}
        title="Tratamento de canal não precisa ser um pesadelo"
        subtitle="Microscópio operatório, documentação de cada etapa e um consultório pensado no seu conforto."
        theme="dark"
        logo={logo}
        photo={photo}
      />
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
