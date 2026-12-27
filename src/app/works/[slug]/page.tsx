import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WorkStory } from "@/components/sections/WorkStory";
import { WorksCta } from "@/components/sections/WorksCta";
import { site } from "@/content/site";
import { getWork, works } from "@/content/works";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return works.map((work) => ({ slug: work.id }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const work = getWork((await params).slug);
  if (!work) return {};
  const title = `${work.name}: ${work.category.toLowerCase()} by ${site.name}`;
  const url = `/works/${work.id}`;
  return {
    title,
    description: work.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: work.description,
      url,
      siteName: site.name,
      locale: "en_IN",
      type: "article",
      images: [{ url: work.image.src, width: 1600, height: 1000, alt: `${work.name} website` }],
    },
  };
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const work = getWork((await params).slug);
  if (!work) notFound();

  return (
    <>
      <Header />
      <main className="flex-1">
        <WorkStory work={work} />
        <WorksCta />
      </main>
      <Footer />
    </>
  );
}
