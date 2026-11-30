import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";

export default function InterestsSection() {
  return (
    <section id="interests" className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Interests</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="font-display text-4xl font-semibold tracking-tighter sm:text-6xl text-center">
              Away from the keyboard
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed text-balance text-center max-w-3xl">
              Coding takes up a lot of my time, but these are the things I
              enjoy just as much.
            </p>
          </div>
        </div>
        <Timeline>
          {DATA.interests.map((interest) => (
            <TimelineItem key={interest.title} className="w-full flex items-start justify-between gap-4 sm:gap-10">
              <TimelineConnectItem className="flex items-start justify-center">
                <div className="size-10 bg-card z-10 shrink-0 overflow-hidden p-2 border rounded-full shadow ring-2 ring-border flex-none flex items-center justify-center text-foreground">
                  <interest.icon className="size-full" aria-hidden />
                </div>
              </TimelineConnectItem>
              <div className="flex flex-1 flex-col justify-start gap-1 min-w-0">
                <h3 className="font-display text-xl font-semibold leading-none">{interest.title}</h3>
                <p className="text-base text-muted-foreground leading-relaxed wrap-break-word">
                  {interest.description}
                </p>
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
