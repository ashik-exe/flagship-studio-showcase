import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";
import { ArrowRight, ArrowUpRight, Compass, Moon, Star, Sun, Wind } from "lucide-react";
import pyramidsUrl from "../assets/pyramids_haze.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sahra — Private expeditions across ancient Egypt" },
      {
        name: "description",
        content:
          "Small-group and private journeys through Giza, Luxor, Aswan and the Western Desert, led by Egyptologists.",
      },
      { property: "og:title", content: "Sahra — Ancient worlds, beyond known time" },
      {
        property: "og:description",
        content: "Private expeditions across Egypt, led by Egyptologists.",
      },
    ],
  }),
  component: Index,
});

const NAV = ["Journeys", "Expeditions", "Journal", "About"];

const JOURNEYS = [
  { n: "01", title: "The Giza Dawn", days: "4 days", price: "from $2,480", place: "Giza · Saqqara", note: "Private entry to the Great Pyramid before the gates open." },
  { n: "02", title: "Nile of Kings", days: "8 days", price: "from $5,900", place: "Luxor · Aswan", note: "A restored 1920s dahabiya, six cabins, no crowds." },
  { n: "03", title: "White Desert Nights", days: "5 days", price: "from $3,250", place: "Farafra · Bahariya", note: "Chalk formations by moonlight, camp under open sky." },
  { n: "04", title: "Abu Simbel Solstice", days: "6 days", price: "from $4,720", place: "Aswan · Nubia", note: "Witness the sun reach the sanctuary on Feb 22." },
];

const FIRST_JOURNEY = JOURNEYS[0] ?? { n: "01", title: "", days: "", price: "", place: "", note: "" };

const DAY = [
  { icon: Sun, time: "05:40", title: "First light at Khufu", text: "Your Egyptologist meets you at the plateau before the public arrives." },
  { icon: Wind, time: "11:00", title: "Into the Saqqara tombs", text: "Painted chambers opened for small groups only, by permit." },
  { icon: Compass, time: "16:30", title: "Felucca on the Nile", text: "Mint tea, a quiet sail, and the city turning gold." },
  { icon: Moon, time: "21:00", title: "Dinner beneath the stars", text: "A private table in the dunes, cooked over open fire." },
];

function Reveal({ children, delay = 0 }: { children: ReactElement | string; delay?: number }): ReactElement {
  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.08em]">
      <span className="rise inline-block" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

function Hero(): ReactElement {
  const ref = useRef<HTMLElement>(null);
  const [m, setM] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const onScroll = (): void => {
      setScroll(Math.min(window.scrollY / window.innerHeight, 1));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return (): void => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setM({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-background"
    >
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-2 font-display text-2xl text-primary">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-[10px] text-primary-foreground">𓂀</span>
          Sahra
        </a>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="transition-colors hover:text-primary">
              {n}
            </a>
          ))}
        </nav>
        <a href="#plan" className="rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground transition-transform hover:scale-[1.03]">
          Plan a trip
        </a>
      </header>

      <div
        className="relative z-10 mx-auto mt-10 flex max-w-5xl flex-col items-center px-6 text-center md:mt-14"
        style={{ transform: `translateY(${scroll * -80}px)`, opacity: 1 - scroll * 1.2 }}
      >
        <a href="#journeys" className="fade group mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 py-1 pl-1 pr-3 text-xs text-muted-foreground backdrop-blur-sm" style={{ animationDelay: "100ms" }}>
          <span className="rounded-full bg-primary px-2 py-0.5 text-primary-foreground">2027</span>
          Abu Simbel solstice departures now open
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </a>
        <h1 className="font-display text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.92] tracking-[-0.03em] text-primary">
          <Reveal delay={150}>Ancient worlds</Reveal>
          <br />
          <Reveal delay={300}>
            <span>
              beyond <em className="italic text-accent-foreground">known</em> time
            </span>
          </Reveal>
        </h1>
        <p className="fade mt-6 max-w-md text-balance text-muted-foreground" style={{ animationDelay: "600ms" }}>
          Private expeditions through monuments, deserts and five thousand years of stories — led by Egyptologists.
        </p>
        <div className="fade mt-8 flex gap-3" style={{ animationDelay: "750ms" }}>
          <a href="#journeys" className="rounded-full border border-primary/40 px-6 py-3 text-sm text-primary transition-colors hover:bg-primary/5">Explore journeys</a>
          <a href="#plan" className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]">Plan a trip</a>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%]">
        <img
          src={pyramidsUrl}
          alt="The pyramids of Giza and the Sphinx rising out of a dusty haze"
          width={1672}
          height={941}
          fetchPriority="high"
          className="zoom-in absolute inset-0 h-full w-full object-cover object-bottom transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${m.x * -24}px, ${m.y * -12 + scroll * 60}px, 0) scale(${1.08 + scroll * 0.08})`,
            maskImage: "linear-gradient(to bottom, transparent 0%, black 55%)",
          }}
        />
        <div className="dust absolute inset-0" style={{ transform: `translate3d(${m.x * 40}px, ${m.y * 20}px, 0)` }} />
      </div>

      <div className="relative z-10 mt-auto mx-auto flex w-full max-w-7xl items-end justify-between px-6 pb-6 text-xs text-primary-foreground/80">
        <span className="hidden md:block">29.9792° N, 31.1342° E</span>
        <span className="flex items-center gap-2">
          <span className="block h-8 w-px animate-pulse bg-primary-foreground/60" /> Scroll
        </span>
        <span className="hidden md:block">Est. Cairo, 2011</span>
      </div>
    </section>
  );
}

