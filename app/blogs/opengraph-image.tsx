import { ImageResponse } from "next/og";
import {
  OgFrame,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
} from "../lib/og";
import { posts } from "../site";

export const alt = "Blog e casos clínicos · Dr. Nader Hemine";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const photo = await publicImage("assets/casos/carie-1.jpg");
  const imageCount = posts.reduce((total, p) => total + p.images.length, 0);

  return new ImageResponse(
    (
      <OgFrame
        eyebrow="Blog & Casos Clínicos"
        title="Casos documentados e conteúdo sobre endodontia"
        subtitle="Registro completo de cada etapa, sob microscópio operatório."
        theme="dark"
        photo={photo}
        badge={`${posts.length} casos · ${imageCount} imagens`}
      />
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
