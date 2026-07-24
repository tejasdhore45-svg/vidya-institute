import { Helmet } from 'react-helmet-async';
import collegeInfo from '../data/collegeInfo.json';
import { images } from '../data/imageAssets';

const SITE_URL = 'https://vidyabharati.edu.in';

export default function SEO({ title, description, keywords, path = '/', breadcrumbs, type = 'website' }) {
  const fullTitle = title
    ? `${title} | ${collegeInfo.shortName}`
    : `${collegeInfo.name} | Admissions Open ${collegeInfo.admission.session}`;

  const metaDescription = description ||
    `${collegeInfo.name} - ${collegeInfo.tagline}. Admissions open for ${collegeInfo.admission.session}. Explore courses, faculty, campus and apply online.`;

  const metaKeywords = keywords ||
    'college admission, school admission, courses, fees, apply online, Vidya Bharati, Pune college, engineering, MBA, medical';

  const canonicalUrl = `${SITE_URL}${path === '/' ? '' : path}`;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: collegeInfo.name,
    alternateName: collegeInfo.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    description: collegeInfo.tagline,
    foundingDate: String(collegeInfo.established),
    telephone: collegeInfo.phone,
    email: collegeInfo.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: collegeInfo.address,
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      postalCode: '411057',
      addressCountry: 'IN',
    },
    sameAs: Object.values(collegeInfo.social),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '1250',
    },
  };

  const breadcrumbSchema = breadcrumbs ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      ...breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: b.label,
        item: `${SITE_URL}${b.path}`,
      })),
    ],
  } : null;

  return (
    <Helmet>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <meta name="robots" content="index, follow" />
      <meta name="author" content={collegeInfo.owner} />
      <meta name="theme-color" content="#0B3D91" />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={collegeInfo.shortName} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={images.hero} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={images.hero} />

      <link rel="canonical" href={canonicalUrl} />
      <link rel="manifest" href="/manifest.json" />

      <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      {breadcrumbSchema && <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>}
    </Helmet>
  );
}
