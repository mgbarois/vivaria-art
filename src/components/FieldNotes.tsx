import LoadingImage from "./LoadingImage";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import { observations, type Observation } from "../data/fieldNotes";
import { themes } from "../data/links";
import FilterMenu from "./FilterMenu";
import { ChevronIcon, CloseIcon } from "./icons";
import "./fieldNotes.css";

const available = themes.filter(
  (theme) =>
    theme !== "Microbial" &&
    theme !== "Abstract" &&
    observations.some((o) => o.themes.includes(theme)),
);
const locations = [
  ...new Set(
    observations.flatMap(({ location }) =>
      location?.trim() ? [location.trim()] : [],
    ),
  ),
].sort((a, b) => a.localeCompare(b));

const preview = [
  ...observations.filter((o) => o.featured),
  ...observations.filter((o) => !o.featured),
].slice(0, 3);

function SpeciesTitle({ entry }: { entry: Observation }) {
  const id = useId();
  const title = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    function dismiss(event: PointerEvent) {
      if (!title.current?.contains(event.target as Node)) setActive(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [active]);

  return (
    <i ref={title}>
      {entry.matches.map(({ start, end, scientificName }, index) => (
        <Fragment key={start}>
          {entry.title.slice(entry.matches[index - 1]?.end ?? 0, start)}
          <button
            type="button"
            className="species-name"
            aria-describedby={`${id}-${start}`}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setActive(start);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setActive(null);
            }}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) setActive(start);
            }}
            onBlur={() => setActive(null)}
            onClick={() => setActive(start)}
          >
            {entry.title.slice(start, end)}
          </button>
          <span
            role="tooltip"
            id={`${id}-${start}`}
            className="species-tip"
            data-open={active === start}
          >
            {scientificName}
          </span>
        </Fragment>
      ))}
      {entry.title.slice(entry.matches[entry.matches.length - 1].end)}
    </i>
  );
}

function Caption({
  entry,
  enlarged = false,
}: {
  entry: Observation;
  enlarged?: boolean;
}) {
  const location = entry.location?.trim();
  return (
    <span className="observation">
      <span>Obs. {String(entry.number).padStart(2, "0")}</span>
      {!enlarged && entry.matches.length > 0 ? (
        <SpeciesTitle entry={entry} />
      ) : (
        <i>{entry.title}</i>
      )}
      {enlarged && entry.matches.length > 0 && (
        <small className="scientific-name">
          {entry.scientificNames.join(" · ")}
        </small>
      )}
      {(location || entry.year != null) && (
        <small>
          {location && (
            <span className="observation-place">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.7" />
              </svg>
              {location}
            </span>
          )}
          {entry.year != null && (
            <time dateTime={String(entry.year)}>{entry.year}</time>
          )}
        </small>
      )}
    </span>
  );
}

