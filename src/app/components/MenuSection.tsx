"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { deriveFoodCategories, type FoodCategory } from "@/lib/foodCategory";

interface Food {
  id: string;
  name: string;
  price: number;
  description: string | null;
  categories?: FoodCategory[] | null;
  category?: FoodCategory | null;
  isOnTruck: boolean;
  isForCatering: boolean;
  imageUrl?: string | null;
}

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iMzAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzFlM2E4YSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjZmZmZmZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZGMyNjI2Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjMwIiBmaWxsPSJ1cmwoI2cpIiBvcGFjaXR5PSIwLjY1Ii8+PC9zdmc+";

const buildFallbackImage = (name: string) => {
  const safeName = escapeXml((name || "Menu Item").slice(0, 28));
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1e3a8a"/>
        <stop offset="55%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#dc2626"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="900" fill="url(#bg)"/>
    <rect x="0" y="0" width="1200" height="20" fill="#1e3a8a"/>
    <rect x="0" y="20" width="1200" height="20" fill="#ffffff"/>
    <rect x="0" y="40" width="1200" height="20" fill="#dc2626"/>

    <rect x="300" y="250" width="600" height="380" rx="24" fill="rgba(255,255,255,0.25)" />
    <text x="600" y="430" text-anchor="middle" font-size="72" font-family="Arial, sans-serif" font-weight="700" fill="#0f172a">
      ${safeName}
    </text>
    <text x="600" y="500" text-anchor="middle" font-size="28" font-family="Arial, sans-serif" fill="#ffffff">
      Photo coming soon
    </text>
  </svg>`.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

function FoodCard({ food, showPrice = true }: { food: Food; showPrice?: boolean }) {
  const fallback = buildFallbackImage(food.name);
  const [src, setSrc] = useState(food.imageUrl?.trim() ? food.imageUrl : fallback);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={src || fallback}
          alt={food.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          onError={() => {
            if (src !== fallback) setSrc(fallback);
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />

        {showPrice && (
          <div className="absolute right-3 top-3 rounded-full bg-brand-red px-3.5 py-1.5 text-sm font-extrabold text-white shadow-lg ring-1 ring-white/30">
            ${food.price.toFixed(2)}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="truncate text-lg font-extrabold text-brand-navy md:text-xl">
          {food.name}
        </h3>
        <p className="mt-1.5 min-h-10 text-sm leading-relaxed text-slate-600">
          {food.description || "No description yet."}
        </p>
      </div>
      <div className="flag-stripe h-1.5 w-full" />
    </article>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6 flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="font-display text-3xl text-brand-navy md:text-4xl">{title}</h2>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-brand-blue" />
        <span className="h-2.5 w-2.5 rounded-full border border-slate-300 bg-white" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-red" />
      </div>
    </div>
  );
}

function CategoryTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 flex items-center gap-3 text-xl font-extrabold text-brand-navy">
      <span className="h-5 w-1.5 rounded-full bg-brand-red" />
      {children}
    </h3>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
      No items in <span className="font-semibold text-slate-700">{label}</span> right now — check back soon.
    </div>
  );
}

export default function MenuSection({ foods }: { foods: Food[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const { groupedFoods, totalShown } = useMemo(() => {
    const matchesQuery = (food: Food) =>
      `${food.name} ${food.description ?? ""}`
        .toLowerCase()
        .includes(normalizedQuery);

    const groupedFoods: Record<FoodCategory, Food[]> = {
      MAIN_DISHES: [],
      SIDES: [],
      DESSERTS: [],
      AVAILABLE_FOR_CATERING: [],
      OTHER_ITEMS: [],
    };

    let shownCount = 0;
    for (const food of foods) {
      if (!matchesQuery(food)) continue;
      shownCount += 1;

      const categories = deriveFoodCategories(food);
      for (const category of categories) {
        groupedFoods[category].push(food);
      }
    }

    return {
      groupedFoods,
      totalShown: shownCount,
    };
  }, [foods, normalizedQuery]);

  const renderGrid = (
    items: Food[],
    label: string,
    options?: { showPrice?: boolean }
  ) => {
    if (!items.length) {
      return <EmptyState label={label} />;
    }

    return (
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            showPrice={options?.showPrice ?? true}
          />
        ))}
      </div>
    );
  };

  return (
    <>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="w-full md:max-w-lg">
          <label htmlFor="menu-search" className="mb-2 block text-sm font-semibold text-slate-700">
            Search the Menu
          </label>
          <div className="relative">
            <svg
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
              <path d="M20 20l-3.2-3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              id="menu-search"
              aria-label="Search menu"
              placeholder="Try mofongo, empanadas, tostones…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full border border-slate-200 bg-white py-3 pl-11 pr-4 shadow-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm md:self-auto">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-red" />
          {totalShown} {totalShown === 1 ? "item" : "items"} shown
        </div>
      </div>

      <section className="space-y-14">
        <div>
          <SectionHeader
            title="Today's Menu"
            subtitle="Available now while supplies last."
          />
          <div className="space-y-10">
            {groupedFoods.MAIN_DISHES.length > 0 && (
              <div>
                <CategoryTitle>Main Dishes</CategoryTitle>
                {renderGrid(groupedFoods.MAIN_DISHES, "Main Dishes")}
              </div>
            )}

            <div>
              <CategoryTitle>Sides</CategoryTitle>
              {renderGrid(groupedFoods.SIDES, "Sides")}
            </div>

            <div>
              <CategoryTitle>Desserts</CategoryTitle>
              {renderGrid(groupedFoods.DESSERTS, "Desserts")}
            </div>
          </div>
        </div>

        <div>
          <SectionHeader
            title="Available for Catering"
            subtitle="Great for parties, events, and office lunches."
          />
          {renderGrid(groupedFoods.AVAILABLE_FOR_CATERING, "Available for Catering", {
            showPrice: false,
          })}
        </div>

        <div>
          <SectionHeader
            title="Other Items"
            subtitle="Not listed in today's menu or catering menu."
          />
          {renderGrid(groupedFoods.OTHER_ITEMS, "Other Items")}
        </div>
      </section>
    </>
  );
}
