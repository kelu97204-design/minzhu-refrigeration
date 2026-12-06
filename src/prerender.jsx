import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';
import { ProductDetail } from './Catalog.jsx';
import { popularProducts, productSeo } from './products.js';

const SITE_ORIGIN = 'https://coolmeike.com';

export const homePage = {
  title: 'COOLMEIKE | Compatible Semi-Hermetic Compressors',
  description:
    'COOLMEIKE independently manufactured compatible semi-hermetic reciprocating compressors (5–40 HP). Explore seven selected models and contact Yuhuan Minzhu Refrigeration for a quotation.',
  canonical: `${SITE_ORIGIN}/`,
  ogType: 'website',
  ogImage: `${SITE_ORIGIN}/assets/hero/factory.png`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Yuhuan Minzhu Refrigeration Industrial Co., Ltd.',
    alternateName: 'COOLMEIKE',
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/assets/coolmeke-catalog-cover.jpg`,
    telephone: '+86-139-0586-6435',
    email: 'noahluke1105@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Liao Industrial Zone, Kanmen',
      addressLocality: 'Yuhuan',
      addressRegion: 'Zhejiang',
      addressCountry: 'CN',
    },
  },
  html: renderToString(<App />),
};

export const pages = popularProducts.map((product) => {
  const seo = productSeo(product);
  const canonical = `${SITE_ORIGIN}/products/${product.slug}/`;
  const ogImage = `${SITE_ORIGIN}/${product.photo ? product.photo.src : product.image}`;
  return {
    slug: product.slug,
    ...seo,
    canonical,
    ogType: 'product',
    ogImage,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${product.model} Compatible Semi-Hermetic Compressor`,
        sku: product.model,
        mpn: product.model,
        brand: {
          '@type': 'Brand',
          name: 'COOLMEIKE',
        },
        manufacturer: {
          '@type': 'Organization',
          name: 'Yuhuan Minzhu Refrigeration Industrial Co., Ltd.',
        },
        category: product.category,
        description: seo.description,
        image: ogImage,
        url: canonical,
        weight: {
          '@type': 'QuantitativeValue',
          value: product.netWeightKg,
          unitCode: 'KGM',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_ORIGIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Products',
            item: `${SITE_ORIGIN}/#products`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.model,
            item: canonical,
          },
        ],
      },
    ],
    html: renderToString(<ProductDetail product={product} staticLang="en" />),
  };
});
