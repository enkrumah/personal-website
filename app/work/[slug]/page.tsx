import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudyBody, hasCaseStudy } from "@/components/projects/CaseStudyBody";
import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";
import { Container } from "@/components/layout/Container";
import { getProject, projects } from "@/content/projects";
import { createMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects
    .filter((project) => project.caseStudy)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || !project.caseStudy) {
    notFound();
  }

  return createMetadata({
    title: project.name,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || !project.caseStudy || !hasCaseStudy(slug)) {
    notFound();
  }

  return (
    <CaseStudyLayout project={project}>
      <CaseStudyBody slug={slug} />
    </CaseStudyLayout>
  );
}

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <Container className="py-24">
          <p className="text-sm text-muted">Loading the case study.</p>
        </Container>
      }
    >
      <CaseStudyContent params={params} />
    </Suspense>
  );
}
