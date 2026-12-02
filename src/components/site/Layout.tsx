import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Youtube, Instagram, Facebook, Mail, Phone, MapPin, MessageCircle, Mic, Music2, Linkedin } from "lucide-react";
import { contact, socials } from "@/content/site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/media", label: "Media" },
  { to: "/contact", label: "Contact" },
] as const;

export const whatsappHref = (text = "Hi Be Believer Podcast, I'd like to enquire about a podcast.") =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-display text-xl uppercase tracking-wide">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-charcoal"><Mic className="h-5 w-5" /></span>
      Be Believer<span className="text-gold">.</span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-cream/10 bg-charcoal/80 px-5 py-3 text-cream backdrop-blur-md">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="rounded-full px-4 py-2 text-sm font-semibold transition hover:text-lime" activeProps={{ className: "bg-cream/10 text-lime" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="hidden rounded-full bg-gold px-5 py-2 text-sm font-bold text-charcoal transition hover:bg-lime md:inline-flex">Book a Podcast</Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mx-auto mt-2 max-w-7xl rounded-3xl bg-charcoal p-4 text-cream md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }} className="block rounded-2xl px-4 py-3 font-display text-2xl uppercase" activeProps={{ className: "text-lime" }}>{n.label}</Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="mt-2 block rounded-full bg-gold px-4 py-3 text-center font-bold text-charcoal">Book a Podcast</Link>
        </nav>
      )}
    </header>
  );
}

export function SocialLinks({ className = "" }: { className?: string }) {
  const items = [
    { href: socials.youtube, label: "YouTube", Icon: Youtube },
    { href: socials.instagram, label: "Instagram", Icon: Instagram },
    { href: socials.facebook, label: "Facebook", Icon: Facebook },
    { href: socials.spotify, label: "Spotify", Icon: Music2 },
    { href: socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  ];
  return (
    <div className={`flex gap-3 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 transition hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-charcoal">
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <p className="font-display text-[14vw] uppercase leading-[0.85] text-forest-light md:text-[9rem]">Be Believer</p>
        <div className="mt-12 grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-cream/70">A creative podcast studio and storytelling platform for founders, leaders, creators and inspiring personalities. Hosted by Himanshu Mavi.</p>
            <SocialLinks className="mt-6" />
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-gold">Explore</h3>
            <ul className="space-y-2">{nav.map((n) => <li key={n.to}><Link to={n.to} className="text-cream/80 hover:text-lime">{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-gold">Contact</h3>
            <ul className="space-y-3 text-cream/80">
              <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 mt-1" />{contact.phone}</li>
              <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 mt-1" />{contact.email}</li>
              <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 mt-1" />{contact.address}</li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-cream/10 pt-6 text-sm text-cream/50">© {new Date().getFullYear()} Be Believer Podcast. All rights reserved.</p>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a href={whatsappHref()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-lime text-charcoal shadow-glow transition hover:scale-110">
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="animate-in fade-in duration-500">{children}</main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}

export function PageHero({ eyebrow, title, accent, text, image, imageClass = "opacity-25" }: { eyebrow: string; title: string; accent: string; text: string; image: string; imageClass?: string }) {
  return (
    <section className="relative overflow-hidden bg-forest pb-20 pt-40 text-cream">
      <img src={image} alt="" className={`absolute inset-0 h-full w-full object-cover ${imageClass}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/70 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-6">
        <p className="mb-4 inline-block rounded-full border border-lime/40 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-lime">{eyebrow}</p>
        <h1 className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">{title} <span className="font-serif normal-case italic text-gold">{accent}</span></h1>
        <p className="mt-6 max-w-xl text-lg text-cream/75">{text}</p>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-gold px-6 py-24 text-charcoal">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <h2 className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">Your story deserves <span className="font-serif normal-case italic">to be heard.</span></h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="rounded-full bg-charcoal px-7 py-4 font-bold text-cream transition hover:bg-forest">Book a Podcast</Link>
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className="rounded-full border-2 border-charcoal px-7 py-4 font-bold transition hover:bg-charcoal hover:text-cream">WhatsApp Us</a>
        </div>
      </div>
    </section>
  );
}
