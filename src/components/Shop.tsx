// import InstagramLink from "./InstagramLink";
import ListingLink from "./ListingLink";
import FilterMenu from "./FilterMenu";
import ProductPhotos from "./ProductPhotos";
import { useRef, useState } from "react";
import { products, themes, shippingLabels, type Product } from "../data/links";

const destinations = {
  Germany: ["germany", "europe", "worldwide"],
  "Europe (outside Germany)": ["europe", "worldwide"],
  "Rest of the world": ["worldwide"],
} satisfies Record<string, Product["shipping"][]>;

const fields = [
  {
    key: "category",
    label: "Product type",
    all: "All products",
    options: [...new Set(products.map((p) => p.category))],
  },
  {
    key: "theme",
    label: "Theme",
    all: "All themes",
    options: themes.filter((theme) =>
      products.some((p) => p.themes.includes(theme)),
    ),
  },
  {
    key: "destination",
    label: "Ships to",
    all: "All destinations",
    options: Object.keys(destinations),
  },
] as const;
const initial = { category: "", theme: "", destination: "" };
const pageSize = 6;

export default function Shop() {
  const [filters, setFilters] = useState(initial);
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);
  const section = useRef<HTMLElement>(null);
  const active = fields.filter((f) => filters[f.key]);
  const ranges: readonly string[] | undefined =
    destinations[filters.destination as keyof typeof destinations];
  const results = products.filter(
    (p) =>
      (!filters.category || p.category === filters.category) &&
      (!filters.theme || p.themes.some((theme) => theme === filters.theme)) &&
      (!ranges || ranges.includes(p.shipping)),
  );

  function apply(next: typeof initial) {
    setFilters(next);
    setPage(0);
  }

  const count = Math.ceil(results.length / pageSize);
  const visible = results.slice(page * pageSize, (page + 1) * pageSize);

  function changePage(next: number) {
    setPage(next);
    section.current?.focus({ preventScroll: true });
    section.current?.scrollIntoView();
  }

  return (
    <section id="shop" ref={section} tabIndex={-1} aria-label="Browse the shop">
      <div className="wrap">
        <div className="tag">The gift shop</div>
        <div className="tools">
          <h2>Browse the shop</h2>
          <button
            className="filter-toggle"
            aria-expanded={expanded}
            aria-controls="shop-filters"
            onClick={() => setExpanded(!expanded)}
          >
            Filters{active.length > 0 && ` (${active.length})`}{" "}
            {expanded ? "−" : "+"}
          </button>
        </div>
        <div
          id="shop-filters"
          className={expanded ? "filters expanded" : "filters"}
        >
          {fields.map(({ key, label, all, options }) => (
            <FilterMenu
              key={key}
              label={label}
              all={all}
              options={options}
              withIcons={key === "theme"}
              value={filters[key]}
              onChange={(value) => apply({ ...filters, [key]: value })}
            />
          ))}
        </div>
        <div className="matches">
          <span role="status">
            {results.length} {results.length === 1 ? "product" : "products"}
          </span>
          {active.map(({ key, label }) => (
            <button
              key={key}
              aria-label={`Remove ${label}: ${filters[key]}`}
              onClick={() => apply({ ...filters, [key]: "" })}
            >
              {filters[key]} ×
            </button>
          ))}
          {active.length > 0 && (
            <button className="reset" onClick={() => apply(initial)}>
              Clear all
            </button>
          )}
        </div>
        {!results.length && (
          <div className="no-results">
            No products match these filters. Try removing a selection.
          </div>
        )}
        <div className="goods" aria-live="polite">
          {visible.map((p) => (
            <article key={p.name}>
              <ProductPhotos product={p} />
              <ListingLink url={p.url}>
                <h3>{p.name}</h3>
                <small>{p.description}</small>
                <span className="shipping">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5" />
                  </svg>
                  {shippingLabels[p.shipping]}
                </span>
                {p.url
                  ? "View on Etsy ↗"
                  : !p.otherListings?.length && (
                      <span className="coming-soon">
                        Coming soon to Etsy shop
                      </span>
                    )}
              </ListingLink>
              {p.printOptions || p.otherListings?.length ? (
                <div className="listing-links">
                  {p.printOptions && (
                    <a
                      href={p.printOptions}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      See print options (PDF) ↗
                    </a>
                  )}
                  {p.otherListings?.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
        {count > 1 && (
          <div className="pages" role="group" aria-label="Shop pages">
            <button disabled={page === 0} onClick={() => changePage(page - 1)}>
              ← Previous
            </button>
            <div className="page-numbers">
              {Array.from({ length: count }, (_, index) => (
                <button
                  key={index}
                  aria-label={`Page ${index + 1}`}
                  aria-current={index === page ? "page" : undefined}
                  onClick={() => changePage(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <button
              disabled={page === count - 1}
              onClick={() => changePage(page + 1)}
            >
              Next →
            </button>
          </div>
        )}
        <p>
          Looking for a particular design?{" "}
          <a href="#contact">Ask Madeleine →</a>
        </p>
        {/* <aside className="studio-invitation">
          <h3>Curious what I’m working on?</h3>
          <p>Follow me on Instagram for a peek into my sketchbook, new designs and occasional oddities from the natural world.</p>
          <InstagramLink />
        </aside> */}
      </div>
    </section>
  );
}
