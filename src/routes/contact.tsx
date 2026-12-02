import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, Phone, MapPin, MessageCircle, Clock, Send } from "lucide-react";
import { PageHero, SocialLinks, whatsappHref } from "@/components/site/Layout";
import { img, contact, services } from "@/content/site";
import studioFade from "@/assets/studio-fade.jpeg";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{6,18}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(1000),
});
type Form = z.infer<typeof contactSchema>;

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { service?: string } => (typeof s["service"] === "string" ? { service: s["service"] } : {}),
  head: () => ({
    meta: [
      { title: "Contact & Book a Podcast — Be Believer Podcast" },
      { name: "description", content: "Book a podcast, rent the studio or request a custom proposal from Be Believer Podcast. Enquire by form or WhatsApp." },
      { property: "og:title", content: "Contact & Book a Podcast — Be Believer Podcast" },
      { property: "og:description", content: "Book a podcast, rent the studio or request a custom proposal from Be Believer Podcast." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const options = [...services.map((s) => s.title), "Custom Proposal", "Other"];
const field = "w-full rounded-2xl border border-cream/15 bg-charcoal/50 px-4 py-3.5 text-cream placeholder:text-cream/40 outline-none transition focus:border-lime";

function Contact() {
  const { service } = Route.useSearch();
  const [form, setForm] = useState<Form>({ name: "", phone: "", email: "", service: service && options.includes(service) ? service : "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const r = contactSchema.safeParse(form);
    if (!r.success) {
      const errs: Partial<Record<keyof Form, string>> = {};
      for (const i of r.error.issues) errs[i.path[0] as keyof Form] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const accessKey = import.meta.env["VITE_WEB3FORMS_ACCESS_KEY"];
    if (!accessKey) {
      toast.error("The contact form is not configured. Please contact us on WhatsApp.");
      return;
    }

    const d = r.data;
    const formData = new FormData(e.currentTarget);
    for (const [key, value] of Object.entries(d)) formData.set(key, value);
    formData.set("access_key", accessKey);
    formData.set("subject", `New enquiry — Be Believer Podcast (${d.service})`);
    formData.set("from_name", d.name);

    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json() as { success?: boolean; message?: string };
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || "Unable to send your enquiry. Please try again.");
      }

      toast.success("Thanks! Your enquiry has been sent.");
      setForm({ name: "", phone: "", email: "", service: "", message: "" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to send your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const err = (k: keyof Form) => errors[k] && <p className="mt-1.5 text-sm text-gold">{errors[k]}</p>;

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's hit" accent="record." text="Tell us about your story, your brand or your idea. We'll get back with the next steps." image={studioFade} imageClass="opacity-80" />
      <section className="bg-forest px-6 pb-24 text-cream">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.4fr_1fr]">
          <form onSubmit={submit} noValidate className="rounded-[2.5rem] border border-cream/10 bg-charcoal/40 p-6 md:p-10">
            <h2 className="font-display text-4xl uppercase">Booking enquiry</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div><label htmlFor="name" className="mb-2 block text-sm font-bold">Name</label><input id="name" name="name" className={field} value={form.name} onChange={set("name")} placeholder="Your full name" disabled={isSubmitting} />{err("name")}</div>
              <div><label htmlFor="phone" className="mb-2 block text-sm font-bold">Phone</label><input id="phone" name="phone" type="tel" className={field} value={form.phone} onChange={set("phone")} placeholder="+91 ..." disabled={isSubmitting} />{err("phone")}</div>
              <div><label htmlFor="email" className="mb-2 block text-sm font-bold">Email</label><input id="email" name="email" type="email" className={field} value={form.email} onChange={set("email")} placeholder="you@company.com" disabled={isSubmitting} />{err("email")}</div>
              <div><label htmlFor="service" className="mb-2 block text-sm font-bold">Service interested in</label>
                <select id="service" name="service" className={field} value={form.service} onChange={set("service")} disabled={isSubmitting}>
                  <option value="">Choose a service</option>
                  {options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>{err("service")}</div>
              <div className="md:col-span-2"><label htmlFor="message" className="mb-2 block text-sm font-bold">Message</label><textarea id="message" name="message" rows={5} className={field} value={form.message} onChange={set("message")} placeholder="Tell us about your podcast idea, dates or goals" disabled={isSubmitting} />{err("message")}</div>
            </div>
            <button type="submit" disabled={isSubmitting} className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-bold text-charcoal transition hover:bg-lime disabled:cursor-not-allowed disabled:opacity-60">{isSubmitting ? "Sending..." : "Send enquiry"} <Send className="h-5 w-5" /></button>
          </form>

          <div className="space-y-5">
            <a href={whatsappHref()} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-[2rem] bg-lime p-6 text-charcoal transition hover:-translate-y-1">
              <MessageCircle className="h-10 w-10" /><div><p className="font-display text-2xl uppercase">WhatsApp enquiry</p><p className="text-sm">Quick chat about bookings</p></div>
            </a>
            <div className="space-y-4 rounded-[2rem] border border-cream/10 p-6">
              <p className="flex gap-3"><Mail className="h-5 w-5 text-gold" />{contact.email}</p>
              <p className="flex gap-3"><Phone className="h-5 w-5 text-gold" />{contact.phone}</p>
              <p className="flex gap-3"><Clock className="h-5 w-5 text-gold" />{contact.hours}</p>
            </div>
            <div className="overflow-hidden rounded-[2rem] bg-charcoal">
              <img src={img("1598488035139-bdbb2231ce04", 800)} alt="Be Believer studio" loading="lazy" className="h-44 w-full object-cover opacity-80" />
              <div className="p-6"><p className="font-display text-2xl uppercase">Studio location</p><p className="mt-2 flex gap-2 text-cream/75"><MapPin className="h-5 w-5 shrink-0 text-gold" />{contact.address}</p></div>
            </div>
            <div className="rounded-[2rem] border border-cream/10 p-6"><p className="mb-4 font-bold">Follow the show</p><SocialLinks /></div>
          </div>
        </div>
      </section>
    </>
  );
}