function Index(): ReactElement {
  const [active, setActive] = useState(0);
  const j = JOURNEYS.find((_, i) => i === active) ?? FIRST_JOURNEY;
  return (
    <main className="bg-background text-foreground">
      <Hero />

      <section id="about" className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-[1fr_1.4fr]">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Our manifesto</p>
        <p className="font-display text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.08] text-primary">
          We don't run tours. We open doors that close at sunset, walk the quiet hours with scholars, and keep every group
          <em className="italic text-accent-foreground"> under twelve travellers.</em>
        </p>
        <div />
        <dl className="grid grid-cols-3 gap-6 border-t border-border pt-8">
          {[["14", "years in Egypt"], ["38", "Egyptologist guides"], ["4.97", "guest rating"]].map(([a, b]) => (
            <div key={b}>
              <dt className="font-display text-4xl text-primary md:text-5xl">{a}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{b}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="journeys" className="bg-primary py-28 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-none">Signature journeys</h2>
            <p className="max-w-xs text-sm text-primary-foreground/70">Four routes, refined over a decade. Each can be taken privately, on your dates.</p>
          </div>
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
            <ul>
              {JOURNEYS.map((x, i) => (
                <li key={x.n}>
                  <button
                    type="button"
                    onMouseEnter={() => { setActive(i); }}
                    onClick={() => { setActive(i); }}
                    className={`group grid w-full grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 border-t border-primary-foreground/15 py-6 text-left transition-opacity ${active === i ? "opacity-100" : "opacity-50 hover:opacity-80"}`}
                  >
                    <span className="text-xs">{x.n}</span>
                    <span className="truncate font-display text-3xl md:text-5xl">{x.title}</span>
                    <ArrowUpRight className={`h-6 w-6 transition-transform ${active === i ? "rotate-45" : ""}`} />
                  </button>
                </li>
              ))}
            </ul>
            <div key={j.n} className="fade relative overflow-hidden rounded-3xl bg-primary-foreground/5 p-8 ring-1 ring-primary-foreground/10">
              <img src={pyramidsUrl} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity" />
              <div className="relative flex h-full min-h-80 flex-col">
                <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/70">{j.place}</p>
                <p className="mt-auto font-display text-4xl leading-tight">{j.note}</p>
                <div className="mt-8 flex justify-between border-t border-primary-foreground/20 pt-4 text-sm">
                  <span>{j.days}</span>
                  <span>{j.price}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="expeditions" className="mx-auto max-w-7xl px-6 py-28">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">A day with Sahra</p>
        <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] text-primary">From first light to the last star.</h2>
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
          {DAY.map(({ icon: Icon, time, title, text }) => (
            <article key={time} className="group bg-card p-8 transition-colors hover:bg-secondary">
              <Icon className="h-6 w-6 text-accent-foreground transition-transform duration-500 group-hover:rotate-45" />
              <p className="mt-10 text-sm text-muted-foreground">{time}</p>
              <h3 className="mt-2 font-display text-2xl text-primary">{title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="journal" className="border-y border-border bg-secondary py-24">
        <figure className="mx-auto max-w-4xl px-6 text-center">
          <div className="flex justify-center gap-1 text-accent-foreground">
            {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}
          </div>
          <blockquote className="mt-8 font-display text-[clamp(1.8rem,4vw,3.4rem)] leading-[1.1] text-primary">
            “Standing alone inside the King's Chamber at dawn, I understood why people have crossed oceans for this.”
          </blockquote>
          <figcaption className="mt-8 text-sm text-muted-foreground">Clara Lindqvist — The Giza Dawn, March 2026</figcaption>
        </figure>
      </section>

      <section id="plan" className="px-6 py-28">
        <div className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-primary px-8 py-20 text-center text-primary-foreground md:py-28">
          <img src={pyramidsUrl} alt="" className="absolute inset-0 h-full w-full object-cover object-bottom opacity-40 mix-blend-soft-light" />
          <div className="relative">
            <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95]">Your journey begins<br /><em className="italic">at the edge of the sand.</em></h2>
            <p className="mx-auto mt-6 max-w-md text-primary-foreground/75">Tell us your dates and pace. A trip designer replies within one working day.</p>
            <form className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); }}>
              <input type="email" required placeholder="you@email.com" aria-label="Email" className="flex-1 rounded-full bg-primary-foreground/10 px-5 py-3 text-sm placeholder:text-primary-foreground/50 outline-hidden ring-1 ring-primary-foreground/20 focus:ring-primary-foreground/60" />
              <button type="submit" className="rounded-full bg-primary-foreground px-6 py-3 text-sm text-primary transition-transform hover:scale-[1.03]">Start planning</button>
            </form>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 pb-10 text-sm text-muted-foreground">
        <span className="font-display text-2xl text-primary">Sahra</span>
        <span>© 2026 Sahra Expeditions · Zamalek, Cairo</span>
      </footer>
    </main>
  );
}
