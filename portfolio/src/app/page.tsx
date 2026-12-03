/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import InterestsSection from "@/components/section/interests-section";
import ProjectsSection from "@/components/section/projects-section";
import { OrbitAvatar } from "@/components/fx/orbit-avatar";
import { PerspectiveFloor } from "@/components/fx/perspective-floor";
import { ScrollSection } from "@/components/fx/scroll-section";
import { ArrowUpRight, GraduationCap } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

function educationPeriod(start: string, end: string) {
  if (start && end) return `${start} – ${end}`;
  return start || end;
}

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <ScrollSection id="hero">
        <PerspectiveFloor />
        <div className="w-full space-y-10">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="font-display text-4xl font-semibold leading-[0.95] tracking-tighter sm:text-6xl xl:text-8xl"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-3xl text-lg leading-relaxed sm:text-xl md:text-2xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <Link
                  href={DATA.locationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4"
                    aria-hidden
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {DATA.location}
                </Link>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <OrbitAvatar>
                <Avatar className="size-full border rounded-full shadow-lg ring-4 ring-muted">
                  <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                  <AvatarFallback>{DATA.initials}</AvatarFallback>
                </Avatar>
              </OrbitAvatar>
            </BlurFade>
          </div>
        </div>
      </ScrollSection>
      <ScrollSection id="about" label="About">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose prose-lg max-w-3xl text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>
                {DATA.summary}
              </Markdown>
            </div>
          </BlurFade>
        </div>
      </ScrollSection>
      <ScrollSection id="education" label="Education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">Education</h2>
          </BlurFade>
          <div className="grid gap-8 md:grid-cols-2">
            {DATA.education.map((education, index) => {
              const period = educationPeriod(education.start, education.end);
              return (
                <BlurFade
                  key={education.school}
                  delay={BLUR_FADE_DELAY * 8 + index * 0.05}
                >
                  <Link
                    href={education.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Visit"
                    className="flex items-center gap-x-3 justify-between group"
                  >
                    <div className="flex items-center gap-x-3 flex-1 min-w-0">
                      {education.logoUrl ? (
                        <img
                          src={education.logoUrl}
                          alt={education.school}
                          className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                        />
                      ) : (
                        <div className="size-8 md:size-10 p-1.5 border rounded-full shadow ring-2 ring-border bg-muted text-muted-foreground flex-none flex items-center justify-center">
                          <GraduationCap className="size-full" aria-hidden />
                        </div>
                      )}
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <div className="font-semibold leading-none flex items-center gap-2">
                          {education.school}
                          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" aria-hidden />
                        </div>
                        <div className="font-sans text-sm text-muted-foreground">
                          {education.degree}
                        </div>
                        {/* Narrow columns: the period sits under the degree so the
                            school and degree get the full width. */}
                        {period && (
                          <div className="text-xs tabular-nums text-muted-foreground lg:hidden">
                            {period}
                          </div>
                        )}
                      </div>
                    </div>
                    {period && (
                      <div className="hidden lg:flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                        <span>{period}</span>
                      </div>
                    )}
                  </Link>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </ScrollSection>
      <ScrollSection id="skills" label="Skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-2">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill.name} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
                <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-11 w-fit px-5 flex items-center gap-2">
                  {skill.icon && <skill.icon className="size-4 rounded overflow-hidden object-contain" />}
                  <span className="text-foreground text-base font-medium">{skill.name}</span>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </ScrollSection>
      <ScrollSection id="projects" label="Projects">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </ScrollSection>
      <ScrollSection id="interests" label="Interests">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <InterestsSection />
        </BlurFade>
      </ScrollSection>
      <ScrollSection id="contact" label="Contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </ScrollSection>
    </main>
  );
}
