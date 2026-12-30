/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { COMPANY_DETAILS, FOUNDERS } from '../data/companyData';

const SITE = 'https://www.irapromoterss.com';

// Business details for search engines (schema.org). Renders nothing visible.
const schema = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  '@id': `${SITE}/#business`,
  name: COMPANY_DETAILS.name,
  url: `${SITE}/`,
  logo: `${SITE}${COMPANY_DETAILS.logoUrl}`,
  image: `${SITE}/og-image.jpg`,
  slogan: COMPANY_DETAILS.tagline,
  description: COMPANY_DETAILS.description,
  telephone: `+91${COMPANY_DETAILS.phone1}`,
  email: COMPANY_DETAILS.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'MIG-1/443, PM Palem 2nd Bus Stop, Madhurawada',
    addressLocality: 'Visakhapatnam',
    addressRegion: 'Andhra Pradesh',
    addressCountry: 'IN',
  },
  areaServed: ['Visakhapatnam', 'Vizianagaram', 'Srikakulam'].map((name) => ({ '@type': 'City', name })),
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '10:00',
    closes: '18:00',
  },
  founder: FOUNDERS.map((f) => ({ '@type': 'Person', name: f.name.replace(/^M[rs]+\. /, ''), jobTitle: f.role })),
  sameAs: [COMPANY_DETAILS.instagram],
};

export const BusinessSchema: React.FC = () => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
);
