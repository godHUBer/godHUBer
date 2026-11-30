import type { Metadata } from "next";
import BlogList from "@/components/blog/blog-list";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on programming, projects, and things I learn along the way.",
  openGraph: {
    title: "Blog",
    description: "Notes on programming, projects, and things I learn along the way.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog",
    description: "Notes on programming, projects, and things I learn along the way.",
  },
};

const PAGE_SIZE = 5;
const BLUR_FADE_DELAY = 0.04;

export default function BlogPage() {
  return <BlogList page={1} />;
}
