import type { Metadata } from 'next';
import { getAreaContent, areaContent } from '@/data/areaContent';
import { siteConfig } from '@/data/site';
import AreaClient from './ClientPage';

interface Props {
  params: Promise<{ area: string }>;
}

export function generateStaticParams() {
  return Object.keys(areaContent).map(slug => ({ area: slug }));
}

export async function generateMetadata({ params: paramsPromise }: Props): Promise<Metadata> {
  const params = await paramsPromise;
  const area = getAreaContent(params.area);
  if (!area) return { title: 'Not Found' };

  const canonical = `${siteConfig.url}/location/${params.area}/`;
  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: area.metaTitle,
      description: area.metaDescription,
      url: canonical,
      type: 'website',
    },
  };
}

export default async function Page({ params: paramsPromise }: Props) {
  const params = await paramsPromise;
  return <AreaClient params={params} />;
}
