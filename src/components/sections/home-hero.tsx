import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { HeroSystem } from "@/components/infographics/hero-system";
import { BrandName } from "@/components/brand/brand-name";

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative overflow-hidden bg-night pt-32 pb-20 text-white sm:pt-36 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-[6.5rem] lg:pb-8">
      <div aria-hidden="true" className="grid-lines-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black_20%,transparent_75%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-accent/25 blur-[140px]" />

      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-6">
          <p className="eyebrow flex items-center gap-3 text-accent-2">
            <span className="h-px w-8 bg-accent-2" />
            <BrandName full /> · {siteConfig.descriptor}
          </p>
          <h1 id="hero-title" className="mt-7 text-display font-semibold lg:mt-[clamp(1rem,2.5svh,1.75rem)] lg:text-[length:clamp(2.5rem,min(4.4vw,7.2svh),4.75rem)]">
            Turning business challenges into <span className="text-accent-2">digital solutions.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lead text-muted-dark lg:mt-[clamp(1rem,2.5svh,1.75rem)]">
            eaSKy Technology Studio combines thoughtful <strong className="font-medium text-white">web design</strong> and dependable{" "}
            <strong className="font-medium text-white">web development</strong> to help businesses create clear, credible digital experiences — from the first conversation to a live website.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 lg:mt-[clamp(1.25rem,3.5svh,2.5rem)]">
            <ButtonLink href="/contact" size="lg" track={{ event: "primary_cta_click", props: { placement: "hero", cta_label: "Start a Project" } }}>
              Start a Project
            </ButtonLink>
            <ButtonLink href="/work" size="lg" variant="outline-light" track={{ event: "secondary_cta_click", props: { placement: "hero", cta_label: "Explore Our Work" } }}>
              Explore Our Work
            </ButtonLink>
          </div>
          <dl className="mt-14 grid max-w-xl lg:mt-[clamp(1.25rem,3.5svh,2.5rem)] grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 text-sm">
            <div className="bg-night p-4">
              <dt className="font-mono text-[0.65rem] uppercase tracking-widest text-accent-2">01 · Web Design</dt>
              <dd className="mt-1.5 text-white/80">Strategy, structure, interface and prototype.</dd>
            </div>
            <div className="bg-night p-4">
              <dt className="font-mono text-[0.65rem] uppercase tracking-widest text-accent-2">02 · Web Development</dt>
              <dd className="mt-1.5 text-white/80">Responsive builds, integrations and launch.</dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-6">
          <HeroSystem />
        </div>
      </div>
    </section>
  );
}