export default function FieldNotes({ full = false }: { full?: boolean }) {
  const [theme, setTheme] = useState("");
  const [place, setPlace] = useState("");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const entries = full
    ? observations.filter(
        (o) =>
          (!theme || o.themes.some((t) => t === theme)) &&
          (!place || o.location?.trim() === place),
      )
    : preview;
  const current = entries[index];
  function step(direction: number) {
    setIndex((i) => (i + direction + entries.length) % entries.length);
  }

  return (
    <section
      className={full ? "journal archive" : "journal inspiration"}
      id="field-notes"
    >
      <div className="wrap">
        {full && (
          <a className="journal-back" href="/#field-notes">
            ← Back to Vivaria
          </a>
        )}
        {full ? (
          <div className="journal-intro">
            <div>
              <div className="tag">Patterns in the wild</div>
              <h1>Field Notes</h1>
              <p>
                From the veins of a wing to the spiral of a shell, these are the
                colours, textures and patterns that find their way into my
                sketchbook.
              </p>
            </div>
            <div className="journal-filter">
              {available.length > 0 && (
                <FilterMenu
                  label="Theme"
                  all="All themes"
                  withIcons
                  options={available}
                  value={theme}
                  onChange={(value) => {
                    setTheme(value);
                    setIndex(0);
                  }}
                />
              )}
              <FilterMenu
                label="Location"
                all="All locations"
                withIcons={false}
                options={locations}
                value={place}
                onChange={(value) => {
                  setPlace(value);
                  setIndex(0);
                }}
              />
              <div className="journal-results">
                <small role="status">
                  {entries.length}{" "}
                  {entries.length === 1 ? "observation" : "observations"}
                </small>
                {(theme || place) && (
                  <button
                    onClick={() => {
                      setTheme("");
                      setPlace("");
                      setIndex(0);
                    }}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="inspiration-intro">
            <div>
              <div className="tag">The world of Vivaria</div>
              <h2>A place of life</h2>
              <dl className="vivaria-definition">
                <dt>
                  <dfn>Vivaria</dfn> <span>noun, plural</span>
                </dt>
                <dd>
                  Plural of <strong>vivarium</strong> ( Latin for “place of
                  life”).
                </dd>
                <dd>
                  Areas for keeping and raising animals or plants for
                  observation or research.
                </dd>
              </dl>
            </div>
            <div className="inspiration-copy">
              <p>
                I grew up on Canada’s Northwest coast in a family with a love of
                natural history. My mother is a biologist, and I learned early
                to look closely at the small things around me.
              </p>
              <p>
                My eye is always pulled to the perfect curl of a fern, the neat
                overlap of crowded mushroom caps, or the trippy repeating
                hollows in eroding sandstone. Later, when I’m drawing, I often
                find those same patterns coming out of my pen.
              </p>
            </div>
          </div>
        )}
        {full && !entries.length && (
          <p className="no-results">
            No observations match this theme and location. Try another
            combination.
          </p>
        )}
        <div className={full ? "journal-masonry" : "journal-preview"}>
          {entries.map((entry, i) => (
            <div key={entry.number} className="journal-entry">
              <button
                className="journal-photo"
                aria-haspopup="dialog"
                onClick={() => {
                  setIndex(i);
                  dialog.current?.showModal();
                }}
              >
                <LoadingImage
                  draggable={false}
                  src={entry.src}
                  srcSet={
                    entry.width > 420
                      ? `/optimized${entry.src}.420.webp 420w, ${entry.src} ${entry.width}w`
                      : undefined
                  }
                  sizes={
                    !full && i === 0
                      ? "(max-width: 600px) 88vw, 30vw"
                      : "(max-width: 850px) 44vw, (max-width: 1320px) 29vw, 372px"
                  }
                  width={entry.width}
                  height={entry.height}
                  alt={entry.alt}
                  loading="lazy"
                />
              </button>
              <Caption entry={entry} />
            </div>
          ))}
        </div>
        {full && (
          <p className="photo-rights">
            All photographs © Madeleine Barois. Please ask before printing,
            reproducing or sharing them.{" "}
            <a href="../#contact">Inquire about a print →</a>
          </p>
        )}
        <a className="journal-link" href={full ? "/#shop" : "/field-notes/"}>
          {full ? "Explore the shop" : "Explore all field notes"} →
        </a>
      </div>
      <dialog
        ref={dialog}
        aria-label="Field Notes viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        {current && (
          <div className="journal-view">
            <button
              className="journal-close"
              aria-label="Close viewer"
              onClick={() => dialog.current?.close()}
            >
              <CloseIcon className="size-5" />
            </button>
            <LoadingImage
              draggable={false}
              src={current.src.replace(".webp", "-large.webp")}
              loading="lazy"
              alt={current.alt}
            />
            <div className="journal-controls">
              {entries.length > 1 && (
                <button
                  aria-label="Previous observation"
                  onClick={() => step(-1)}
                >
                  <ChevronIcon className="size-5 rotate-180" />
                </button>
              )}
              <div aria-live="polite">
                <Caption entry={current} enlarged />
                {current.note && <p>{current.note}</p>}
              </div>
              {entries.length > 1 && (
                <button aria-label="Next observation" onClick={() => step(1)}>
                  <ChevronIcon className="size-5" />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
