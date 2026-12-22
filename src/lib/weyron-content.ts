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
    category: "Client feedback",
  },
  {
    attribution: "Dwells",
    channelName: "Dwells",
    channelUrl: "https://www.youtube.com/@D1gaming",
    quote:
      "Thanks for all the hard work, y’all. I really do appreciate the effort you put into this.",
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
    quote: "I’d love to work with Weyron Studios for future projects.",
    category: "Professional interest",
    context: "Future projects",
  },
];

// ─────────────────────────────────────────────────────────────────
// PORTFOLIO VIDEOS (Vimeo)
// "vimeoId" is the number at the end of the Vimeo link,
// e.g. https://vimeo.com/1257132727 -> "1257132727".
// "category" must be exactly one of the four names in videoCategories.
// ─────────────────────────────────────────────────────────────────

export const videoCategories = [
  "Gaming",
  "Real Estate",
  "Motion Graphics",
  "Talking Head / Explainer",
] as const;

export type VideoCategory = (typeof videoCategories)[number];

export type Project = {
  title: string;
  category: VideoCategory;
  vimeoId: string;
};

export const projects: Project[] = [
  // Gaming
  { title: "Gaming", category: "Gaming", vimeoId: "1225791552" },

  // Real Estate
  { title: "Real Estate Property Showcase", category: "Real Estate", vimeoId: "1225785620" },
  { title: "Real Estate Showcase 02", category: "Real Estate", vimeoId: "1257132727" },
  { title: "Real Estate Showcase 03", category: "Real Estate", vimeoId: "1257133161" },

  // Motion Graphics
  { title: "Motion Graphics", category: "Motion Graphics", vimeoId: "1225794284" },
  { title: "Motion Graphics 02", category: "Motion Graphics", vimeoId: "1257132551" },
  { title: "Motion Graphics 03", category: "Motion Graphics", vimeoId: "1257132664" },

  // Talking Head / Explainer
  { title: "Talking Head 01", category: "Talking Head / Explainer", vimeoId: "1257132625" },
  { title: "Talking Head 02", category: "Talking Head / Explainer", vimeoId: "1257132637" },
  { title: "Talking Head 03", category: "Talking Head / Explainer", vimeoId: "1257335958" },
];

// ─────────────────────────────────────────────────────────────────
// HOW IT WORKS
// ─────────────────────────────────────────────────────────────────

export type ProcessStep = { title: string; text: string };

export const processSteps: ProcessStep[] = [
  {
    title: "Send us your footage",
    text: "Email your raw footage (or a download link for large files) with your project description, requirements and budget.",
  },
  {
    title: "Review and pricing",
    text: "We go through everything you send, agree the final price with you, and assign the project to our team.",
  },
  {
    title: "Planning",
    text: "Our team reviews your footage, arranges the structure of the edit and picks the best clips.",
  },
  {
    title: "Music for approval",
    text: "We send you the music selected for your project for your confirmation.",
  },
  {
    title: "Your confirmation",
    text: "You confirm the music, and we move into production.",
  },
  {
    title: "Production",
    text: "We start work on your video.",
  },
  {
    title: "Watermarked delivery",
    text: "We deliver the watermarked project together with a quotation for the agreed price.",
  },
  {
    title: "Payment",
    text: "You pay the agreed amount.",
  },
  {
    title: "Final delivery",
    text: "We send you the final, unwatermarked videos.",
  },
];

export const contact = {
  email: "weyronstudios@gmail.com",
  linkedin: "https://www.linkedin.com/in/weyron-studios-7157a3414",
  instagram: "https://www.instagram.com/weyronstudios/",
  discord: "https://discord.gg/FWWRGqBCy",
};
