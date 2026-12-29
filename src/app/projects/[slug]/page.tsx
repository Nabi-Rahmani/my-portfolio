import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { absoluteUrl, siteConfig } from '@/core/config/site';
import { getLandingCoverImage } from '@/features/projects/application/landing/landing-view';
import {
  getAllAppLandings,
  getAppLandingBySlug,
} from '@/features/projects/data/landing';
import AppLandingPage from '@/features/projects/presentation/landing/AppLandingPage';
import ProjectStructuredData from '@/features/projects/presentation/seo/ProjectStructuredData';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppLandingBySlug(slug);

  if (!app) {
    return {
      title: { absolute: `App not found | ${siteConfig.name}` },
      description: 'The requested app could not be found.',
    };
  }

  const coverImage = getLandingCoverImage(app);
  const canonicalPath = `/projects/${app.slug}`;

  return {
    // absolute: root title.template does not apply cleanly when overriding full title
    title: { absolute: `${app.name} | ${siteConfig.name}` },
    description: app.hero.lead,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${app.name} — ${app.line}`,
      description: app.hero.lead,
      url: absoluteUrl(canonicalPath),
      type: 'website',
      images: [
        {
          url: coverImage,
          width: 1200,
          height: 630,
          alt: app.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${app.name} — ${app.line}`,
      description: app.hero.lead,
      images: [coverImage],
    },
  };
}

export async function generateStaticParams() {
  return getAllAppLandings().map((app) => ({
    slug: app.slug,
  }));
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppLandingBySlug(slug);

  if (!app) {
    notFound();
  }

  return (
    <>
      <ProjectStructuredData app={app} />
      <AppLandingPage app={app} />
    </>
  );
}
