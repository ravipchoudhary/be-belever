import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mic, Video, Sparkles, Users, Radio, Clapperboard } from "lucide-react";
import { Reveal, CountUp } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/Layout";
import { EpisodeCard } from "@/components/site/Cards";
import { heroImg, stats, episodes, services, guests, careerBrands } from "@/content/site";
import hostPhoto from "@/assets/himanshu-mavi-smiling.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Be Believer Podcast — Real People. Real Stories. Big Ideas." },
      { name: "description", content: "A premium podcast studio for founders, leaders and creators. Podcast production, studio rental, interviews and short-form content." },
      { property: "og:title", content: "Be Believer Podcast — Real People. Real Stories. Big Ideas." },
      { property: "og:description", content: "A premium podcast studio for founders, leaders and creators. Podcast production, studio rental, interviews and short-form content." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200\&h=630\&fit=crop" },
      { name: "twitter:image", content: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200\&h=630\&fit=crop" },
    ],
  }),
  component: Home,
});

const icons = [Mic, Radio, Users, Sparkles, Clapperboard, Video];
const why = [
  { t: "13+ years of media craft", d: "Led by a host with experience across Times of India, Radio Mirchi, Network18 and T-Series." },
  { t: "A ready-made audience", d: "76K+ combined followers across YouTube, Facebook and Instagram." },
  { t: "Cinematic quality", d: "Multi-camera, studio lighting and broadcast audio on every shoot." },
  { t: "Story-first approach", d: "We shape conversations that people actually finish — and share." },
];

function Home() {
  return (
    <>
      <section className="relative flex min-h-screen items-end overflow-hidden bg-charcoal text-cream">
        <img src={heroImg} alt="Podcast studio with microphones and studio lighting" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-forest/40" />
        <div className="absolute right-[8%] top-[22%] hidden h-40 w-40 animate-spin rounded-full border border-dashed border-lime/50 [animation-duration:20s] md:block" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-36">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-lime px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-charcoal">
            <span className="h-2 w-2 animate-pulse rounded-full bg-destructive" /> On air · Hosted by Himanshu Mavi
          </p>
          <h1 className="font-display text-[17vw] uppercase leading-[0.82] md:text-[9.5rem]">
            Real people.<br /><span className="text-outline">Real stories.</span><br /><span className="text-gold">Big</span> <span className="font-serif normal-case italic text-lime">ideas.</span>
          </h1>
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-lg text-cream/80">Conversations that inspire, stories that connect and content that builds your brand.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/services" className="rounded-full bg-gold px-7 py-4 font-bold text-charcoal transition hover:bg-lime">Explore Our Studio</Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-4 font-bold transition hover:border-lime hover:text-lime">Book a Podcast <ArrowUpRight className="h-5 w-5" /></Link>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden bg-lime py-4 text-charcoal">
        <div className="flex w-max animate-marquee gap-10 font-display text-3xl uppercase">
          {[...Array(2)].flatMap((_, k) => ["Founders", "★", "Leaders", "★", "Creators", "★", "Experts", "★", "Storytellers", "★"].map((w, i) => <span key={`${k}-${i}`}>{w}</span>))}
        </div>
      </div>

      <section className="bg-forest px-6 py-20 text-cream">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.platform} delay={i * 120} className="rounded-3xl border border-cream/10 bg-charcoal/40 p-8 transition hover:-translate-y-2 hover:border-lime">
              <p className="font-display text-8xl text-gold"><CountUp to={s.value} suffix="K+" /></p>
              <p className="mt-2 text-lg font-semibold">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <Reveal className="relative">
            <img src={hostPhoto} alt="Himanshu Mavi, host of Be Believer Podcast" loading="lazy" className="aspect-[4/5] w-full rounded-[2.5rem] object-cover object-top" />
            <div className="absolute -bottom-6 -right-4 rotate-[-6deg] rounded-2xl bg-gold px-6 py-4 font-display text-2xl uppercase shadow-xl md:-right-8">13+ yrs in media</div>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-forest-light">About the podcast</p>
            <h2 className="mt-4 font-display text-6xl uppercase leading-[0.9] md:text-7xl">A studio built for <span className="font-serif normal-case italic text-forest-light">believers.</span></h2>
            <p className="mt-6 text-lg text-charcoal/75">Be Believer Podcast is a creative podcast studio and digital storytelling platform for entrepreneurs, founders, business leaders, creators, experts and inspiring personalities. Hosted by Himanshu Mavi, we turn honest conversations into content that moves people.</p>
            <div className="mt-6 flex flex-wrap gap-2">{careerBrands.map((b) => <span key={b} className="rounded-full border border-charcoal/20 px-4 py-1.5 text-sm font-semibold">{b}</span>)}</div>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-bold underline decoration-gold decoration-4 underline-offset-8 hover:text-forest-light">Meet the host <ArrowUpRight className="h-5 w-5" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal px-6 py-24 text-cream">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-6xl uppercase leading-[0.9] md:text-7xl">Featured <span className="font-serif normal-case italic text-lime">episodes</span></h2>
            <Link to="/media" className="rounded-full border border-cream/30 px-6 py-3 font-bold hover:border-lime hover:text-lime">All episodes</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Reveal className="md:col-span-2 md:row-span-2"><EpisodeCard e={episodes[0]!} big /></Reveal>
            {episodes.slice(1, 3).map((e, i) => <Reveal key={i} delay={i * 120}><EpisodeCard e={e} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-6xl uppercase leading-[0.9] md:text-7xl">What we <span className="font-serif normal-case italic text-forest-light">make</span></h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s, i) => {
              const Icon = icons[i]!;
              return (
                <Reveal key={s.slug} delay={(i % 3) * 100}>
                  <Link to="/services" hash={s.slug} className={`group block h-full rounded-[2rem] p-8 transition hover:-translate-y-2 hover:rotate-[-1deg] ${i % 3 === 1 ? "bg-forest text-cream" : i % 3 === 2 ? "bg-gold" : "bg-card border border-charcoal/10"}`}>
                    <Icon className="h-10 w-10" />
                    <h3 className="mt-10 font-display text-3xl uppercase leading-none">{s.title}</h3>
                    <p className="mt-3 opacity-75">{s.short}</p>
                    <ArrowUpRight className="mt-6 h-6 w-6 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-forest px-6 py-24 text-cream">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.3fr]">
          <h2 className="font-display text-6xl uppercase leading-[0.9] md:sticky md:top-28 md:self-start md:text-7xl">Why <span className="text-gold">Be Believer?</span></h2>
          <div className="space-y-4">
            {why.map((w, i) => (
              <Reveal key={w.t} delay={i * 80} className="flex gap-6 rounded-3xl border border-cream/10 p-6 transition hover:border-lime hover:bg-charcoal/30">
                <span className="font-display text-5xl text-lime">0{i + 1}</span>
                <div><h3 className="text-xl font-bold">{w.t}</h3><p className="mt-1 text-cream/70">{w.d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-6xl uppercase leading-[0.9] md:text-7xl">Featured <span className="font-serif normal-case italic text-forest-light">guests</span></h2>
          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
            {guests.map((g, i) => (
              <Reveal key={i} delay={i * 80} className={i % 2 ? "md:mt-12" : ""}>
                <div className="group overflow-hidden rounded-[2rem]">
                  <img src={g.photo} alt={g.name} loading="lazy" className="aspect-[3/4] w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                </div>
                <p className="mt-3 font-bold">{g.name}</p><p className="text-sm text-charcoal/60">{g.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
