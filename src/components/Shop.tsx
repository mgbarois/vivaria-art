import { shopEntries } from "../data/links.ts";
import { ExternalLinkIcon } from "./icons.tsx";

function Shop() {
  return (
    <section id="shop" className="section">
      <h2>Shop</h2>

      <p className="mx-auto mb-8 max-w-[50ch] text-center">
        {/* <h4>Online shops</h4> */}
        Many of my pieces are available as print-on-demand products in my online
        shops:
      </p>
      {/* <iframe
        src="https://widgets.sociablekit.com/etsy-shop/iframe/25715817"
        frameborder="0"
        width="100%"
        height="1000px"
      ></iframe> */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {shopEntries.map((entry) =>
          entry.ready ? (
            <a
              key={entry.label}
              href={entry.url}
              target="_blank"
              rel="noreferrer"
              className="card card-link"
            >
              {entry.images && (
                <div className="mb-4 flex gap-2">
                  {entry.images.map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className="aspect-square w-0 flex-1 rounded-lg object-cover"
                    />
                  ))}
                </div>
              )}
              <h3 className="flex items-center gap-1.5 text-paper">
                {entry.label}
                <ExternalLinkIcon className="h-4 w-4 text-ink-soft" />
              </h3>
              <p className="text-[0.95rem]">{entry.description}</p>
            </a>
          ) : (
            <div key={entry.label} className="card opacity-60">
              <h3 className="text-paper">{entry.label}</h3>
              <p className="text-[0.95rem]">{entry.description}</p>
              <span className="mt-3 inline-block rounded-full border border-border px-3 py-1 text-[0.75rem] uppercase tracking-[0.06em] text-ink-soft">
                Coming soon
              </span>
            </div>
          ),
        )}
      </div>
      {/* <div className="flex gap-8 items-center justify-around text-pretty"> */}
      <p className="mx-auto mb-8 max-w-[70ch] text-center mt-10">
        <h4>Market stands</h4>
        I've started selling home-printed pieces and products at local markets
        in Berlin. Follow me on{" "}
        <a
          href="https://www.instagram.com/vivaria.art/"
          target="_blank"
          rel="noreferrer"
          className="text-accent hover:underline"
        >
          Instagram
        </a>{" "}
        to find out when and where I might be next.
      </p>
      <p className="mx-auto max-w-[70ch] text-center">
        <h4>Custom orders</h4>If any specific pieces catch your eye, feel free
        to reach out to me on{" "}
        <a
          href="https://www.instagram.com/vivaria.art/"
          target="_blank"
          rel="noreferrer"
          className="text-accent hover:underline"
        >
          Instagram
        </a>{" "}
        or via the{" "}
        <a href="#contact" className="text-accent hover:underline">
          {" "}
          contact form
        </a>{" "}
        below for any custom artwork requests.
      </p>
      {/* </div> */}
    </section>
  );
}

export default Shop;
