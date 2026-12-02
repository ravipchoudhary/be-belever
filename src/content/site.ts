// Editable site content. Replace placeholders (marked [ADD ...]) with real details.
const u = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
export const img = u;

import reel1 from "@/assets/reel-1.jpg";
import reel2 from "@/assets/reel-2.jpg";
import reel3 from "@/assets/reel-3.jpg";
import reel4 from "@/assets/reel-4.jpg";
import guestSachin from "@/assets/Business.png";
import guestVirender from "@/assets/Modern_The_Untold_Mystery_YouTube_Thumbnail.png";
import guestRahul from "@/assets/Screenshot_2026-07-19_at_21.01.40.png";
import guestJitendra from "@/assets/Serious_Man_in_Orange_Shirt.png";

export const contact = {
  phone: "+91 8796925778",
  whatsapp: "918796925778", // digits only with country code, e.g. 919999999999
  email: "contact@himanshumavi.com",
  address: "BHEL Society, Sector 17, Noida 201301",
  hours: "Mon–Sat, 10am–8pm",
};

export const socials = {
  youtube: "https://www.youtube.com/@BeBelieverPodcast/videos",
  instagram: "https://www.instagram.com/bebelieverpodcast",
  facebook: "https://www.facebook.com/BeBelieverPodcast",
  spotify: "https://open.spotify.com/show/75L86newxHKDbrYtsPN1ws",
  linkedin: "https://in.linkedin.com/in/himanshupradhan",
};

export const stats = [
  { value: 25, label: "YouTube subscribers", platform: "YouTube" },
  { value: 38, label: "Facebook followers", platform: "Facebook" },
  { value: 13, label: "Instagram followers", platform: "Instagram" },
];

export const heroImg = u("1598488035139-bdbb2231ce04", 2000);

export type Episode = { title: string; guest: string; youtubeId?: string; url: string; thumb: string; duration: string };
// Add a youtubeId to use the real YouTube thumbnail automatically.
export const episodes: Episode[] = [
  { title: "Wildlife Podcast 2026: Man-Eater Tiger Stories in Hindi Jim Corbett | Wildlife Guide Interview", guest: "Wildlife Guide", youtubeId: "Y9TS397HhGI", url: "https://youtu.be/Y9TS397HhGI", thumb: u("1590602847861-f357a9332bbc"), duration: "55:17" },
  { title: "VEG vs. NON VEG. | Who is STRONGER & will LIVE MORE? | Carnivore Diet in India Benefits ft. Dr. K", guest: "Dr. K", youtubeId: "AKhSP4em6CY", url: "https://youtu.be/AKhSP4em6CY", thumb: u("1589903308904-1010c2294adc"), duration: "36:40" },
  { title: "Lawyer Podcast 2026: Jail, Bail & Court Ka सच | Police Arrest के बाद क्या है? | Adv. Virender Verma", guest: "Adv. Virender Verma", youtubeId: "Lv6IrdCozCs", url: "https://youtu.be/Lv6IrdCozCs", thumb: u("1593697909683-bccb1b9e68a4"), duration: "1:37:52" },
  { title: "Noida Real Estate 2026: Plot vs. Flats | Property Frauds & Scams in India | Noida Masterplan 2041", guest: "Real Estate Expert", youtubeId: "Gj8Swkvanf8", url: "https://youtu.be/Gj8Swkvanf8", thumb: u("1478737270239-2f02b77fc618"), duration: "1:11:55" },
  { title: "Celebrity Makeup Artist on Bridal Makeup Scams, Skin Mistakes & Industry Reality | ft. Dhvani Shah", guest: "Dhvani Shah", youtubeId: "GAfppz1FJD0", url: "https://youtu.be/GAfppz1FJD0", thumb: u("1581368135153-a506cf13b1e1"), duration: "1:07:16" },
  { title: "How to Build a Business from Scratch in India | Real Entrepreneur Journey | Jitendra Sharma", guest: "Jitendra Sharma", youtubeId: "ejb2FFcLBp8", url: "https://youtu.be/ejb2FFcLBp8", thumb: u("1516280440614-37939bbacd81"), duration: "1:17:02" },
];
export const thumbFor = (e: Episode) => (e.youtubeId ? `https://i.ytimg.com/vi/${e.youtubeId}/hqdefault.jpg` : e.thumb);

