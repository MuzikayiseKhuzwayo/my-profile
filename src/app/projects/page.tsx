import type { Metadata } from 'next';
import ProjectsShowcase from '@/components/ProjectsShowcase';
import { projectsList } from '@/data/profileData';

export const metadata: Metadata = {
  title: 'Projects & Demos | Muzi Khuzwayo',
  description:
    'Open-source AI agent tools, prediction market harnesses, and developer projects by Muzi Khuzwayo.',
};

const BASE_URL = 'https://muzikhuzwayo.xyz';

const projectsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${BASE_URL}/projects#collection`,
  url: `${BASE_URL}/projects`,
  name: 'Projects & Live Demos | Muzi Khuzwayo',
  author: { '@id': `${BASE_URL}/#person` },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: projectsList.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: project.name,
        description: project.summary,
        applicationCategory:
          project.category === 'quant' ? 'FinanceApplication' : 'DeveloperApplication',
        operatingSystem: 'Web',
        url: project.link.startsWith('http') ? project.link : `${BASE_URL}${project.link}`,
        codeRepository: project.repoLink,
        author: { '@id': `${BASE_URL}/#person` },
      },
    })),
  },
};

export default function ProjectsPage() {
  return (
    <div className="pageStack">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />
      <header className="heroHeader">
        <h1 className="pageTitle">Projects &amp; live demos</h1>
        <p className="pageLead">
          Open-source things I&apos;ve built and shared on GitHub — AI browser testers, 5-minute
          prediction market engines, local OS experiments, and workflow tools. Most have an
          interactive demo you can click around in right now
        </p>
      </header>

      <ProjectsShowcase />
    </div>
  );
}
