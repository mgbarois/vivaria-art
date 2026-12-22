import Contact from "./Contact";
// import { instagram } from "../data/links";

export default function Blurb() {
  return (
    <section id="blurb">
      <div className="wrap artist-bio">
        <figure>
          <img
            src="/about/madeleine-barois-gregcliffordimagery.jpg"
            width={1000}
            height={1500}
            loading="lazy"
            alt="Madeleine Barois behind her Vivaria market stall with framed artwork and printed pouches"
          />
          <figcaption>
            Photo by{" "}
            <a
              href="https://www.instagram.com/gregcliffordimagery/"
              target="_blank"
              rel="noopener noreferrer"
            >
              @gregcliffordimagery
            </a>
          </figcaption>
        </figure>
        <div>
          <div className="tag">About the artist</div>
          <h2>Madeleine Barois</h2>
          <p>
            I’m a Canadian artist living in Berlin. Vivaria is where I bring
            together my illustrations, photographs and the things I make by
            hand.
          </p>
          <div className="artist-links">
            {/* <a href={instagram} target="_blank" rel="noopener noreferrer">Follow @vivaria.art on Instagram ↗</a> */}
            <a
              href="https://madeleinebarois.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Personal website ↗
            </a>
          </div>
          <Contact />
        </div>
      </div>
    </section>
  );
}
