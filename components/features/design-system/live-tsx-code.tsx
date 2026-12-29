"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

type TokenKind =
  | "keyword"
  | "string"
  | "component"
  | "prop"
  | "comment"
  | "punct"
  | "plain";

type Token = { kind: TokenKind; text: string };

const COLOR_BY_KIND: Record<TokenKind, string> = {
  keyword: "var(--code-keyword)",
  string: "var(--code-string)",
  component: "var(--code-component)",
  prop: "var(--code-prop)",
  comment: "var(--code-comment)",
  punct: "var(--code-punct)",
  plain: "var(--code-fg)",
};

const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "const",
  "return",
  "function",
  "type",
]);

function tokenizeLine(line: string): Token[] {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("//") || trimmed.startsWith("/*")) {
    return [{ kind: "comment", text: line }];
  }

  const tokens: Token[] = [];
  const regex =
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|<\/?[A-Z][A-Za-z0-9]*|\b(?:import|from|export|const|return|function|type)\b|[a-zA-Z_-]+(?==)|[{}\[\]()=<>/,;:]+)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({
        kind: "plain",
        text: line.slice(lastIndex, match.index),
      });
    }

    const text = match[0];
    if (text.startsWith('"') || text.startsWith("'")) {
      tokens.push({ kind: "string", text });
    } else if (text.startsWith("</")) {
      tokens.push({ kind: "punct", text: "</" });
      tokens.push({ kind: "component", text: text.slice(2) });
    } else if (text.startsWith("<")) {
      tokens.push({ kind: "punct", text: "<" });
      tokens.push({ kind: "component", text: text.slice(1) });
    } else if (KEYWORDS.has(text)) {
      tokens.push({ kind: "keyword", text });
    } else if (/^[a-zA-Z_-]+$/.test(text)) {
      tokens.push({ kind: "prop", text });
    } else {
      tokens.push({ kind: "punct", text });
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ kind: "plain", text: line.slice(lastIndex) });
  }

  return tokens;
}

/**
 * Lightweight github-light / github-dark highlighter matching the blog's
 * `rehype-pretty-code` blocks for live-updating client playground snippets.
 */
export function LiveTsxCode({
  code,
  filename = "usage.tsx",
}: {
  code: string;
  filename?: string;
}) {
  const [copied, setCopied] = useState(false);

  const lines = useMemo(
    () => code.split("\n").map((line) => tokenizeLine(line)),
    [code],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success(`Copied ${filename}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border bg-muted/40">
      <div className="flex items-center justify-between border-b px-4 py-2">
        <span className="font-mono text-xs font-medium text-muted-foreground">
          {filename}
        </span>

        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={handleCopy}
          className="h-6 gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
        >
          {copied ? (
            <>
              <Check className="size-3 text-emerald-500" />
              Copied
            </>
          ) : (
            <>
              <Copy className="size-3" />
              Copy
            </>
          )}
        </Button>
      </div>

      <pre className="overflow-x-auto bg-transparent py-4 font-mono text-sm leading-relaxed">
        <code className="grid min-w-max">
          {lines.map((lineTokens, lineIdx) => (
            <span
              key={lineIdx}
              className="min-h-[1.4em] border-l-2 border-transparent px-4"
            >
              {lineTokens.map((token, tokIdx) => (
                <span
                  key={tokIdx}
                  style={{ color: COLOR_BY_KIND[token.kind] }}
                >
                  {token.text}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
