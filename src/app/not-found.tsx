import { BrandCrest } from "@/components/brand/BrandMark";
import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFound() {
  return (
    <section className="bg-sunrise border-b-4 border-gold">
      <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <BrandCrest size={96} />
        <p className="eyebrow mt-8 justify-center">Page not found</p>
        <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)]">This orchard row doesn&apos;t exist.</h1>
        <p className="mt-4 max-w-md text-ink-2">
          The page you were looking for may have moved. Head back home or browse this season&apos;s mangoes.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton href="/" variant="primary">
            Back to Home
          </LinkButton>
          <LinkButton href="/mangoes" variant="outline">
            Explore Our Mangoes
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
