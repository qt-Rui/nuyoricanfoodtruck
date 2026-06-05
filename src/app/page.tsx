export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import Image from "next/image";
import { prisma } from "../../lib/prisma";
import { getSiteSettings } from "../../lib/siteSettings";
import MenuSection from "./components/MenuSection";
import Navbar from "./components/Navbar";

const MARQUEE_ITEMS = [
  "Mofongo",
  "Pernil",
  "Empanadas",
  "Tostones",
  "Arroz con Gandules",
  "Alcapurrias",
  "Maduros",
  "Tres Leches",
  "Pastelillos",
  "Bacalaítos",
];

export default async function Home() {
  const foods = await prisma.food.findMany({ orderBy: { createdAt: "desc" } });
  const { openDate, openHours, doorDashUrl } = await getSiteSettings();
  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim();

  return (
    <main id="top" className="min-h-screen bg-white">
      <Navbar doorDashUrl={doorDashUrl} instagramUrl={instagramUrl} />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-blue-600/30 blur-3xl" />
          <div className="absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-red-600/25 blur-3xl" />
          <div className="dot-grid absolute inset-0 opacity-60" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-28 sm:pt-32 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-36">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur">
              <span className="inline-block h-2 w-2 rounded-full bg-red-400" />
              Authentic Puerto Rican Street Food
            </p>

            <h1 className="mt-6 font-display text-6xl leading-[0.92] sm:text-7xl lg:text-8xl">
              <span className="block text-brand-cream">NUYORICAN</span>
              <span className="block text-red-500">FOOD TRUCK</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-white/80">
              Bold Boricua flavors made fresh daily. Mofongo, pernil, empanadas and
              more — served hot off the truck. Check today&apos;s menu, find us on the
              map, and order online.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="inline-flex items-center justify-center rounded-full bg-red-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-red-900/30 transition hover:bg-red-700"
              >
                View Menu
              </a>
              <a
                href={doorDashUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 font-bold text-brand-navy shadow-lg transition hover:bg-slate-100"
              >
                Order on DoorDash
              </a>
              <a
                href="#find-us"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Find Us
              </a>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-2 gap-3">
              <InfoPill label="Open Days" value={openDate} />
              <InfoPill label="Hours" value={openHours} />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-red-500/20 via-transparent to-blue-400/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2.25rem] border border-white/15 bg-white shadow-2xl">
                <div className="flag-stripe h-2 w-full" />
                <div className="bg-gradient-to-br from-blue-50 via-white to-red-50 p-8">
                  <Image
                    src="/NuyoRican Food Truck Logo.png"
                    alt="NuyoRican Food Truck"
                    width={700}
                    height={520}
                    className="mx-auto h-72 w-full object-contain md:h-80"
                    priority
                  />
                </div>
              </div>

              <div className="animate-floaty absolute -bottom-5 -left-5 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
                  </span>
                  <p className="text-sm font-bold text-slate-900">Open Today</p>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">{openHours}</p>
              </div>

              <div className="absolute -right-4 -top-4 rotate-3 rounded-2xl bg-red-600 px-4 py-3 text-center text-white shadow-xl">
                <p className="font-display text-2xl leading-none">100%</p>
                <p className="text-[10px] font-semibold uppercase tracking-widest">
                  Boricua
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <div className="marquee-track relative flex overflow-hidden border-y border-red-800 bg-red-600 py-3 text-white">
        <div className="animate-marquee flex shrink-0 items-center gap-8 whitespace-nowrap pr-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-8 text-sm font-bold uppercase tracking-widest">
              {item}
              <span className="text-red-300">★</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee flex shrink-0 items-center gap-8 whitespace-nowrap pr-8" aria-hidden="true">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-8 text-sm font-bold uppercase tracking-widest">
              {item}
              <span className="text-red-300">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* ================= FEATURES / ABOUT ================= */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Our Story
            </p>
            <h2 className="mt-3 font-display text-4xl text-brand-navy sm:text-5xl">
              A Taste of Puerto Rico on Wheels
            </h2>
            <p className="mt-4 text-slate-600">
              Family recipes, island spices, and a whole lot of sazón. We bring the
              vibrant flavors of Puerto Rico straight to your neighborhood — one plate
              at a time.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={<FireIcon />}
              title="Made Fresh Daily"
              text="Everything cooked to order with bold, authentic island flavor."
            />
            <FeatureCard
              icon={<HeartIcon />}
              title="Family Recipes"
              text="Traditional Boricua dishes passed down through generations."
            />
            <FeatureCard
              icon={<TruckIcon />}
              title="Catering & Events"
              text="Bring the truck to your party, office lunch, or celebration."
            />
            <FeatureCard
              icon={<BagIcon />}
              title="Order Online"
              text="Skip the line and order ahead for pickup on DoorDash."
            />
          </div>
        </div>
      </section>

      {/* ================= MENU ================= */}
      <section id="menu" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <div className="mb-10 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Hot Off The Truck
            </p>
            <h2 className="mt-3 font-display text-4xl text-brand-navy sm:text-5xl">
              Our Menu
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-600">
              Browse today&apos;s menu, catering options, and other available items.
            </p>
            <div className="mx-auto mt-5 h-1 w-24 rounded-full flag-stripe" />
          </div>

          <MenuSection foods={foods} />
        </div>
      </section>

      {/* ================= FIND US ================= */}
      <section id="find-us" className="scroll-mt-24 bg-brand-navy text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-400">
                Come Visit
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">Find Us</h2>
              <p className="mt-4 text-lg text-white/80">
                Catch us at <span className="font-semibold text-white">The Nuyorican Kitchen</span>.
                Roll through for fresh plates straight off the truck.
              </p>

              <div className="mt-8 space-y-4">
                <DetailRow icon={<PinIcon />} label="Location" value="The Nuyorican Kitchen" />
                <DetailRow icon={<CalendarIcon />} label="Open Days" value={openDate} />
                <DetailRow icon={<ClockIcon />} label="Hours" value={openHours} />
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps?&q=The%20Nuyorican%20Kitchen"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-bold text-brand-navy shadow-lg transition hover:bg-slate-100"
                >
                  Open in Google Maps
                </a>
                <a
                  href={doorDashUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-3 font-bold text-white shadow-lg transition hover:bg-red-700"
                >
                  Order on DoorDash
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
              <div className="flag-stripe h-2 w-full" />
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3513.4490310937895!2d-82.71562252461032!3d28.284718899790445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c29bd4dc20f77b%3A0x7e9c3dced870eb5c!2sThe%20Nuyorican%20Kitchen!5e0!3m2!1sen!2sus!4v1770925714430!5m2!1sen!2sus"
                className="h-[380px] w-full"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Nuyorican Kitchen map"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= CATERING CTA ================= */}
      <section id="catering" className="scroll-mt-24 bg-brand-cream">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-red px-8 py-14 text-center text-white shadow-xl sm:px-12">
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-200">
                Catering Available
              </p>
              <h2 className="mx-auto mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
                Bring the Flavor to Your Next Event
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/85">
                Parties, weddings, office lunches and celebrations — let us cater your
                event with authentic Puerto Rican dishes everyone will remember.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 font-bold text-brand-red shadow-lg transition hover:bg-slate-100"
                >
                  See Catering Menu
                </a>
                {instagramUrl ? (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
                  >
                    Message Us on Instagram
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-brand-navy text-white">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/15">
                  <Image
                    src="/NuyoRican Food Truck Icon.png"
                    alt="NuyoRican Food Truck"
                    width={48}
                    height={48}
                    className="h-10 w-10 object-contain"
                  />
                </span>
                <span className="leading-none">
                  <span className="block font-display text-xl tracking-wide text-brand-cream">
                    NUYORICAN
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-red-300">
                    Food Truck
                  </span>
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm text-white/70">
                Authentic Puerto Rican street food, made fresh daily with love and a
                whole lot of sazón.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/60">
                Explore
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="#menu" className="text-white/80 transition hover:text-white">Menu</a></li>
                <li><a href="#catering" className="text-white/80 transition hover:text-white">Catering</a></li>
                <li><a href="#find-us" className="text-white/80 transition hover:text-white">Find Us</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/60">
                Hours
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li>{openDate}</li>
                <li>{openHours}</li>
                <li>The Nuyorican Kitchen</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/60">
                Order &amp; Connect
              </h3>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={doorDashUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  Order on DoorDash
                </a>
                {instagramUrl ? (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Instagram
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <p className="text-xs text-white/60">
              © {new Date().getFullYear()} NuyoRican Food Truck — Puerto Rican flavors made with love.
            </p>
            <a
              href="/auth/signin"
              className="text-xs font-semibold text-white/60 transition hover:text-white"
            >
              Admin Login
            </a>
          </div>
        </div>
        <div className="flag-stripe h-1.5 w-full" />
      </footer>
    </main>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-wide text-white/60">
        {label}
      </p>
      <p className="mt-1 text-base font-bold text-white">{value}</p>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-navy text-white transition group-hover:bg-brand-red">
        {icon}
      </div>
      <h3 className="mt-5 text-lg font-extrabold text-brand-navy">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{text}</p>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/15">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
          {label}
        </p>
        <p className="mt-0.5 font-semibold text-white">{value}</p>
      </div>
    </div>
  );
}

/* ---------- Icons (inline, no deps) ---------- */
function FireIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3c1 3-1.5 4-1.5 6A2 2 0 0 0 13 11c.5-1 .3-2 .3-2 1.5 1 2.7 2.8 2.7 5a4 4 0 1 1-8 0c0-3 2-4.5 4-11z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
function TruckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="7" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.5" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
function BagIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 8h12l-1 12H7L6 8z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 8a3 3 0 0 1 6 0" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4 9h16M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
