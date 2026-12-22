import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import bannerSrc from "@/assets/Weyron Studios Banner Resized.png";
import logoSrc from "@/assets/logo.png";
import {
  projects,
  videoCategories,
  processSteps,
  type VideoCategory,
  channelTestimonials,
  featuredTestimonials,
  moreTestimonials,
  contact,
} from "@/lib/weyron-content";

const bannerAsset = { url: bannerSrc };
const logoAsset = { url: logoSrc };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:image", content: `https://weyronstudios.com${bannerAsset.url}` },
      { name: "twitter:image", content: `https://weyronstudios.com${bannerAsset.url}` },
    ],
  }),
  component: Index,
});

function Index() {
  const [loaded, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1600);
    return () => clearTimeout(t);
  }, []);

  // Custom cursor
  const cursorX = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = cursorX.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="relative min-h-screen bg-[oklch(0.06_0_0)] text-[oklch(0.96_0_0)] antialiased [font-family:var(--font-sans)] selection:bg-white selection:text-black">
      <LoaderCurtain loaded={loaded} />
      <CursorDot innerRef={cursorX} />
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-white/80"
      />
      <Nav />
      <Hero />
      <WorkGrid />
      <HowItWorks />
      <Marquee />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

/* ─────────────── LOADER ─────────────── */
function LoaderCurtain({ loaded }: { loaded: boolean }) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={loaded ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 1.1, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[oklch(0.05_0_0)]"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.img
          src={logoAsset.url}
          alt="WEYRON Studios"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="h-24 w-24 rounded-full"
        />
        <div className="h-px w-40 overflow-hidden bg-white/10">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="h-full w-full bg-white"
          />
        </div>
        <p className="[font-family:var(--font-condensed)] text-xs tracking-[0.5em] text-white/50">
          LOADING THE FRAME
        </p>
      </div>
    </motion.div>
  );
}

/* ─────────────── CURSOR ─────────────── */
function CursorDot({ innerRef }: { innerRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={innerRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[70] -ml-3 -mt-3 hidden h-6 w-6 rounded-full border border-white/60 mix-blend-difference transition-[width,height,margin] duration-200 md:block"
    />
  );
}

/* ─────────────── NAV ─────────────── */
function Nav() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-12">
      <a href="#top" className="flex items-center gap-3">
        <img src={logoAsset.url} alt="WEYRON" className="h-9 w-9 rounded-full" />
        <span className="[font-family:var(--font-display)] hidden text-sm tracking-[0.35em] text-white/80 sm:block">
          WEYRON
        </span>
      </a>
      <nav className="[font-family:var(--font-condensed)] flex items-center gap-6 text-[11px] tracking-[0.35em] text-white/70 md:gap-10 md:text-xs">
        <a href="#work" className="hover:text-white">WORK</a>
        <a href="#process" className="hover:text-white">PROCESS</a>
        <a href="#voices" className="hover:text-white">VOICES</a>
        <a href="#contact" className="hover:text-white">CONTACT</a>
      </nav>
    </header>
  );
}

/* ─────────────── HERO ─────────────── */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Banner background w/ parallax */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <img
          src={bannerAsset.url}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-6 pt-28 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <img
            src={logoAsset.url}
            alt="WEYRON Studios"
            className="h-24 w-24 rounded-full md:h-32 md:w-32"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.1 }}
          className="[font-family:var(--font-condensed)] mb-6 text-xs tracking-[0.6em] text-white/50 md:text-sm"
        >
          WEYRON&nbsp;&nbsp;/&nbsp;&nbsp;STUDIOS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.3, ease: [0.22, 1, 0.36, 1] }}
          className="[font-family:var(--font-display)] max-w-4xl text-balance text-3xl font-normal leading-[1.15] tracking-tight text-white md:text-5xl lg:text-6xl"
        >
          Crafting visuals that don&rsquo;t ask for attention.
          <br />
          <span className="italic text-white/70">They take it.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.7 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#work"
            className="[font-family:var(--font-condensed)] group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-xs tracking-[0.35em] text-black transition-all hover:bg-white/90"
          >
            VIEW PORTFOLIO
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="[font-family:var(--font-condensed)] inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-3.5 text-xs tracking-[0.35em] text-white/90 transition-colors hover:border-white hover:text-white"
          >
            CONTACT
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3.4 }}
          className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/40"
        >
          <span className="[font-family:var(--font-condensed)] text-[10px] tracking-[0.5em]">SCROLL</span>
          <div className="h-10 w-px bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─────────────── WORK GRID ─────────────── */
