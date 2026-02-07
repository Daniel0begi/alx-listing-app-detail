import { useMemo, useState } from "react";
import Pill from "../components/common/Pill";
import { FILTER_LABELS, HERO_BG, PROPERTYLISTINGSAMPLE } from "../constants";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filters = ["All", ...FILTER_LABELS];

  const filtered = useMemo(() => {
    if (activeFilter === "All") return PROPERTYLISTINGSAMPLE;
    return PROPERTYLISTINGSAMPLE.filter((p) => p.category.includes(activeFilter));
  }, [activeFilter]);

  return (
    <div className="bg-gray-50">
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Find your favorite place here!
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/90 sm:text-base">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map((label) => (
            <Pill
              key={label}
              label={label}
              active={activeFilter === label}
              onClick={() => setActiveFilter(label)}
            />
          ))}
        </div>
      </section>

      {/* Listings */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article
              key={p.name}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="relative h-48 bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                {p.discount && (
                  <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                    {p.discount}% OFF
                  </span>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-gray-900">{p.name}</h3>
                  <span className="text-sm text-gray-700">⭐ {p.rating.toFixed(2)}</span>
                </div>

                <p className="mt-1 text-sm text-gray-600">
                  {p.address.city}, {p.address.state}, {p.address.country}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {p.category.slice(0, 3).map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-end justify-between">
                  <p className="text-sm text-gray-900">
                    <span className="text-lg font-semibold">${p.price}</span>{" "}
                    <span className="text-gray-600">/ night</span>
                  </p>

                  <p className="text-xs text-gray-600">
                    {p.offers.bed} bed • {p.offers.shower} shower • {p.offers.occupants}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
