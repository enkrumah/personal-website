import Link from "next/link";
import { CareerProof } from "@/components/home/CareerProof";
import { ContactBand } from "@/components/home/ContactBand";
import { Hero } from "@/components/home/Hero";
import { Container } from "@/components/layout/Container";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTA } from "@/components/ui/CTA";
import { home } from "@/content/home";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { personJsonLd } from "@/lib/jsonld";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  description: site.description,
  path: "/",
});

export default function HomePage() {
  const project = projects.find((item) => item.featured) ?? projects[0];

  return (
    <>
      <Hero />
      <section id="experience" className="pb-6">
        <Container>
          <div className="border-t border-line pt-14 sm:pt-16">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-subtle">
                {home.experience.eyebrow}
              </h2>
              <CTA href="/experience" variant="text">
                {home.experience.action}
              </CTA>
            </div>
            <CareerProof />
          </div>
        </Container>
      </section>
      {project ? (
        <section id="vybemoves" className="pb-6">
          <Container>
            <div className="border-t border-line pt-14 sm:pt-16">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-subtle">
                {home.vybemoves.eyebrow}
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight text-balance sm:text-4xl">
                {home.vybemoves.title}
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
                {home.vybemoves.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <CTA href={home.vybemoves.href}>{home.vybemoves.action}</CTA>
                <CTA href={home.vybemoves.productUrl} external variant="secondary">
                  {home.vybemoves.visit}
                </CTA>
              </div>
              <Link
                href={home.vybemoves.href}
                aria-label="View the Vybemovies case study"
                className="mt-8 block transition-opacity duration-200 hover:opacity-90"
              >
                <ProjectVisual
                  name={project.name}
                  imageSrc={project.imageSrc}
                  imageAlt={project.imageAlt}
                  imageWidth={project.imageWidth}
                  imageHeight={project.imageHeight}
                />
              </Link>
            </div>
          </Container>
        </section>
      ) : null}
      <ContactBand />
      <JsonLd data={personJsonLd()} />
    </>
  );
}
