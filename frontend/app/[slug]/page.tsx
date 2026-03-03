import { notFound } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

interface StrapiPage {
  id: number;
  documentId?: string;
  title: string;
  content: string;
  slug?: string;
}

async function getPage(slug: string): Promise<StrapiPage | null> {
  try {
    const res = await fetch(`${API_URL}/api/pages/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json.data) return null;
    return json.data;
  } catch (error) {
    console.error(`Error fetching page ${slug}:`, error);
    return null;
  }
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const page = await getPage(resolvedParams.slug);

  if (!page) {
    notFound();
  }

  const { title, content } = page;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">{title}</h1>
      <div
        className="prose lg:prose-lg mx-auto"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
}

// Optional: Generate static paths for known pages for better performance
// export async function generateStaticParams() {
//   try {
//     const res = await fetch(`${API_URL}/api/pages`);
//     const json = await res.json();
//     const pages = json.data as StrapiPage[];
//     return pages.map((page) => ({
//       slug: page.slug,
//     }));
//   } catch (error) {
//     return [];
//   }
// }