function WorkGrid() {
  const [active, setActive] = useState<VideoCategory>(videoCategories[0]);
  const items = projects.filter((p) => p.category === active);

  return (
    <section id="work" className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
        <div>
          <p className="[font-family:var(--font-condensed)] text-[11px] tracking-[0.5em] text-white/40">
            CASE STUDIES
          </p>
          <h2 className="[font-family:var(--font-display)] mt-3 text-3xl tracking-tight text-white md:text-5xl">
            Selected work.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-white/50">
          Gaming, real estate, motion graphics and talking-head explainers. Choose a
          category to watch.
        </p>
      </div>

      <div role="tablist" aria-label="Video categories" className="mb-10 flex flex-wrap gap-3">
        {videoCategories.map((cat) => {
          const isActive = cat === active;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActive(cat)}
              className={`[font-family:var(--font-condensed)] border px-5 py-3 text-[11px] tracking-[0.3em] transition-colors ${
                isActive
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div className="border border-white/10 bg-white/[0.02] px-6 py-20 text-center">
          <p className="[font-family:var(--font-condensed)] text-[11px] tracking-[0.5em] text-white/40">
            {active.toUpperCase()}
          </p>
          <p className="[font-family:var(--font-display)] mt-4 text-xl text-white/70 md:text-2xl">
            New work for this category is coming soon.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <motion.article
              key={p.vimeoId}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col overflow-hidden border border-white/10 bg-white/[0.02] transition-colors hover:border-white/30"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <iframe
                  src={`https://player.vimeo.com/video/${p.vimeoId}?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1&background=1&title=0&byline=0&portrait=0&controls=0`}
                  title={p.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-[1.01]"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:opacity-0" />

                {/* Title label, bottom left */}
                <div className="pointer-events-none absolute bottom-3 left-3 flex flex-col gap-0.5">
                  <span className="[font-family:var(--font-condensed)] text-[9px] tracking-[0.35em] text-white/60">
                    {p.category.toUpperCase()}
                  </span>
                  <span className="[font-family:var(--font-display)] text-xs tracking-tight text-white/90 md:text-sm">
                    {p.title}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}

/* ─────────────── HOW IT WORKS ─────────────── */
function HowItWorks() {
  return (
    <section id="process" className="relative z-10 mx-auto max-w-7xl px-6 pb-24 md:pb-32">
      <div className="mb-12 md:mb-16">
        <p className="[font-family:var(--font-condensed)] text-[11px] tracking-[0.5em] text-white/40">
          PROCESS
        </p>
        <h2 className="[font-family:var(--font-display)] mt-3 text-3xl tracking-tight text-white md:text-5xl">
          How it works.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/50">
          A clear, step-by-step workflow from raw footage to final delivery.
        </p>
      </div>

      <ol className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
            className="flex flex-col bg-[oklch(0.06_0_0)] p-8 md:p-10"
          >
            <span className="[font-family:var(--font-display)] text-3xl text-white/20">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="[font-family:var(--font-display)] mt-6 text-xl text-white md:text-2xl">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/55">{step.text}</p>
          </motion.li>
        ))}
      </ol>

      <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <a
          href="#contact"
          className="[font-family:var(--font-condensed)] group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-xs tracking-[0.35em] text-black transition-all hover:bg-white/90"
        >
          START A PROJECT
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <p className="text-sm text-white/45">
          Or email us directly at{" "}
          <a href={`mailto:${contact.email}`} className="text-white/80 underline underline-offset-4 hover:text-white">
            {contact.email}
          </a>
        </p>
      </div>
    </section>
  );
}

/* ─────────────── MARQUEE ─────────────── */
function Marquee() {
  const items = [
    "COLOR",
    "EDIT",
    "MOTION",
    "SOUND",
    "GRADE",
    "STORY",
    "FINISH",
    "FRAME",
  ];
  const line = [...items, ...items, ...items];
  return (
    <div className="border-y border-white/10 py-8 overflow-hidden">
      <div className="flex animate-[marquee_38s_linear_infinite] gap-16 whitespace-nowrap [font-family:var(--font-condensed)] text-3xl tracking-[0.25em] text-white/40 md:text-5xl">
        {line.map((w, i) => (
          <span key={i} className="flex items-center gap-16">
            {w} <span className="text-white/15">◆</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { to { transform: translateX(-33.333%);} }`}</style>
    </div>
  );
}

/* ─────────────── TESTIMONIALS ─────────────── */
// Set to true to bring back the sample testimonials (featured + extra grid).
const SHOW_TEMPLATE_TESTIMONIALS = false;

function Testimonials() {
  return (
    <section id="voices" className="relative mx-auto max-w-7xl px-6 py-24 md:py-40">
      <div className="mb-16 flex flex-col items-center text-center md:mb-24">
        <p className="[font-family:var(--font-condensed)] text-[11px] tracking-[0.5em] text-white/40">
          VOICES — SELECTED
        </p>
        <h2 className="[font-family:var(--font-display)] mt-4 max-w-3xl text-balance text-4xl leading-[1.1] tracking-tight text-white md:text-6xl">
          Voices from <span className="italic text-white/70">around the work.</span>
        </h2>
      </div>

      <div className="mb-20 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {channelTestimonials.map((testimonial, i) => (
          <motion.article
            key={testimonial.attribution}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-full flex-col border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/25 md:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <span className="[font-family:var(--font-condensed)] max-w-[75%] text-[10px] leading-relaxed tracking-[0.3em] text-white/45">
                {testimonial.category === "Client feedback"
                  ? "CLIENT FEEDBACK"
                  : `PROFESSIONAL INTEREST${testimonial.context ? ` · ${testimonial.context.toUpperCase()}` : ""}`}
              </span>
            </div>

            <blockquote className="[font-family:var(--font-display)] flex-1 text-lg italic leading-relaxed text-white/90 md:text-xl">
              “{testimonial.quote}”
            </blockquote>
            <p className="mt-5 text-xs tracking-wide text-white/45">— {testimonial.attribution}</p>

            <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
              {testimonial.channelImage ? (
                <img
                  src={testimonial.channelImage}
                  alt=""
                  loading="lazy"
                  width={52}
                  height={52}
                  className="h-13 w-13 shrink-0 rounded-full border border-white/10 object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="[font-family:var(--font-display)] flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-white/60"
                >
                  {testimonial.channelName.slice(0, 1)}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs text-white/85">{testimonial.channelName}</p>
                <p className="mt-1 text-[11px] text-white/40">
                  {testimonial.subscriberCount
                    ? `${testimonial.subscriberCount} subscribers · YouTube`
                    : "YouTube channel"}
                </p>
              </div>
              <a
                href={testimonial.channelUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${testimonial.channelName} on YouTube`}
                className="[font-family:var(--font-condensed)] inline-flex shrink-0 items-center gap-1 text-[9px] tracking-[0.2em] text-white/50 transition-colors hover:text-white"
              >
                YOUTUBE
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Featured 3 */}
      {SHOW_TEMPLATE_TESTIMONIALS && (
      <div className="grid gap-6 md:grid-cols-3">
        {featuredTestimonials.map((t, i) => (
          <motion.article
            key={t.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-col overflow-hidden border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/30 md:p-8"
          >
            <div className="mb-6 overflow-hidden">
              <img
                src={t.thumbnail}
                alt=""
                loading="lazy"
                width={1280}
                height={720}
                className="aspect-video w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
            <p className="[font-family:var(--font-condensed)] mb-4 text-[10px] tracking-[0.4em] text-white/40">
              {t.platform.toUpperCase()}
            </p>
            <p className="[font-family:var(--font-display)] mb-8 flex-1 text-lg italic leading-relaxed text-white/85 md:text-xl">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <div>
                <p className="text-sm text-white">{t.name}</p>
                <p className="text-xs text-white/40">{t.handle}</p>
              </div>
              <span className="[font-family:var(--font-display)] text-3xl text-white/15">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
      )}

      {/* Remaining grid */}
      {SHOW_TEMPLATE_TESTIMONIALS && (
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {moreTestimonials.map((t, i) => (
          <motion.article
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
            className="group flex gap-4 border border-white/5 bg-white/[0.015] p-5 transition-colors hover:border-white/20"
          >
            <img
              src={t.thumbnail}
              alt=""
              loading="lazy"
              width={160}
              height={160}
              className="h-24 w-24 flex-none object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
            />
            <div className="flex flex-col">
              <p className="[font-family:var(--font-condensed)] text-[10px] tracking-[0.4em] text-white/40">
                {t.platform.toUpperCase()}
              </p>
              <p className="mt-2 line-clamp-3 text-sm italic text-white/75">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-auto pt-3">
                <p className="text-xs text-white">{t.name}</p>
                <p className="text-[11px] text-white/40">{t.handle}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      )}
    </section>
  );
}

/* ─────────────── CONTACT FORM ─────────────── */
// Get a free access key at https://web3forms.com using weyronstudios@gmail.com,
// then paste it below. Messages are delivered to that inbox.
const WEB3FORMS_ACCESS_KEY = "04240a6d-3668-4c24-a249-945ff8760e5d";

const fieldClass =
  "w-full border border-white/10 bg-transparent px-4 py-4 text-base text-white outline-none transition-colors placeholder:text-white/30 focus:border-white/40";
const labelClass =
  "[font-family:var(--font-condensed)] mb-2 block text-[10px] tracking-[0.5em] text-white/40";

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // spam trap: real visitors never fill this
    if (WEB3FORMS_ACCESS_KEY.startsWith("PASTE_")) {
      setStatus("error");
      setErrorMsg(`The form isn't connected yet. Please email us at ${contact.email}.`);
      return;
    }
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New website enquiry from ${data.get("name")}`,
          from_name: "Weyron Studios Website",
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          company: data.get("company"),
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(`Something went wrong. Please email us at ${contact.email}.`);
      }
    } catch {
      setStatus("error");
      setErrorMsg(`Could not send. Please check your connection or email us at ${contact.email}.`);
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-white/10 bg-[oklch(0.06_0_0)] px-6 py-16 text-center md:px-10">
        <p className="[font-family:var(--font-condensed)] text-[11px] tracking-[0.5em] text-white/40">
          MESSAGE SENT
        </p>
        <p className="[font-family:var(--font-display)] mt-4 text-2xl text-white md:text-3xl">
          Thank you. We&rsquo;ll get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="[font-family:var(--font-condensed)] mt-8 text-[11px] tracking-[0.4em] text-white/50 hover:text-white"
        >
          SEND ANOTHER MESSAGE
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-white/10 bg-[oklch(0.06_0_0)] px-6 py-10 md:px-10 md:py-12"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelClass}>NAME *</label>
          <input id="cf-name" name="name" type="text" required placeholder="Your name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass}>EMAIL *</label>
          <input id="cf-email" name="email" type="email" required placeholder="you@example.com" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="cf-phone" className={labelClass}>PHONE</label>
          <input id="cf-phone" name="phone" type="tel" placeholder="Optional" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="cf-company" className={labelClass}>COMPANY / BROKERAGE</label>
          <input id="cf-company" name="company" type="text" placeholder="Optional" className={fieldClass} />
        </div>
      </div>
      <div className="mt-6">
        <label htmlFor="cf-message" className={labelClass}>MESSAGE *</label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={6}
          placeholder="Tell us about your project, footage and deadline"
          className={fieldClass}
        />
      </div>
      {/* hidden spam trap */}
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="[font-family:var(--font-condensed)] border border-white/30 px-10 py-4 text-xs tracking-[0.4em] text-white transition-colors hover:bg-white hover:text-black disabled:opacity-50"
        >
          {status === "sending" ? "SENDING…" : "SEND MESSAGE"}
        </button>
        {status === "error" && (
          <p role="alert" className="text-sm text-red-300/90">{errorMsg}</p>
        )}
      </div>
    </form>
  );
}

/* ─────────────── CONTACT ─────────────── */
function Contact() {
  const links = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  ];
  return (
    <section id="contact" className="relative border-t border-white/10 px-6 py-32 md:py-48">
      <div className="mx-auto max-w-6xl">
        <p className="[font-family:var(--font-condensed)] text-[11px] tracking-[0.5em] text-white/40">
          CONTACT
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="[font-family:var(--font-display)] mt-6 max-w-5xl text-balance text-4xl leading-[1.05] tracking-tight text-white md:text-7xl lg:text-[5.5rem]"
        >
          Let&rsquo;s create something
          <br />
          <span className="italic text-white/70">unforgettable.</span>
        </motion.h2>

        <div className="mt-16 md:mt-20">
          <ContactForm />
        </div>

        <div className="mt-px grid gap-px border border-white/10 bg-white/10">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex items-center justify-between bg-[oklch(0.06_0_0)] px-6 py-8 transition-colors hover:bg-[oklch(0.09_0_0)] md:px-10 md:py-12"
            >
              <div>
                <p className="[font-family:var(--font-condensed)] text-[10px] tracking-[0.5em] text-white/40">
                  {l.label.toUpperCase()}
                </p>
                <p className="[font-family:var(--font-display)] mt-2 text-xl text-white md:text-2xl">
                  {l.value}
                </p>
              </div>
              <ArrowUpRight className="h-6 w-6 text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── FOOTER ─────────────── */
function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-3">
          <img src={logoAsset.url} alt="" className="h-7 w-7 rounded-full" />
          <span className="[font-family:var(--font-display)] text-sm tracking-[0.35em] text-white/60">
            WEYRON STUDIOS
          </span>
        </div>
        <p className="[font-family:var(--font-condensed)] text-[11px] tracking-[0.4em] text-white/30">
          © {new Date().getFullYear()} — VIDEO POST-PRODUCTION
        </p>
      </div>
    </footer>
  );
}
