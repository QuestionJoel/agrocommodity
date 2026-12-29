"use client";

import { useState } from "react";
import { CommodityCard } from "@/components/commodity-card";
import { Icon, type IconName } from "@/components/icon";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { commodityCategories, publishedCommodities, type CommodityCategory } from "@/data/commodities";

const categoryIcons: Record<CommodityCategory, IconName> = {
  "Oilseeds and Nuts": "leaf",
  "Spices and Botanicals": "leaf",
  "Grains and Legumes": "package",
  "Industrial Agricultural Commodities": "layers",
};

const categoryLabels: Record<CommodityCategory, string> = {
  "Oilseeds and Nuts": "Oilseeds & Nuts",
  "Spices and Botanicals": "Spices & Botanicals",
  "Grains and Legumes": "Grains & Legumes",
  "Industrial Agricultural Commodities": "Industrial Agricultural Commodities",
};

export function CommodityCatalogue() {
  const [category, setCategory] = useState<CommodityCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const results = publishedCommodities.filter(item =>
    (category === "all" || item.category === category) &&
    [item.name, item.category, item.shortDescription, ...item.industrialApplications]
      .join(" ").toLowerCase().includes(search.trim().toLowerCase()),
  );

  function reset() {
    setCategory("all");
    setQuery("");
    setSearch("");
  }

  return (
    <section className="catalogue-browser" aria-labelledby="catalogue-title">
      <form className="catalogue-search" role="search" onSubmit={event => { event.preventDefault(); setSearch(query); }}>
        <Icon name="search" />
        <label className="sr-only" htmlFor="commodity-search">Search commodities</label>
        <input id="commodity-search" type="search" placeholder="Search for a commodity (e.g. Sesame, Hibiscus, Cocoa...)" value={query}
          onChange={event => { setQuery(event.target.value); if (!event.target.value) setSearch(""); }} />
        <button type="submit">Search</button>
      </form>
      <div className="catalogue-filters" aria-label="Filter by commodity category" role="group">
        <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
          <Icon name="layers" /> All Commodities <span>({publishedCommodities.length})</span>
        </button>
        {commodityCategories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>
          <Icon name={categoryIcons[item]} /> {categoryLabels[item]} <span>({publishedCommodities.filter(product => product.category === item).length})</span>
        </button>)}
      </div>
      <div className="catalogue-heading">
        <h2 id="catalogue-title">Our Commodity Catalogue</h2>
        <p>Explore our key agricultural commodities available for sourcing and trade.</p>
      </div>
      <p className="sr-only" role="status">{results.length} commodities shown.</p>
      {results.length ? <div className="catalogue-grid">
        {results.map((item, index) => <ScrollReveal key={item.id} className="catalogue-card-wrap" staggerIndex={index % 3}>
          <CommodityCard commodity={item} catalogue />
        </ScrollReveal>)}
      </div> : <div className="catalogue-empty">
        <p>No commodities match your search and category.</p>
        <button className="button button-green" type="button" onClick={reset}>Clear filters</button>
      </div>}
    </section>
  );
}
