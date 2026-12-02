import { Play } from "lucide-react";
import { type Episode, thumbFor } from "@/content/site";

export function EpisodeCard({ e, big = false }: { e: Episode; big?: boolean }) {
  const href = e.youtubeId ? `https://www.youtube.com/watch?v=${e.youtubeId}` : e.url;
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group block">
      <div className={`relative overflow-hidden rounded-3xl ${big ? "aspect-[16/10]" : "aspect-video"}`}>
        <img src={thumbFor(e)} alt={`${e.title} with ${e.guest}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal from-45% via-charcoal/55 to-transparent" />
        <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-charcoal transition group-hover:scale-125">
          <Play className="ml-1 h-7 w-7 fill-current" />
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-charcoal/80 px-3 py-1 text-xs font-bold text-cream">{e.duration}</span>
        <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
          <p className="text-xs font-bold uppercase tracking-widest text-gold">{e.guest}</p>
          <h3 className="mt-1 text-lg font-medium uppercase leading-snug text-justify hyphens-auto text-gold">{e.title}</h3>
        </div>
      </div>
    </a>
  );
}
