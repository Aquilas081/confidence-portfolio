import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Editorial markdown styling, hand-tuned to the site's type system rather than
 * a plugin. Headings use the serif display face for a magazine feel.
 */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-editorial">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 className="mt-12 mb-4 font-serif text-[1.75rem] leading-tight tracking-[-0.02em] text-white first:mt-0">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-8 mb-3 text-[1.0625rem] font-medium tracking-[-0.01em] text-white">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-5 text-[1.0625rem] leading-[1.8] text-mist-300">{children}</p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-white">{children}</strong>
          ),
          em: ({ children }) => <em className="text-mist-200 italic">{children}</em>,
          a: ({ href, children }) => (
            <a
              href={href}
              className="underline decoration-electric-400/40 underline-offset-4 transition-colors hover:decoration-electric-400"
              {...(href?.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {children}
            </a>
          ),
          ul: ({ children }) => (
            <ul className="mb-5 space-y-2.5 pl-1">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-5 list-decimal space-y-2.5 pl-5 marker:font-mono marker:text-[0.75rem] marker:text-electric-300">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-[1.0625rem] leading-[1.75] text-mist-300 [ol_&]:pl-0.5">
              {/* Unordered list markers are drawn by CSS; ordered lists keep
                  their native numerals from the <ol> marker style above. */}
              <span className="[ul_&]:flex [ul_&]:gap-3">
                <span className="mt-[0.7rem] hidden size-1 shrink-0 rounded-full bg-electric-400/70 [ul_&]:block" aria-hidden />
                <span className="flex-1">{children}</span>
              </span>
            </li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-7 border-l-2 border-electric-400/40 pl-5 font-serif text-[1.25rem] leading-relaxed text-mist-200 italic">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-10 border-white/10" />,
          code: ({ children }) => (
            <code className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.85em] text-mist-200">
              {children}
            </code>
          ),
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto rounded-lg border border-white/10">
              <table className="w-full text-left text-[0.875rem]">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[0.625rem] tracking-[0.1em] text-mist-400 uppercase">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-white/[0.06] px-3 py-2 text-mist-300">{children}</td>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
