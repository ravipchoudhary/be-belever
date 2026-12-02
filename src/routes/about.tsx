import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand, SocialLinks } from "@/components/site/Layout";
import { Reveal, CountUp } from "@/components/site/Reveal";
import { img, stats, careerBrands } from "@/content/site";
import hostPhoto from "@/assets/himanshu-mavi-smiling.png";
import studioFade from "@/assets/studio-fade.jpeg";
import missionBg from "@/assets/studio-mission.jpeg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Be Believer Podcast & Host Himanshu Mavi" },
      { name: "description", content: "Meet Himanshu Mavi, host of Be Believer Podcast, with 13+ years in digital media across Times of India, Radio Mirchi, Network18 and T-Series." },
      { property: "og:title", content: "About Be Believer Podcast & Host Himanshu Mavi" },
      { property: "og:description", content: "Meet Himanshu Mavi, host of Be Believer Podcast, with 13+ years in digital media across Times of India, Radio Mirchi, Network18 and T-Series." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=1200\&h=630\&fit=crop" },
      { name: "twitter:image", content: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=1200\&h=630\&fit=crop" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="Our story" title="Stories that" accent="make believers." text="A creative podcast studio and storytelling platform helping people and brands share meaningful stories." image={studioFade} imageClass="opacity-80" />

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-6xl uppercase leading-[0.9]">Brand story <span className="font-serif normal-case italic text-forest-light">& vision</span></h2>
          </Reveal>
          <Reveal delay={120} className="space-y-5 text-lg text-charcoal/80">
            <p>Be Believer Podcast was created to give entrepreneurs, founders, business leaders, creators and experts a stage to share the real journeys behind their success — the doubts, the breakthroughs and the big ideas.</p>
            <p>Our vision is to become the go-to storytelling studio for people who want to inspire, educate and build trust with their audience, through conversations that feel human and content that looks cinematic.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal px-6 py-24 text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1fr_1.2fr]">
          <Reveal className="relative">
            <img src={hostPhoto} alt="Himanshu Mavi, host of Be Believer Podcast" loading="lazy" className="aspect-[4/5] w-full rounded-[2.5rem] object-cover object-top" />
            <span className="absolute left-4 top-4 rounded-full bg-lime px-4 py-1 text-xs font-extrabold uppercase text-charcoal">The host</span>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-display text-7xl uppercase leading-[0.85] md:text-8xl">Himanshu <span className="text-gold">Mavi</span></h2>
            <p className="mt-4 text-sm font-extrabold uppercase tracking-[0.2em] text-lime">Entrepreneur | Media Professional | Podcast Host</p>
            <p className="mt-6 text-lg text-cream/80">Himanshu Mavi is a media entrepreneur and podcast host passionate about storytelling, digital media, and building meaningful connections. Through Be Believer Podcast, he brings inspiring people, entrepreneurs, and industry experts together to share their journeys, ideas, and experiences with the world.</p>
            <p className="mt-4 text-lg text-cream/80">His vision is to turn conversations into opportunities, stories into inspiration, and personal experiences into lasting impact.</p>
            <p className="mt-6 font-serif text-2xl italic text-gold">Turning stories into influence. Creating conversations that matter.</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {careerBrands.map((b) => <div key={b} className="rounded-2xl border border-cream/15 p-4 font-display text-xl uppercase transition hover:border-gold hover:text-gold">{b}</div>)}
            </div>
            <div className="mt-8 flex gap-6">
              <div><p className="font-display text-6xl text-lime"><CountUp to={13} suffix="+" /></p><p className="text-sm text-cream/60">Years in media</p></div>
              <div><p className="font-display text-6xl text-lime"><CountUp to={76} suffix="K+" /></p><p className="text-sm text-cream/60">Combined audience</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-6xl uppercase leading-[0.9]">Audience <span className="font-serif normal-case italic text-forest-light">& reach</span></h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {stats.map((s, i) => (
              <Reveal key={s.platform} delay={i * 100} className={`rounded-[2rem] p-8 ${i === 1 ? "bg-gold" : i === 2 ? "bg-forest text-cream" : "bg-lime"}`}>
                <p className="text-sm font-extrabold uppercase tracking-widest">{s.platform}</p>
                <p className="mt-6 font-display text-8xl"><CountUp to={s.value} suffix="K+" /></p>
                <p className="font-semibold">{s.label}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 rounded-[2rem] bg-charcoal p-6 text-cream"><SocialLinks /></div>
        </div>
      </section>

      <section className="relative overflow-hidden px-6 py-24 text-cream">
        <img src={missionBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/65 to-charcoal/40" />
        <div className="relative mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          <div className="md:col-span-1">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-lime">Our mission</p>
            <h2 className="mt-4 font-display text-5xl uppercase leading-[0.9]">Helping people and brands share <span className="text-gold">meaningful stories.</span></h2>
          </div>
          <img src={img("1593697909683-bccb1b9e68a4", 800)} alt="Two-person podcast set" loading="lazy" className="aspect-square w-full rounded-[2rem] object-cover" />
          <img src={img("1581368135153-a506cf13b1e1", 800)} alt="Studio microphones" loading="lazy" className="aspect-square w-full rounded-[2rem] object-cover md:mt-16" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
