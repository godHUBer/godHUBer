import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { TiltCard } from "@/components/fx/tilt-card";
import { Reveal3D } from "@/components/fx/reveal-3d";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
    return (
        <section id="projects">
            <div className="flex min-h-0 flex-col gap-y-8">
                <div className="flex flex-col gap-y-4 items-center justify-center">
                    <div className="flex items-center w-full">
                        <div
                            className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent"

                        />
                        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
                            <span className="text-background text-sm font-medium">My Projects</span>
                        </div>
                        <div
                            className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent"

                        />
                    </div>
                    <div className="flex flex-col gap-y-3 items-center justify-center">
                        <h2 className="font-display text-4xl font-semibold tracking-tighter sm:text-6xl text-center">Check out my latest work</h2>
                        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed text-balance text-center max-w-3xl">
                            A privacy-minded browser extension, a shared whiteboard, and a mouse-turned-steering-wheel for Windows — very different problems, all fun to build. Everything is open on GitHub.
                        </p>
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 w-full auto-rows-fr">
                    {DATA.projects.map((project, id) => (
                        <BlurFade
                            key={project.title}
                            delay={BLUR_FADE_DELAY * 12 + id * 0.05}
                            className="h-full"
                        >
                            <Reveal3D className="h-full" delay={id * 0.08}>
                            <TiltCard className="h-full" maxTilt={7}>
                            <ProjectCard
                                href={project.href}
                                key={project.title}
                                title={project.title}
                                description={project.description}
                                dates={project.dates}
                                tags={project.technologies}
                                image={project.image}
                                video={project.video}
                                links={project.links}
                            />
                            </TiltCard>
                            </Reveal3D>
                        </BlurFade>
                    ))}
                </div>
            </div>
        </section>
    );
}

