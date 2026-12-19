import reel1 from "@/assets/reel-1 (1).jpg";
import reel2 from "@/assets/reel-2 (1).jpg";
import reel3 from "@/assets/reel-3 (1).jpg";
import reel4 from "@/assets/reel-4 (1).jpg";
import reel5 from "@/assets/reel-5 (1).jpg";
import reel6 from "@/assets/reel-6 (1).jpg";

// ─────────────────────────────────────────────────────────────────
// WEYRON STUDIOS — CONTENT
// Non-technical editors: change any string, URL, or handle below
// and the site updates. No code knowledge required.
// ─────────────────────────────────────────────────────────────────

export const showreel = {
  // YouTube video ID — replace with a new ID to swap the showreel.
  youtubeId: "JfaNNhaky2I",
  poster: reel1,
};

export type Testimonial = {
  name: string;
  handle: string;
  platform: "YouTube" | "Instagram" | "TikTok" | "Twitch" | "Vimeo" | "Brand";
  quote: string;
  thumbnail: string;
};

export const featuredTestimonials: Testimonial[] = [
  {
    name: "Alexander Roan",
    handle: "@alexroan",
    platform: "YouTube",
    quote:
      "WEYRON turned my footage into a piece of cinema. The color, the pacing — my audience noticed immediately. Retention jumped 34% overnight.",
    thumbnail: reel1,
  },
  {
    name: "Maison Vaillant",
    handle: "Paris",
    platform: "Brand",
    quote:
      "A rare studio that understands restraint. Every frame felt intentional, editorial, and unmistakably ours.",
    thumbnail: reel2,
  },
  {
    name: "Iris Delacroix",
    handle: "@irisd",
    platform: "Instagram",
    quote:
      "The grade alone was worth it. I've worked with three houses — nobody comes close to WEYRON's eye.",
    thumbnail: reel3,
  },
];

export const moreTestimonials: Testimonial[] = [
  {
    name: "Kane Marlow",
    handle: "@kanemarlow",
    platform: "YouTube",
    quote: "Every deliverable felt handcrafted. Zero notes on the first cut.",
    thumbnail: reel4,
  },
  {
    name: "Nova Athletic",
    handle: "Campaign 2026",
    platform: "Brand",
    quote: "They made a 60-second spot feel like a short film.",
    thumbnail: reel6,
  },
  {
    name: "Sable & Oak",
    handle: "Distillery",
    platform: "Brand",
    quote: "Elegant, unhurried, cinematic. Exactly the tone we wanted.",
    thumbnail: reel5,
  },
  {
    name: "Julien Marchetti",
    handle: "@julienmar",
    platform: "Vimeo",
    quote: "Rare craftsmanship. WEYRON treats every frame like a portrait.",
    thumbnail: reel2,
  },
  {
    name: "Rae Kobayashi",
    handle: "@raekb",
    platform: "TikTok",
    quote: "My work has never looked this expensive. Full stop.",
    thumbnail: reel3,
  },
  {
    name: "Halden Frost",
    handle: "@halden",
    platform: "Twitch",
    quote: "Turnaround was fast, communication cinema-grade.",
    thumbnail: reel1,
  },
];

export type ChannelTestimonial = {
  attribution: string;
  channelName: string;
  channelUrl: string;
  channelImage?: string;
  subscriberCount?: string;
  quote: string;
  date?: string;
  category: "Client feedback" | "Professional interest";
  context?: "Referral potential" | "Future projects";
};

export const channelTestimonials: ChannelTestimonial[] = [
  {
    attribution: "Hills",
    channelName: "Hills",
    channelUrl: "https://www.youtube.com/@Thehills2016",
    channelImage:
      "https://yt3.googleusercontent.com/t5mfcoZJ-f5-oJ_dggqKuX9PbzrqYA1GwGaPq_JmoHPpNNRROLaZLotDtoRiD--lq1h8tF2aHvA=s900-c-k-c0x00ffffff-no-rj",
    subscriberCount: "12.5K",
    quote:
      "The work you guys have done is fantastic and I look forward to creating future masterpieces!",
    date: "December 15, 2026",
    category: "Client feedback",
  },
  {
    attribution: "Lean McQueen",
    channelName: "Lean McQueen",
    channelUrl: "https://www.youtube.com/@Leanmcqueen",
    channelImage:
      "https://yt3.googleusercontent.com/nEA_VTlHNXTi6MGu4dCvcRf4XTCY6Ln8yBJBZv4zkAeV89lP16vrkEBPH48QCniSqcihisDkxjk=s900-c-k-c0x00ffffff-no-rj",
    subscriberCount: "10.6K",
    quote: "I love what you did with the video, you legit blew my mind.",
    date: "December 4, 2026",
    category: "Client feedback",
  },
  {
    attribution: "Dwells",
    channelName: "Dwells",
    channelUrl: "https://www.youtube.com/@D1gaming",
    quote:
      "Thanks for all the hard work, y’all. I really do appreciate the effort you put into this.",
    date: "July 22, 2026",
    category: "Client feedback",
  },
  {
    attribution: "Nerd Cave Gaming",
    channelName: "Nerd Cave",
    channelUrl: "https://www.youtube.com/@Nerdcavenetwork",
    channelImage:
      "https://yt3.googleusercontent.com/sUc0aTlxI2tmXEx3-J1QmeYy0O_z10rtQQTPesPN28WKUSbyDJKiCDuNuHbhmkiMfqZ9hgzqQlU=s900-c-k-c0x00ffffff-no-rj",
    subscriberCount: "1.43K",
    quote:
      "My wife also has a channel where she talks about books and she is looking for an editor. So there is a potential to get both of our channels.",
    date: "July 2026",
    category: "Professional interest",
    context: "Referral potential",
  },
  {
    attribution: "Ivan and Mike",
    channelName: "Ivan & Mike Team | Miami Luxury Real Estate",
    channelUrl: "https://www.youtube.com/@ivanandmiketeam",
    channelImage:
      "https://yt3.googleusercontent.com/i_o3Hx1ER39qF87gT6nOqS7fn8M-F5SNLjCnNiUzEiJ4MmyhhMtvVkD_W3aQd4NB1AnemY4m=s900-c-k-c0x00ffffff-no-rj",
    subscriberCount: "1.11K",
    quote: "I’d love to work a with Weyron Studios for future projects.",
    category: "Professional interest",
    context: "Future projects",
  },
];

export type Project = {
  title: string;
  category: string;
  vimeoId: string;
  thumbnail: string;
};

export const projects: Project[] = [
  {
    title: "SaaS Motion Graphics",
    category: "Product / Motion",
    vimeoId: "1225794284",
    thumbnail: reel2,
  },
  {
    title: "Real Estate Property Showcase",
    category: "Commercial / Lifestyle",
    vimeoId: "1225785620",
    thumbnail: reel4,
  },
  {
    title: "Gaming",
    category: "Esports / Cinematic",
    vimeoId: "1225791552",
    thumbnail: reel6,
  },
];

export const contact = {
  email: "weyronstudios@gmail.com",
  linkedin: "https://www.linkedin.com/in/weyron-studios-7157a3414",
  instagram: "https://www.instagram.com/weyronstudios/",
  discord: "https://discord.gg/FWWRGqBCy",
};