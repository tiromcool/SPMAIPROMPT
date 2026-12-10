import type { ReactNode } from "react";
import { sitePath } from "@/lib/sitePath";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

function inline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  LINK_PATTERN.lastIndex = 0;
  while ((match = LINK_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const [, label, href] = match;
    const target = /^https?:\/\//.test(href) ? href : sitePath(href);
    const external = /^https?:\/\//.test(href);
    nodes.push(
      <a
        key={`${keyPrefix}-${match.index}`}
        href={target}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {label}
      </a>,
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export default function RichText({ blocks }: { blocks: string[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        const key = `${index}-${block.slice(0, 24)}`;
        if (block.startsWith("### ")) return <h3 key={key}>{inline(block.slice(4), key)}</h3>;
        if (block.startsWith("## ")) return <h2 key={key}>{inline(block.slice(3), key)}</h2>;
        if (block.startsWith("> ")) return <blockquote key={key}>{inline(block.slice(2), key)}</blockquote>;
        return <p key={key}>{inline(block, key)}</p>;
      })}
    </>
  );
}
