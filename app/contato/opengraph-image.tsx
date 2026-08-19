import { ImageResponse } from "next/og";
import {
  OgFrame,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
} from "../lib/og";

export const alt = "Envie sua mensagem · Dr. Nader Hemine";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const [logo, photo] = await Promise.all([
    publicImage("assets/logo.png"),
    publicImage("assets/entrance.jpg"),
  ]);

  return new ImageResponse(
    (
      <OgFrame
        eyebrow="Contato"
        title="Envie sua mensagem"
        subtitle="Whatsapp, telefone e endereço da clínica em Araraquara/SP."
        theme="dark"
        logo={logo}
        photo={photo}
      />
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
