import { Helmet } from 'react-helmet-async';

const SEO = ({
    title,
    description,
    keywords,
    ogTitle,
    ogDescription,
    ogImage,
    canonical
}) => {
    const siteName = "Unify Agency";
    const defaultDescription = "Unify Agency is a premier digital branding and design agency in Nadapuram, Kozhikode, Kerala. We specialize in branding, web design, and digital growth strategies.";
    const defaultKeywords = "Unify Agency, Digital Agency Nadapuram, Web Design Kozhikode, Branding Kerala, Marketing Agency Nadapuram, SEO Nadapuram, Creative Agency Kerala";
    const siteUrl = "https://unifyagency.in"; // Replace with your actual domain

    const metaTitle = title ? `${title} | ${siteName}` : `${siteName} | Digital Growth Partners`;
    const metaDescription = description || defaultDescription;
    const metaKeywords = keywords ? `${keywords}, ${defaultKeywords}` : defaultKeywords;

    // LocalBusiness Structured Data
    const schemaData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": siteName,
        "image": ogImage || `${siteUrl}/logo.png`,
        "@id": siteUrl,
        "url": siteUrl,
        "telephone": "+91 9746016884",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Nadapuram",
            "addressLocality": "Kozhikode",
            "addressRegion": "Kerala",
            "postalCode": "673504",
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 11.6841,
            "longitude": 75.6886
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
            ],
            "opens": "09:00",
            "closes": "18:00"
        },
        "sameAs": [
            "https://www.instagram.com/unify.agency/"
        ]
    };

    return (
        <Helmet>
            {/* Basic Meta Tags */}
            <title>{metaTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta name="keywords" content={metaKeywords} />
            {canonical && <link rel="canonical" href={canonical} />}

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={siteUrl} />
            <meta property="og:title" content={ogTitle || metaTitle} />
            <meta property="og:description" content={ogDescription || metaDescription} />
            <meta property="og:image" content={ogImage || `${siteUrl}/og-image.jpg`} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={siteUrl} />
            <meta property="twitter:title" content={ogTitle || metaTitle} />
            <meta property="twitter:description" content={ogDescription || metaDescription} />
            <meta property="twitter:image" content={ogImage || `${siteUrl}/og-image.jpg`} />

            {/* Structured Data */}
            <script type="application/ld+json">
                {JSON.stringify(schemaData)}
            </script>
        </Helmet>
    );
};

export default SEO;
