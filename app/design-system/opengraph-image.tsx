import { OG_SIZE, OG_CONTENT_TYPE, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `Design System · ${site.name}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "Design System Workbench",
    title: "Semantic OKLCH tokens and Base UI primitives.",
    meta: `${site.domain}/design-system`,
  });
}
