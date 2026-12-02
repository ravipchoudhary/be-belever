import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowUpRight } from "lucide-react";
import { PageHero, CtaBand, whatsappHref } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { services } from "@/content/site";
import studioFade from "@/assets/studio-fade.jpeg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Podcast Production & Studio Services — Be Believer Podcast" },
      { name: "description", content: "Podcast production, studio rental, CEO interviews, personal branding, reels, on-location shoots and video content." },
      { property: "og:title", content: "Podcast Production & Studio Services — Be Believer Podcast" },
      { property: "og:description", content: "Podcast production, studio rental, CEO interviews, personal branding, reels, on-location shoots and video content." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything your" accent="story needs." text="From a single interview to a full content engine — produced in our studio or on location." image={studioFade} imageClass="opacity-80" />
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl space-y-20">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <article id={s.slug} className={`grid scroll-mt-28 items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div className="group relative overflow-hidden rounded-[2.5rem]">
                  <img src={s.img} alt={s.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-5 top-5 font-display text-7xl text-lime drop-shadow">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div>
                  <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-6xl">{s.title}</h2>
                  <p className="mt-5 text-lg text-charcoal/75">{s.short}</p>
                  <ul className="mt-6 space-y-3">
                    {s.benefits.map((b) => <li key={b} className="flex items-center gap-3 font-semibold"><span className="grid h-7 w-7 place-items-center rounded-full bg-lime"><Check className="h-4 w-4" /></span>{b}</li>)}
                  </ul>
                  <Link to="/contact" search={{ service: s.title }} className="mt-8 inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 font-bold text-cream transition hover:bg-forest">Enquire now <ArrowUpRight className="h-5 w-5" /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-forest px-6 py-24 text-cream">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-lime/30 p-10 text-center md:p-16">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-lime">Not sure where to start?</p>
          <h2 className="mt-4 font-display text-6xl uppercase leading-[0.9] md:text-7xl">Get a custom <span className="font-serif normal-case italic text-gold">proposal</span></h2>
          <p className="mx-auto mt-5 max-w-xl text-cream/75">Tell us about your goals and audience. We'll put together a production plan and package tailored to you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" search={{ service: "Custom Proposal" }} className="rounded-full bg-gold px-7 py-4 font-bold text-charcoal hover:bg-lime">Request a proposal</Link>
            <a href={whatsappHref("Hi, I'd like a custom podcast proposal.")} target="_blank" rel="noreferrer" className="rounded-full border border-cream/40 px-7 py-4 font-bold hover:border-lime hover:text-lime">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
