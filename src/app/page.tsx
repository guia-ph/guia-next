import type { Metadata } from 'next';
import { PageContent } from '@/components/PageContent';
import { FAQ_ITEMS } from '@/data';

/* No `title` here on purpose: the landing page takes the root layout's
   `default`, so the tab reads as the brand rather than "Home | Guia". Every
   other route sets its own and picks up the "%s | Guia" template. */
export const metadata: Metadata = {
  description:
    'Guia staffs Philippine-based engineers, technical VAs and admin professionals who keep your hours and report into your team — month to month, onboarding in 15–20 business days.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Guia — Remote engineers and operators from the Philippines',
    description:
      'Philippine-based engineers and operators who keep your hours and report into your team. Same scope of work, up to 70% off payroll.',
    url: 'https://guia.team',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Guia — remote staffing from the Philippines',
      },
    ],
  },
};

export default function Home() {
  const organisation = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Guia',
    url: 'https://guia.team',
    logo: 'https://guia.team/guia-logo.png',
    description:
      'Remote staffing from the Philippines: engineers, technical virtual assistants and admin professionals placed on your working day, month to month.',
    email: 'guia.va.team@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'PH',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      email: 'guia.va.team@gmail.com',
      availableLanguage: ['English'],
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '150',
      bestRating: '5',
      worstRating: '1',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      description: 'Remote engineering seats, technical virtual assistance and specialised services',
    },
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
      <PageContent />
    </>
  );
}
