import { createFileRoute } from "@tanstack/react-router";
import { Play, Youtube, Instagram } from "lucide-react";
import { PageHero, CtaBand } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { EpisodeCard } from "@/components/site/Cards";
import { episodes, reels, guests, behindScenes, socials } from "@/content/site";
import studioFade from "@/assets/studio-fade.jpeg";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Episodes, Reels & Studio Moments — Be Believer Podcast" },
      { name: "description", content: "Watch featured Be Believer Podcast episodes, Instagram reels, guests and behind-the-scenes studio moments." },
      { property: "og:title", content: "Episodes, Reels & Studio Moments — Be Believer Podcast" },
      { property: "og:description", content: "Watch featured Be Believer Podcast episodes, Instagram reels, guests and behind-the-scenes studio moments." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Media,
});

function Title({ a, b }: { a: string; b: string }) {
  return <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl">{a} <span className="font-serif normal-case italic text-lime">{b}</span></h2>;
}

function Media() {
  return (
    <>
      <PageHero eyebrow="Media" title="Press play on" accent="big ideas." text="Episodes, reels and moments from the Be Believer studio." image={studioFade} imageClass="opacity-80" />
      <section className="bg-charcoal px-6 py-24 text-cream">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <Title a="Featured" b="episodes" />
            <div className="flex gap-3">
              <a href={socials.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-bold text-charcoal hover:bg-lime"><Youtube className="h-5 w-5" /> YouTube</a>
              <a href={socials.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-5 py-3 font-bold hover:border-lime hover:text-lime"><Instagram className="h-5 w-5" /> Instagram</a>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {episodes.map((e, i) => <Reveal key={i} delay={(i % 3) * 100}><EpisodeCard e={e} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-forest px-6 py-24 text-cream">
        <div className="mx-auto max-w-7xl">
          <Title a="Instagram" b="reels" />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {reels.map((r, i) => (
              <a key={i} href={r.url} target="_blank" rel="noreferrer" className={`group relative block overflow-hidden rounded-[2rem] ${i % 2 ? "md:mt-10" : ""}`}>
                <img src={r.thumb} alt={r.title} loading="lazy" className="aspect-[9/16] w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 to-transparent" />
                <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-charcoal transition group-hover:scale-125 group-hover:bg-lime"><Play className="ml-1 h-6 w-6 fill-current" /></span>
                <p className="absolute bottom-4 left-4 right-4 font-semibold">{r.title}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl">Featured <span className="font-serif normal-case italic text-forest-light">guests</span></h2>
          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
            {guests.map((g, i) => (
              <div key={i} className="group">
                <img src={g.photo} alt={g.name} loading="lazy" className="aspect-square w-full rounded-full object-cover grayscale transition group-hover:grayscale-0" />
                <p className="mt-4 text-center font-bold">{g.name}</p><p className="text-center text-sm text-charcoal/60">{g.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal px-6 py-24 text-cream">
        <div className="mx-auto max-w-7xl">
          <Title a="Behind the" b="scenes" />
          <div className="mt-10 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
            {behindScenes.map((src, i) => (
              <div key={i} className={`overflow-hidden rounded-[2rem] ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
                <img src={src} alt="Behind the scenes in the studio" loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-110" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
