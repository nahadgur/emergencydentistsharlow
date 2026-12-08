import type { Metadata } from 'next';
import { getServiceBySlug, getAllServiceSlugs } from '@/data/services';
import { siteConfig } from '@/data/site';
import ServiceClient from './ClientPage';

interface Props {
  params: Promise<{ serviceSlug: string }>;
}

export function generateStaticParams() {
  return getAllServiceSlugs().map(slug => ({ serviceSlug: slug }));
}

export async function generateMetadata({ params: paramsPromise }: Props): Promise<Metadata> {
  const params = await paramsPromise;
  const service = getServiceBySlug(params.serviceSlug);
  if (!service) return { title: 'Not Found' };

  const canonical = `${siteConfig.url}/services/${service.slug}/`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: canonical,
      type: 'website',
    },
  };
}

export default async function Page({ params: paramsPromise }: Props) {
  const params = await paramsPromise;
  return <ServiceClient params={params} />;
}
