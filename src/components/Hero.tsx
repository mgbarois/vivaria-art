export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap intro">
        <div>
          <div className="tag">Art &amp; designs by Madeleine Barois</div>
          <h1>
            Curiosities from
            <br />
            <em>the natural world</em>
          </h1>
          <p>
            Illustrated goods inspired by the natural world, and all the weird
            and wonderful creatures that inhabit it.
          </p>
          <a className="action" href="#shop">
            Explore the shop <span>↓</span>
          </a>
        </div>
        <figure className="plate">
          {/* <svg viewBox="0 0 500 500" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="250" cy="250" r="209" opacity=".55"/>
        <circle cx="250" cy="250" r="222" strokeDasharray="1 6" />
        <path d="M250 6V494M10 250H490" strokeDasharray="3 6" opacity=".6"/>
        {[[250,35,13],[52,144,9],[453,342,12],[80,397,6],[438,85,5],[41,285,4]].map(([x,y,r])=>
          <path key={x} transform={`translate(${x} ${y}) scale(${r})`} fill="currentColor" stroke="none" d="M0 -1Q.08 -.08 .75 0Q.08 .08 0 1Q-.08 .08 -.75 0Q-.08 -.08 0 -1"/>)}
      </svg> */}
          <img
            draggable={false}
            src="/hero-moth.webp"
            alt="Madeleine’s green luna moth with overlapping translucent wings"
          />
          <figcaption>
            Fig. 01 &nbsp; — &nbsp; <i>Actias luna</i>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
