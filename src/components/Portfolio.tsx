import LoadingImage from "./LoadingImage";
import { useRef } from "react";
import { ChevronIcon } from "./icons";
import { cara, etsy } from "../data/links";
const works = [
  ["crab-2.jpg", "Crab", "Coral and sage ink study"],
  ["spume.jpg", "Spume", "Teal and green watercolour"],
  ["crab.jpg", "Crab II", "Red and orange ink study"],
  ["heavens.jpg", "Heavens", "Brown and gold watercolour"],
  ["nautilus.png", "Nautilus", "Nautilus anatomy illustration"],
  ["Fish.png", "Fish", "Abstract fish study"],
  [
    "treasure-planet-1.png",
    "Treasure Planet",
    "Circular abstract study with gold highlights",
  ],
];

export default function Portfolio() {
  const track = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const row = track.current;
    if (!row) return;
    const step =
      row.children[1].getBoundingClientRect().left -
      row.children[0].getBoundingClientRect().left;
    const end = row.scrollWidth - row.clientWidth;
    const next = row.scrollLeft + direction * step;
    if (direction > 0 && row.scrollLeft >= end - 1) row.scrollLeft = 0;
    else if (direction < 0 && row.scrollLeft <= 1) row.scrollLeft = end;
    else row.scrollLeft = next;
  }
  return (
    <section id="portfolio" className="studio">
      <div className="wrap story">
        <div className="prints">
          <img
            draggable={false}
            src="/protected/portfolio/moths.png.webp"
            loading="lazy"
            alt="Three painted butterfly and moth studies"
          />
          <img
            src="/optimized/products/sticker-3.jpg.960.webp"
            loading="lazy"
            alt="The three studies as individual stickers"
          />
        </div>
        <div>
          <div className="tag">Behind the artwork</div>
          <h2>
            From sketchbook
            <br />
            to shop
          </h2>
          <p>
            Most of my designs start on paper, in watercolour, pen or pencil. I
            scan the originals, then play with the colours, crop a detail or
            mirror a shape to make a repeating pattern.
          </p>
          <p>
            At home I print on card stock, art paper, sticker sheets, and
            garment transfers. By hand, I cut out, trim, frame, apply to fabric,
            and add final touches to my designs.
          </p>
          <p>
            For a few pieces, I work with a print-on-demand partner who prints
            each order and ships it directly to you.
          </p>
          <a href={etsy} target="_blank" rel="noopener noreferrer">
            Browse the Etsy shop ↗
          </a>
        </div>
        <div className="gallery">
          <div
            className="studies"
            ref={track}
            role="region"
            aria-label="Selected artwork"
            tabIndex={0}
          >
            {works.map(([src, title, alt], index) => (
              <figure key={src}>
                <LoadingImage
                  loading="lazy"
                  draggable={false}
                  src={"/protected/portfolio/" + src + ".webp"}
                  alt={alt}
                />
                <figcaption>
                  Fig. {String(index + 2).padStart(2, "0")} &nbsp;—&nbsp;{" "}
                  <i>{title}</i>
                </figcaption>
              </figure>
            ))}
          </div>
          <button aria-label="Previous artwork" onClick={() => move(-1)}>
            <ChevronIcon className="size-5 rotate-180" />
          </button>
          <button aria-label="Next artwork" onClick={() => move(1)}>
            <ChevronIcon className="size-5" />
          </button>
        </div>
        <div className="art-rights">
          <a href={cara} target="_blank" rel="noopener noreferrer">
            More artwork on Cara ↗
          </a>
          <p>
            Artwork © Madeleine Barois.{" "}
            <a href="#contact">
              Ask about prints or permission to reproduce a piece.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
