import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";

// Each dock item: a circular glass highlight on hover (::before in globals.css)
// and a gentle press-down on click. Icons are monochrome via currentColor.
const ITEM_CLASS =
  "glass-dock-item relative size-full cursor-pointer rounded-full p-0 text-white/70 transition-colors duration-200 hover:text-white";

const TOOLTIP_CLASS =
  "rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]";

const SEPARATOR_CLASS = "h-1/2 m-auto w-px bg-white/15";

export default function Navbar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <Dock
        magnification={52}
        className="liquid-glass pointer-events-auto relative h-[4.5rem] w-max max-w-full gap-1 px-2.5 pt-2 pb-2 sm:gap-2 sm:px-3"
      >
        {DATA.navbar.map((item) => {
          const isExternal = item.href.startsWith("http");
          return (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>
                <a
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                >
                  <DockIcon className={ITEM_CLASS}>
                    <item.icon className="size-full object-contain" />
                  </DockIcon>
                </a>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={10} className={TOOLTIP_CLASS}>
                <p>{item.label}</p>
                <TooltipArrow className="fill-primary" />
              </TooltipContent>
            </Tooltip>
          );
        })}
        <Separator orientation="vertical" className={SEPARATOR_CLASS} />
        {Object.entries(DATA.contact.social)
          .filter(([_, social]) => social.navbar)
          .map(([name, social], index) => {
            const isExternal = social.url.startsWith("http");
            const IconComponent = social.icon;
            return (
              <Tooltip key={`social-${name}-${index}`}>
                <TooltipTrigger asChild>
                  <a
                    href={social.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={name}
                  >
                    <DockIcon className={ITEM_CLASS}>
                      <IconComponent className="size-full object-contain" />
                    </DockIcon>
                  </a>
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={10} className={TOOLTIP_CLASS}>
                  <p>{name}</p>
                  <TooltipArrow className="fill-primary" />
                </TooltipContent>
              </Tooltip>
            );
          })}
        <Separator orientation="vertical" className={SEPARATOR_CLASS} />
        <Tooltip>
          <TooltipTrigger asChild>
            <DockIcon className={ITEM_CLASS}>
              <ModeToggle className="size-full cursor-pointer text-white/70 hover:bg-transparent hover:text-white hover:no-underline" />
            </DockIcon>
          </TooltipTrigger>
          <TooltipContent side="top" sideOffset={10} className={TOOLTIP_CLASS}>
            <p>Theme</p>
            <TooltipArrow className="fill-primary" />
          </TooltipContent>
        </Tooltip>
      </Dock>
    </div>
  );
}
