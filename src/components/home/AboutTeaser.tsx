import { Reveal } from "@/components/motion/Reveal";
import { FramedImage } from "@/components/shared/FramedImage";
import { LinkButton } from "@/components/ui/LinkButton";
import { farmHighlights } from "@/content/home";
import { images } from "@/content/images";
import { site } from "@/content/site";

export function AboutTeaser() {
  return (
    <section aria-labelledby="about-teaser-heading" className="section-y bg-cream">
      <div className="container-site grid items-center gap-[clamp(2rem,4.5vw,4rem)] lg:grid-cols-2">
        <Reveal>
          <FramedImage image={images.orchardHarvest} sizes="(min-width: 1024px) 580px, 100vw" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">About Our Farm</p>
          <h2 id="about-teaser-heading" className="mt-2.5 text-[clamp(1.8rem,3vw,2.5rem)]">
            A Family Orchard Dedicated to Pure Chittoor Sweetness
          </h2>
          <p className="mt-4 text-[1.02rem] text-ink-2">
            {site.name} is a family-owned mango farm established in {site.established}. Located in the fertile
            agricultural region of {site.location.state}, our orchards are dedicated to cultivating delicious mango
            varieties with care and traditional farming knowledge.
          </p>
          <ul className="mt-6 flex flex-col gap-4">
            {farmHighlights.map((h) => (
              <li key={h.title} className="flex gap-3.5">
                <span aria-hidden="true" className="mt-[0.45rem] size-3 shrink-0 rounded-full border-2 border-forest bg-gold" />
                <div>
                  <h3 className="font-sans text-[1.04rem] font-bold tracking-normal">{h.title}</h3>
                  <p className="mt-0.5 text-[0.9rem] text-ink-2">{h.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <LinkButton href="/about" variant="primary">
              Explore Farm Profile &amp; Story
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
