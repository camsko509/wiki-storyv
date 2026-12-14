import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Article } from '@/components/Article';
import { getDoc, getDocs } from '@/lib/content';

type Params = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export const generateStaticParams = () => getDocs('wiki').map((doc) => ({ slug: doc.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const doc = getDoc('wiki', (await params).slug);
  return doc ? { title: doc.title, description: doc.description } : {};
}

export default async function WikiArticle({ params }: Params) {
  const { slug } = await params;
  const doc = getDoc('wiki', slug);
  if (!doc) notFound();
  const related = getDocs('wiki')
    .filter((d) => d.category === doc.category && d.href !== doc.href)
    .slice(0, 3);
  return (
    <Article
      doc={doc}
      kicker={doc.category}
      source="Wiki officiel Story V"
      crumbs={[{ href: '/', label: 'Accueil' }, { href: '/wiki/', label: 'Wiki' }, { label: doc.title }]}
      related={related}
    />
  );
}
