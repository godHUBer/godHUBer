import { DATA } from "@/data/resume";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { Magnetic } from "@/components/fx/magnetic";

const linkClass =
  "text-blue-500 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-5 sm:p-14 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          maxDpr={1}
          fps={24}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-6 text-center">
        <h2 className="font-display text-4xl font-semibold tracking-tighter sm:text-8xl">
          Get in Touch
        </h2>
        <p className="mx-auto max-w-2xl text-base text-muted-foreground text-balance break-words sm:text-lg md:text-xl">
          Want to talk about a project, an idea, or just say hi? Send me an
          email at{" "}
          <a href={`mailto:${DATA.contact.email}`} className={linkClass}>
            {DATA.contact.email}
          </a>{" "}
          or drop me a message on{" "}
          <a
            href={DATA.contact.social.Instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Instagram
          </a>{" "}
          — I&apos;ll get back to you as soon as I can.
        </p>
        <div className="flex items-center gap-3">
          {Object.entries(DATA.contact.social).map(([name, social]) => (
            <Magnetic key={name}>
            <a
              href={social.url}
              target={social.url.startsWith("http") ? "_blank" : undefined}
              rel={
                social.url.startsWith("http") ? "noopener noreferrer" : undefined
              }
              aria-label={name}
              title={name}
              data-cursor={name}
              className="size-12 sm:size-14 flex items-center justify-center rounded-full border bg-background text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <social.icon className="size-6" />
            </a>
            </Magnetic>
          ))}
        </div>
      </div>
    </div>
  );
}
