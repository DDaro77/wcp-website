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

function CompanyLocation() {
  const location = "West Coast Production, 2 Gleann Bhreandáin, Lisdoonvarna, V95 FT27, Ireland";
  const placeId = "ChIJRRMBWR2pW0gRIYvf7N5DCpU";
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(location)}&t=k&z=17&output=embed&hl=en`;

  return (
    <section
      id="location"
      aria-labelledby="location-title"
      className="scroll-mt-24 border-t border-border py-12 sm:py-16"
    >
      <Container>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Kicker>Our location</Kicker>
            <h2 id="location-title" className="mt-3 text-2xl font-medium text-fg sm:text-3xl">
              Lisdoonvarna, County Clare
            </h2>
            <p className="mt-2 text-sm text-muted">2 Gleann Bhreandáin, V95 FT27 · Ireland</p>
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}&query_place_id=${placeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 inline-flex items-center gap-2 text-sm text-steel transition-colors hover:text-fg"
          >
            Open in Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="overflow-hidden rounded-xl border border-border bg-bg-elevated">
          <iframe
            src={mapUrl}
            title="Satellite map of West Coast Production in Lisdoonvarna, County Clare, Ireland"
            className="block h-[340px] w-full border-0 sm:h-[440px]"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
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
        <CompanyLocation />
      </main>
      <Footer />
    </div>
  );
}