export const reels = [
  { title: "₹12,000 mahine ki salary… aur Police Station mein ₹500 ki demand!", url: "https://www.instagram.com/reel/Df7AAd1kVCo/", thumb: reel1 },
  { title: "Tiger vs Leopard vs Elephant vs Sloth Bear — kise sabse zyada dar lagega?", url: "https://www.instagram.com/reel/DfMvLQFAYkK/", thumb: reel2 },
  { title: "Company आपकी working conditions अचानक बदल सकती हैं?", url: "https://www.instagram.com/reel/DcbSCzQE2lM/", thumb: reel3 },
  { title: "Top 5 best luxury sectors of Noida!", url: "https://www.instagram.com/reel/DbLpFVGDjx-/", thumb: reel4 },
];

export const guests = [
  { name: "Sachin Bhatt", role: "Traveller", photo: guestSachin },
  { name: "Adv. Virender Verma", role: "Advocate", photo: guestVirender },
  { name: "Rahul Rohatgi", role: "Real Estate Expert", photo: guestRahul },
  { name: "Jitendra Sharma", role: "Founder, Jazz And Sizzle Jewellery", photo: guestJitendra },
];

export const collaborations = ["[Brand 1]", "[Brand 2]", "[Brand 3]", "[Brand 4]", "[Brand 5]", "[Brand 6]"];

export const behindScenes = [
  u("1598488035139-bdbb2231ce04", 900), u("1585386959984-a4155224a1ad", 900), u("1590650153855-d9e808231d41", 900),
  u("1556761175-5973dc0f32e7", 900), u("1593697909683-bccb1b9e68a4", 900),
];

export const services = [
  { slug: "production", title: "Professional Podcast Production", short: "End-to-end podcast production, from concept and scripting to multi-camera recording and final edit.", benefits: ["Multi-camera 4K setup", "Broadcast-grade audio", "Editing, colour & mixing"], img: u("1590602847861-f357a9332bbc") },
  { slug: "rental", title: "Podcast Studio Rental", short: "A fully equipped, styled studio ready for your recording session — just walk in and press record.", benefits: ["Ready-to-use sets", "Mics, lights & cameras included", "Technical assistance"], img: u("1598488035139-bdbb2231ce04") },
  { slug: "interviews", title: "Founder & CEO Interviews", short: "Long-form conversations that reveal the vision, journey and lessons behind leaders and their companies.", benefits: ["Research-led questions", "Thought-leadership positioning", "Distribution to our audience"], img: u("1560250097-0b93528c311a") },
  { slug: "branding", title: "Personal Branding", short: "Build authority and trust with content that puts your voice, expertise and personality front and centre.", benefits: ["Content strategy", "Consistent visual identity", "Audience growth plan"], img: u("1507003211169-0a1dd7228f2d") },
  { slug: "storytelling", title: "Brand Storytelling", short: "Turn your brand's purpose and people into stories audiences remember and share.", benefits: ["Narrative development", "Emotion-led editing", "Multi-platform formats"], img: u("1492691527719-9d1e07e534b4") },
  { slug: "corporate", title: "Business & Corporate Podcasts", short: "Internal and external podcast series for companies, teams and industry communities.", benefits: ["Series planning", "Leadership & team episodes", "Professional brand fit"], img: u("1556761175-5973dc0f32e7") },
  { slug: "reels", title: "Promotional Reels & Short-Form Content", short: "Scroll-stopping reels and shorts cut from your episodes, built for Instagram, YouTube and Facebook.", benefits: ["Vertical edits & captions", "Hook-first storytelling", "Ready-to-post batches"], img: u("1611532736597-de2d4265fba3") },
  { slug: "on-location", title: "On-Location Podcast Shoots", short: "We bring the studio to you — offices, events and venues, with the same premium quality.", benefits: ["Portable studio kit", "Event & office shoots", "Fast turnaround"], img: u("1585386959984-a4155224a1ad") },
  { slug: "video", title: "Video Production & Social Media Content", short: "Cinematic videos and social content that grow your reach and give your brand a consistent voice.", benefits: ["Shoot, edit & motion graphics", "Platform-native content", "Monthly content packages"], img: u("1574717024653-61fd2cf4d44d") },
];

export const careerBrands = ["Times of India", "Radio Mirchi", "Network18", "T-Series"];
