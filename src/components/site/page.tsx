import { Nav, ScrollProgress } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import {
  AtlanticLight,
  Builders,
  GroundVsAir,
  House,
  Manifesto,
  Scale,
  Stats,
} from "@/components/site/story";
import { Services, Work } from "@/components/site/services-work";
import { Contact, Footer } from "@/components/site/contact";
import { Container, Kicker, SectionTitle } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

function CommandCentres() {
  const subject = encodeURIComponent("Custom AI Command Centre enquiry");

  return (
    <section
      id="command-centres"
      aria-labelledby="command-centres-title"
      className="scroll-mt-24 border-t border-border py-20 sm:py-28"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <Kicker>West Coast Production</Kicker>
            <SectionTitle className="mt-4">
              <span id="command-centres-title">Custom AI Command Centres</span>
            </SectionTitle>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
              Bring your apps and compatible devices into one dashboard. We
              design and build it around the way you work, from the look and
              layout to what you can control by voice or click.
            </p>
          </div>
          <div className="min-w-0">
            <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal py-3">
              <a href={`mailto:${SITE.email}?subject=${subject}`}>
                Tell us what you’d like to connect
              </a>
            </Button>
            <p className="mt-3 break-all text-sm text-muted">{SITE.email}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function SitePage() {
  return (
    <div className="relative min-h-svh bg-bg text-fg">
      <div className="film-grain" aria-hidden="true" />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Scale />
        <AtlanticLight />
        <Builders />
        <House />
        <Stats />
        <Services />
        <Work />
        <GroundVsAir />
        <CommandCentres />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
