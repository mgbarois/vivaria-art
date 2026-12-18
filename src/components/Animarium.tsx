export default function Animarium() {
  return (
    <section className="animarium" aria-labelledby="animarium-title">
      <div className="wrap">
        <img
          className="deck"
          src="/animarium/animarium-cards.png"
          alt="A fan of Animarium reflection cards with illustrated animals and green botanical backs"
        />
        <div>
          <div className="deck-brand">
            <img
              src="/animarium/animarium-logo.svg"
              alt=""
              width="50"
              height="50"
            />
            Animarium
            <span>Coming soon</span>
          </div>
          <h2 id="animarium-title">Explore the wilderness within</h2>
          <p>
            Meet Animarium, an illustrated card deck for self-reflection,
            inspired by the animal kingdom and the curious creatures that live
            inside us.
          </p>
          <a
            href="https://www.my-animarium.com/en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Discover Animarium ↗
          </a>
        </div>
      </div>
    </section>
  );
}
