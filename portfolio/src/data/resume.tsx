import { Icons } from "@/components/icons";
import {
  Car,
  Crown,
  HomeIcon,
  NotebookIcon,
  Origami,
  Palette,
  Telescope,
  Tv,
} from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Clang } from "@/components/ui/svgs/c";
import { Cplusplus } from "@/components/ui/svgs/cplusplus";

/**
 * Single source of truth for everything shown on the site.
 * Edit this file to update the portfolio — no component changes needed.
 */
// Prefix for files in /public when the site is served from a sub-path (GitHub Pages)
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const DATA = {
  name: "Pushpan Saha",
  initials: "PS",
  // Public URL of the deployed site, used for SEO / Open Graph links.
  // GitHub Pages: https://godhuber.github.io/godHUBer (no trailing slash).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://godhuber.github.io/godHUBer",
  location: "Kolkata, West Bengal, India",
  locationLink: "https://www.google.com/maps/place/Kolkata,+West+Bengal",
  description:
    "Student developer from Kolkata, India. I build practical software with C, C++ and Python — from shared infinite whiteboards to a mouse that becomes a steering wheel.",
  summary:
    "I'm Pushpan Saha, a student developer based in Kolkata, India. I like turning ideas into working software — most recently [Scratchpad](https://github.com/godHUBer/Scratchpad), a shared infinite whiteboard built with React, TypeScript and Supabase, and [Mouse Steering](https://github.com/godHUBer/steering-GUI-Lightweight-windows), a Python tool that turns a regular mouse into a smooth analog steering wheel for racing games.\n\nI program mostly in C, C++ and Python, and I'm curious about Linux distributions and artificial intelligence. Away from the keyboard I'm into astronomy, cars, anime, origami, artwork and chess.",
  avatarUrl: `${BASE_PATH}/avatar.png`,
  skills: [
    { name: "C", icon: Clang },
    { name: "C++", icon: Cplusplus },
    { name: "Python", icon: Python },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "simpysaha419@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/godHUBer",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://in.linkedin.com/in/pushpan-saha-3415113aa",
        icon: Icons.linkedin,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/dracogaming2009",
        icon: Icons.instagram,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:simpysaha419@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  education: [
    {
      school: "Hariyana Vidya Mandir",
      href: "https://hariyanavidyamandir.org/",
      degree: "Secondary & Senior Secondary Schooling (CBSE), Salt Lake, Kolkata",
      logoUrl: "",
      start: "",
      end: "Batch of 2027",
    },
    {
      school: "Aptech — Lake Town Centre, Kolkata",
      href: "https://aptechlaketown.in/",
      degree: "Certificate Courses in C, C++ & Python",
      logoUrl: "",
      start: "",
      end: "",
    },
  ],
  projects: [
    {
      title: "Site Shelf",
      href: "https://github.com/godHUBer/site-shelf",
      dates: "December 2026",
      active: true,
      description:
        "A privacy-conscious Chromium browser extension for keeping favorite websites close at hand. Save sites from the current tab, organize them into groups, pin favorites, and quickly search from a polished popup or an on-page shelf. Your collection stays local in the browser profile, with JSON import and export for backups.",
      technologies: [
        "JavaScript",
        "HTML",
        "CSS",
        "Chrome Extension Manifest V3",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/godHUBer/site-shelf",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: `${BASE_PATH}/projects/site-shelf.png`,
      video: "",
    },
    {
      title: "Scratchpad",
      href: "https://godhuber.github.io/Scratchpad/",
      dates: "November 2026",
      active: true,
      description:
        "An infinite whiteboard, shared notebook and bookmark shelf in one place — sketch ideas, pin links and media, and invite teammates to build on them. Built with React 19, TypeScript, Konva, Vite, Tailwind CSS and Supabase, with workspaces, teams and owner / editor / viewer roles.",
      technologies: [
        "React",
        "TypeScript",
        "Konva",
        "Vite",
        "Tailwind CSS",
        "Supabase",
      ],
      links: [
        {
          type: "Website",
          href: "https://godhuber.github.io/Scratchpad/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/godHUBer/Scratchpad",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: `${BASE_PATH}/projects/scratchpad.webp`,
      video: "",
    },
    {
      title: "Mouse Steering",
      href: "https://github.com/godHUBer/steering-GUI-Lightweight-windows",
      dates: "September 2026 – October 2026",
      active: true,
      description:
        "Turns an ordinary mouse into a smooth, tunable analog steering wheel for racing games by driving a virtual Xbox 360 controller. Reads raw HID mouse input on Windows, offers multiple response curves, three steering modes, a guided calibration flow, layered profiles and opt-in safety controls such as pause / stop hotkeys and a deadman key.",
      technologies: [
        "Python",
        "Tkinter GUI",
        "Win32 Raw Input",
        "ViGEmBus / vgamepad",
        "Windows",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/godHUBer/steering-GUI-Lightweight-windows",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: `${BASE_PATH}/projects/mouse-steering.webp`,
      video: "",
    },
  ],
  interests: [
    {
      title: "Astronomy",
      description: "Stars, planets and the science of what's out there.",
      icon: Telescope,
    },
    {
      title: "Cars",
      description: "From how they're engineered to how they handle in racing sims.",
      icon: Car,
    },
    {
      title: "Anime",
      description: "A long watch-list, one arc at a time.",
      icon: Tv,
    },
    {
      title: "Origami",
      description: "Paper, patience and precise folds.",
      icon: Origami,
    },
    {
      title: "Artwork",
      description: "Sketching and drawing when I'm away from the keyboard.",
      icon: Palette,
    },
    {
      title: "Chess",
      description: "Openings, endgames and the occasional brilliant blunder.",
      icon: Crown,
    },
  ],
} as const;
