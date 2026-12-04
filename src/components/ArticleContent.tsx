import type { ArticleBlock } from "@/lib/article";

export default function ArticleContent({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="mt-7 space-y-5 text-base leading-8 text-ink/70">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          const Tag = block.level === 2 ? "h2" : "h3";
          return (
            <Tag
              key={`${block.id}-${index}`}
              id={block.id}
              className={
                block.level === 2
                  ? "scroll-mt-24 pt-4 text-2xl font-black text-ink"
                  : "scroll-mt-24 pt-2 text-xl font-black text-ink"
              }
            >
              {block.text}
            </Tag>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={`list-${index}`} className="list-disc space-y-2 pr-6">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote
              key={`quote-${index}`}
              className="rounded-r-xl border-r-4 border-amber bg-mist px-5 py-4 font-semibold text-ink/75"
            >
              {block.text}
            </blockquote>
          );
        }

        return <p key={`paragraph-${index}`}>{block.text}</p>;
      })}
    </div>
  );
}
