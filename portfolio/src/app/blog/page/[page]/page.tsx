import type { Metadata } from "next";
import BlogList, { TOTAL_BLOG_PAGES } from "@/components/blog/blog-list";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Array.from({ length: TOTAL_BLOG_PAGES }, (_, i) => ({
    page: String(i + 1),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return { title: `Blog – Page ${page}` };
}

export default async function BlogPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNumber = Number(page);
  if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > TOTAL_BLOG_PAGES) {
    notFound();
  }
  return <BlogList page={pageNumber} />;
}
