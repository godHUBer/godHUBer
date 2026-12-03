"use client";

import { useState, useRef, useEffect, type ComponentProps } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "../ui/button";
import { codeToHtml } from "shiki/bundle/web";
import { cn } from "@/lib/utils";

type CodeBlockProps = ComponentProps<"pre">;

function extractLanguage(className?: string): string {
  if (!className) return "plaintext";
  const match = className.match(/language-([a-z0-9-]+)/i);
  return match ? match[1] : "plaintext";
}

export function CodeBlock({ children, ...props }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [{ html, className, title }, setRenderState] = useState<{
    html: string;
    className: string;
    title: string | null;
  }>({ html: "", className: "", title: null });
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = preRef.current;
    const codeEl = pre?.querySelector("code");
    if (!pre || !codeEl) return;

    const codeText = codeEl.textContent || "";
    const lang = extractLanguage(codeEl.className);
    const nextTitle = codeEl.getAttribute("data-title");
    const nextClassName = codeEl.className || "";

    void codeToHtml(codeText, {
      lang: lang as any,
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      defaultColor: false,
    })
      .then((html) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");
        setRenderState({
          html: doc.querySelector("code")?.innerHTML ?? "",
          className: nextClassName,
          title: nextTitle,
        });
      })
      .catch((error) => {
        console.error("Failed to highlight code:", error);
        setRenderState({ html: "", className: nextClassName, title: nextTitle });
      });
  }, [children]);

  const handleCopy = async () => {
    const code = preRef.current?.textContent || "";
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy code:", error);
    }
  };

  const copyButton = (className: string) => (
    <Button
      onClick={handleCopy}
      variant="outline"
      size="icon"
      className={cn(
        "text-primary cursor-pointer rounded-md border border-border shadow-none",
        className
      )}
      aria-label="Copy code"
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
    </Button>
  );

  return (
    <div className="group relative rounded-xl overflow-hidden border border-border">
      {/* Below lg the button gets its own bar, so it never covers the first
          line of code the way an overlay would on a touch screen. */}
      <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/50 px-3 py-0.5 lg:hidden">
        <span className="min-w-0 truncate text-xs font-medium text-foreground">
          {title}
        </span>
        {copyButton("size-11 shrink-0")}
      </div>
      <pre
        ref={preRef}
        {...props}
        className={cn("p-0! m-0! overflow-x-auto", props.className)}
      >
        {title && (
          <div className="hidden p-3 text-xs font-medium border-b border-border rounded-t-xl bg-muted/50 text-foreground lg:block">
            {title}
          </div>
        )}

        {copyButton(
          cn(
            "absolute right-3 hidden size-8 opacity-0 transition-opacity lg:flex lg:group-hover:opacity-100 lg:focus-visible:opacity-100",
            title ? "top-13" : "top-3"
          )
        )}
        {html && (
          <div className="p-3">
            <code
              className={`shiki ${className}`}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        )}

        {!html && (
          <div className="p-4">
            {children}
          </div>
        )}
      </pre >
    </div >
  );
}

