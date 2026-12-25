import ClientArchitectures from "./ClientArchitectures";

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Engineered Systems & Architectures',
  description:
    'Projects by Salah Khadir built mostly with Spring Boot, FastAPI, and Next.js, with links to the source code and live sites.',
  alternates: {
    canonical: 'https://www.salahkhadir.codes/architectures',
  },
};

export default function ArchitecturesPage() {
  return <ClientArchitectures />;
}
