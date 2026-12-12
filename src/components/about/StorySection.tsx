import { BrandCrest } from "@/components/brand/BrandMark";
import { Reveal } from "@/components/motion/Reveal";
import { FramedImage } from "@/components/shared/FramedImage";
import { LinkButton } from "@/components/ui/LinkButton";
import { story } from "@/content/about";
import { images } from "@/content/images";

export function StorySection() {
  return (
    <section aria-labelledby="story-heading" className="section-y">
      <div className="container-site grid items-center gap-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="eyebrow">{story.eyebrow}</p>
          <h2 id="story-heading" className="mt-2.5 text-[clamp(1.85rem,3.2vw,2.6rem)]">
            {story.heading}
          </h2>
          <div className="mt-5 flex flex-col gap-4 text-[1.02rem] text-ink-2">
            {story.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-[1.1rem] text-ink" : ""}>
                {p}
              </p>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/mangoes" variant="primary">
              Explore Our Mangoes
            </LinkButton>
            <LinkButton href="/farming-practices" variant="outline">
              Explore Farming Practices
            </LinkButton>
          </div>
        </Reveal>
        <Reveal delay={0.12} className="relative pb-10 pl-0 sm:pl-6">
          <FramedImage
            image={images.orchardBlossom}
            aspect="aspect-[4/5]"
            sizes="(min-width: 1024px) 480px, 100vw"
          />
          <div className="absolute -bottom-0 left-4 rounded-full bg-[#fffdf7] p-2 shadow-elevated sm:left-0">
            <BrandCrest size={104} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
