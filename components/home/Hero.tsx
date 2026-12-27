import Image from "next/image";
import { Fragment } from "react";
import { Container } from "@/components/layout/Container";
import { home } from "@/content/home";

export function Hero() {
  return (
    <section>
      <Container className="pt-10 sm:pt-14">
        <figure className="mb-6 lg:hidden">
          <div className="relative h-40 w-40 overflow-hidden rounded-full bg-highlight ring-1 ring-line">
            <Image
              src="/images/ebenezer-nkrumah.jpg"
              alt="Ebenezer Nkrumah"
              fill
              preload
              sizes="160px"
              className="object-cover object-[center_18%]"
            />
          </div>
        </figure>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-subtle">
              {home.hero.kicker}
            </p>
            <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.02] tracking-tight text-balance sm:text-6xl">
              {home.hero.title}
            </h1>
            <p className="mt-6 max-w-xl font-serif text-2xl leading-snug tracking-tight text-balance sm:text-3xl">
              {home.hero.work}
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted">
              {home.hero.lede}
            </p>
          </div>
          <div className="hidden lg:col-span-5 lg:block">
            <dl className="grid gap-6">
              {home.proof.map((item) => {
                const credentials =
                  "credentials" in item ? item.credentials : [item];

                return (
                  <div key={item.label} className="border-t border-line pt-4">
                    <dt className="text-xs font-medium uppercase tracking-[0.18em] text-subtle">
                      {item.label}
                    </dt>
                    {credentials.map((credential, index) => (
                      <Fragment key={credential.title}>
                        <dd
                          className={
                            index === 0
                              ? "mt-2 font-medium text-foreground"
                              : "mt-3 font-medium text-foreground"
                          }
                        >
                          {credential.title}
                        </dd>
                        {"field" in credential ? (
                          <dd className="mt-1 text-sm leading-6 text-muted">
                            {credential.field}
                          </dd>
                        ) : null}
                        <dd className="mt-1 text-sm leading-6 text-muted">
                          {credential.detail}
                        </dd>
                      </Fragment>
                    ))}
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
        <dl className="mt-12 grid gap-8 border-t border-line py-8 sm:grid-cols-3">
          {home.metrics.map((metric) => (
            <div key={metric.value}>
              <dt className="font-serif text-4xl tracking-tight sm:text-5xl">
                {metric.value}
              </dt>
              <dd className="mt-2 max-w-xs text-sm leading-6 text-muted">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
