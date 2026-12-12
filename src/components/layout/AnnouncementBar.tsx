import { site } from "@/content/site";

export function AnnouncementBar() {
  return (
    <div className="border-b border-line bg-gold-soft text-[0.78rem] font-medium text-forest">
      <div className="container-site flex items-center justify-between gap-4 py-2">
        <p>
          {site.tagline} <span className="text-forest/70">·</span> {site.location.full}
        </p>
        <p className="hidden text-leaf md:block">
          {site.hours} · {site.demoLabel}
        </p>
      </div>
    </div>
  );
}
