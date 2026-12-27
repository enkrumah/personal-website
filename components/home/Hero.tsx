import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { CTA } from "@/components/ui/CTA";
import { home } from "@/content/home";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section>
      <Container className="pt-12 sm:pt-16">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <figure className="order-first w-44 sm:w-56 lg:order-last lg:w-full">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-highlight">
              <Image
                src="/images/ebenezer-nkrumah.jpg"
                alt="Ebenezer Nkrumah"
                fill
                preload
                sizes="(min-width: 1024px) 288px, (min-width: 640px) 224px, 176px"
                className="object-cover object-[center_18%]"
              />
            </div>
            <figcaption className="mt-4">
              <p className="font-medium">{site.name}</p>
              <p className="mt-1 text-sm text-muted">
                {site.role}, {site.employer}
              </p>
            </figcaption>
          </figure>
          <div className="lg:order-first">
            <p className="text-sm text-subtle">{home.hero.kicker}</p>
            <h1 className="mt-4 max-w-3xl font-serif text-[2.7rem] leading-[1.05] tracking-tight text-balance sm:text-6xl">
              {home.hero.work}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">
              {home.hero.lede}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTA href="/work">See the work</CTA>
              <CTA href="/contact" variant="secondary">
                Get in touch
              </CTA>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
