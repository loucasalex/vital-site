import Link from "next/link";

import type { ContentBlock } from "@/data/articles";

export function ArticleContent({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="article-prose">
      {blocks.map((block, i) => renderBlock(block, i))}
    </div>
  );
}

function renderBlock(block: ContentBlock, key: number) {
  switch (block.type) {
    case "paragraph":
      if ("segments" in block) {
        return (
          <p key={key}>
            {block.segments.map((segment, idx) =>
              segment.href ? (
                <Link
                  key={idx}
                  href={segment.href}
                  className="text-cream underline decoration-cream/30 underline-offset-4 transition-colors hover:text-cream-soft hover:decoration-cream/60"
                >
                  {segment.text}
                </Link>
              ) : (
                <span key={idx}>{segment.text}</span>
              ),
            )}
          </p>
        );
      }
      return <p key={key}>{block.text}</p>;

    case "heading":
      if (block.level === 2) {
        return <h2 key={key}>{block.text}</h2>;
      }
      return <h3 key={key}>{block.text}</h3>;

    case "list":
      return (
        <ul
          key={key}
          className="flex flex-col gap-3 pl-1"
          style={{ marginTop: "1.5rem" }}
        >
          {block.items.map((item, idx) => (
            <li key={idx} className="relative pl-6 leading-[1.7]">
              <span
                aria-hidden
                className="absolute left-0 top-[0.85em] inline-block h-[6px] w-[6px] -translate-y-1/2 rounded-full bg-cream-muted"
              />
              {item}
            </li>
          ))}
        </ul>
      );

    case "ordered-list":
      return (
        <ol
          key={key}
          className="flex flex-col gap-3"
          style={{ marginTop: "1.5rem" }}
        >
          {block.items.map((item, idx) => (
            <li key={idx} className="relative pl-10 leading-[1.7]">
              <span
                aria-hidden
                className="absolute left-0 top-[0.15em] font-mono text-xs text-cream-muted"
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              {item}
            </li>
          ))}
        </ol>
      );

    case "callout":
      return (
        <aside
          key={key}
          className="relative isolate overflow-hidden rounded-2xl border border-ink-line-strong bg-ink-elevated/70 px-6 py-6 md:px-8 md:py-7"
          style={{ marginTop: "2rem", marginBottom: "0.5rem" }}
        >
          <span
            aria-hidden
            className="absolute left-0 top-0 h-full w-[2px] bg-cream/40"
          />
          <p className="text-balance text-base leading-[1.65] text-cream md:text-lg">
            {block.text}
          </p>
        </aside>
      );

    case "quote":
      return (
        <blockquote
          key={key}
          className="relative border-l-2 border-cream/30 pl-6 md:pl-8"
          style={{ marginTop: "2rem", marginBottom: "0.5rem" }}
        >
          <p className="font-display text-2xl leading-[1.35] text-cream md:text-3xl">
            “{block.text}”
          </p>
          {block.cite && (
            <footer className="mt-3 text-sm italic text-cream-muted">
              {block.cite}
            </footer>
          )}
        </blockquote>
      );
  }
}
