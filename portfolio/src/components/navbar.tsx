"use client";

import { ModeToggle } from "@/components/mode-toggle";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import {
  motion,
  motionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import { createLiquidGlass } from "@/lib/liquid-glass.js";

// Hovering the dock enlarges nearby items, like the original magnifying dock.
// Scale is a transform, so layout and centring never shift.
const MAGNIFICATION = 1.5;
const MAGNIFY_DISTANCE = 110;

const DockPointerContext = createContext<MotionValue<number> | null>(null);
const FALLBACK_POINTER = motionValue(Infinity);

function MagnifyItem({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useContext(DockPointerContext) ?? FALLBACK_POINTER;
  const reduce = useReducedMotion();

  const distance = useTransform(mouseX, (x) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return Infinity;
    return x - (rect.left + rect.width / 2);
  });
  const target = useTransform(
    distance,
    [-MAGNIFY_DISTANCE, 0, MAGNIFY_DISTANCE],
    [1, MAGNIFICATION, 1]
  );
  const scale = useSpring(target, { mass: 0.1, stiffness: 170, damping: 16 });

  return (
    <motion.div
      ref={ref}
      style={{ scale: reduce ? 1 : scale }}
      className="flex shrink-0 items-center justify-center will-change-transform"
    >
      {children}
    </motion.div>
  );
}
// Each item is a fixed circle that centres its icon. Sizes step up on larger screens.
const ITEM_CLASS =
  "glass-dock-item relative grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-white/75 hover:text-white min-[380px]:size-10 sm:size-12";
const ICON_CLASS = "size-5 object-contain sm:size-6";

const TOOLTIP_CLASS =
  "rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]";

// Gaps and separator margins tighten below 380px so all seven items still fit
// inside the pill on a 320px screen.
const SEPARATOR_CLASS =
  "mx-0 h-5 w-px shrink-0 self-center bg-white/15 min-[380px]:mx-0.5 sm:h-6";

export default function Navbar() {
  const dockRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!dockRef.current) return;
    const glass = createLiquidGlass(dockRef.current);
    return () => glass.destroy();
  }, []);
  const mouseX = useMotionValue(Infinity);
  const socials = Object.entries(DATA.contact.social).filter(
    ([, social]) => social.navbar
  );

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <DockPointerContext.Provider value={mouseX}>
      <nav
        ref={dockRef}
        data-glass
        aria-label="Primary"
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") mouseX.set(e.clientX);
        }}
        onPointerLeave={() => mouseX.set(Infinity)}
        className="liquid-glass pointer-events-auto relative flex max-w-full items-center gap-0.5 p-1.5 min-[380px]:gap-1 sm:gap-1.5 sm:p-2"
      >
        <span aria-hidden className="glass-hover" />

        {DATA.navbar.map((item) => {
          const isExternal = item.href.startsWith("http");
          return (
            <MagnifyItem key={item.href}>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  className={ITEM_CLASS}
                >
                  <item.icon className={ICON_CLASS} />
                </a>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={10} className={TOOLTIP_CLASS}>
                <p>{item.label}</p>
                <TooltipArrow className="fill-primary" />
              </TooltipContent>
            </Tooltip>
            </MagnifyItem>
          );
        })}

        <span aria-hidden className={SEPARATOR_CLASS} />

        {socials.map(([name, social], index) => {
          const isExternal = social.url.startsWith("http");
          const IconComponent = social.icon;
          return (
            <MagnifyItem key={`social-${name}-${index}`}>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={social.url}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={name}
                  className={ITEM_CLASS}
                >
                  <IconComponent className={ICON_CLASS} />
                </a>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={10} className={TOOLTIP_CLASS}>
                <p>{name}</p>
                <TooltipArrow className="fill-primary" />
              </TooltipContent>
            </Tooltip>
            </MagnifyItem>
          );
        })}

        <span aria-hidden className={SEPARATOR_CLASS} />

        <MagnifyItem>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className={ITEM_CLASS}>
              {/* Fills the dock item so the whole circle is the tap target, not just the icon. */}
              <ModeToggle className="size-full cursor-pointer text-white/75 hover:bg-transparent hover:text-white hover:no-underline" />
            </div>
          </TooltipTrigger>
          <TooltipContent side="top" sideOffset={10} className={TOOLTIP_CLASS}>
            <p>Theme</p>
            <TooltipArrow className="fill-primary" />
          </TooltipContent>
        </Tooltip>
        </MagnifyItem>
      </nav>
      </DockPointerContext.Provider>
    </div>
  );
}
