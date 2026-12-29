import "server-only";

import fs from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";
import { codeToHtml, type BundledLanguage } from "shiki";

/**
 * Highlights source code on the server using Shiki with the exact same
 * dual themes as the blog's `rehype-pretty-code` setup (`github-light` /
 * `github-dark`, transparent background). Cached via Next.js Cache Components
 * so zero Shiki runtime is shipped to the browser.
 */
export async function highlightCode(
  code: string,
  lang: BundledLanguage = "tsx",
): Promise<string> {
  "use cache";
  cacheLife("max");

  const html = await codeToHtml(code.trimEnd(), {
    lang,
    themes: {
      light: "github-light",
      dark: "github-dark",
    },
    defaultColor: false,
  });

  // Strip raw newline text nodes between `.line` spans so `code { display: grid }`
  // does not create empty anonymous grid rows between lines.
  return html.replace(/<\/span>\r?\n<span class="line">/g, '</span><span class="line">');
}

/**
 * Reads a UI primitive source file from `components/ui/` and returns both raw
 * source and highlighted HTML. Statically scoped to `components/ui` so
 * Turbopack/NFT only traces that directory.
 */
export async function readAndHighlightUiSource(
  fileName: string,
): Promise<{ raw: string; html: string }> {
  "use cache";
  cacheLife("max");

  const base = path.basename(fileName);
  const uiDir = path.join(process.cwd(), "components", "ui");
  const raw = fs.readFileSync(path.join(uiDir, base), "utf-8").trimEnd();
  const html = await highlightCode(raw, "tsx");
  return { raw, html };
}
