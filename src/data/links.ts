export const etsy = "https://www.etsy.com/de-en/shop/VivariaByMadeleine";
export const instagram = "https://www.instagram.com/vivaria.art";
export const cara = "https://cara.app/eelmaiden";

// Provisional ranges and themes. Confirm against each listing before launch.
export const shippingLabels = {
  germany: "Germany only",
  europe: "Ships across Europe",
  worldwide: "Ships worldwide",
  check: "Check delivery on Etsy",
};

export const themes = [
  "Abstract",
  "Aquatic",
  "Celestial",
  "Entomological",
  "Animal",
  "Fungal",
  "Botanical",
  "Bacterial",
  "Microbial",
  "Geological",
] as const;

export type Theme = (typeof themes)[number];

export const categories = [
  "Bags & Containers",
  "Clothing",
  "Prints & Paper goods",
  "Stickers & Magnets",
] as const;

type Photo = { src: string; alt: string; cutout?: boolean; sold?: boolean };

export interface Product {
  name: string;
  category: string;
  description: string;
  images: [Photo, ...Photo[]];
  url?: string;
  printOptions?: string;
  otherListings?: { label: string; url: string }[];
  themes: Theme[];
  shipping: keyof typeof shippingLabels;
}

export const products: Product[] = [
  {
    name: "All-purpose tins",
    category: "Bags & Containers",
    description:
      "Rectangular hinged steel tins for storing essentials or other small items",
    images: [
      { src: "/products/tins.jpg", alt: "All-purpose tins" },
      {
        src: "/products/tins-front.jpg",
        alt: "Tin front view",
      },
      {
        src: "/products/tins-side.jpg",
        alt: "Tin side",
      },
      {
        src: "/products/tins-inside.jpg",
        alt: "Tin inside view",
      },
      {
        src: "/products/tins-back.jpg",
        alt: "Tin back view",
      },
      {
        src: "/products/tin-1.jpg",
        alt: "Tin design",
      },
      {
        src: "/products/tin-2.jpg",
        alt: "Tin design",
      },
      {
        src: "/products/tin-3.jpg",
        alt: "Tin design",
      },
      {
        src: "/products/tin-4.jpg",
        alt: "Tin design",
      },
      {
        src: "/products/tin-5.jpg",
        alt: "Tin design",
      },
      {
        src: "/products/tin-6.jpg",
        alt: "Tin design",
      },
      {
        src: "/products/tin-7.jpg",
        alt: "Tin design",
      },
    ],
    themes: ["Abstract", "Microbial", "Geological"],
    shipping: "germany",
  },
  {
    name: "Round cosmetic tins",
    category: "Bags & Containers",
    description: "Small circular steel tins for cosmetic essentials",
    images: [
      { src: "/products/tins-round.jpg", alt: "Round cosmetic tins" },
      {
        src: "/products/tins-round-side.jpg",
        alt: "Side view of round cosmetic tins",
      },
      {
        src: "/products/tins-round-inside.jpg",
        alt: "Inside view of round cosmetic tins",
      },
      {
        src: "/products/tins-round-back.jpg",
        alt: "Back view of round cosmetic tins",
      },
      // TODO  - Picture with full tin
    ],
    themes: ["Abstract", "Microbial", "Geological"],
    shipping: "germany",
  },
  {
    name: "Travel kits",
    category: "Bags & Containers",
    description:
      "Set of compact travel essentials (pouch, all-purpose tin, and round cosmetic tin)",
    images: [
      { src: "/products/travel-kit-1.jpg", alt: "Travel kit" },
      {
        src: "/products/travel-kit-5.jpg",
        alt: "Travel kit",
      },
      {
        src: "/products/travel-kit-6.jpg",
        alt: "Travel kit",
      },
      {
        src: "/products/travel-kit-mixed.jpg",
        alt: "Travel kit",
      },
      {
        src: "/products/travel-kit-2.jpg",
        alt: "Travel kit",
      },
      {
        src: "/products/travel-kit-3.jpg",
        alt: "Travel kit",
      },
    ],
    themes: ["Abstract", "Microbial", "Geological"],
    shipping: "germany",
  },
  {
    name: "Canvas pouches",
    category: "Bags & Containers",
    description:
      "Canvas travel pouch / cosmetic bag / pencil case with zipper closure",
    images: [
      { src: "/products/pouch-spume.jpg", alt: "Pouch" },
      {
        src: "/products/pouch-spume-1.jpg",
        alt: "Pouch at scale",
        sold: true,
      },
      {
        src: "/products/pouch-spume-top.jpg",
        alt: "Pouch top view",
      },
      {
        src: "/products/pouch-spume-bottom.jpg",
        alt: "Pouch bottom view",
      },
      {
        src: "/products/pouch-1.jpg",
        alt: "Pouch design",
      },
      {
        src: "/products/pouches-1.jpg",
        alt: "Pouch design",
      },
      {
        src: "/products/pouches-3.jpg",
        alt: "Pouch design",
      },
      {
        src: "/products/pouches-4.jpg",
        alt: "Pouch design",
      },
      {
        src: "/products/pouches-5.jpg",
        alt: "Pouch design",
      },
      {
        src: "/products/pouches-6.jpg",
        alt: "Pouch design",
      },
      {
        src: "/products/pouches-7.jpg",
        alt: "Pouch design",
      },
      {
        src: "/products/pouches-8.jpg",
        alt: "Pouch design",
      },
    ],
    otherListings: [
      {
        label: "Green Ocean",
        url: "https://www.etsy.com/de-en/listing/4568379490/abstract-green-ocean-pattern-accessory",
      },
      {
        label: "Coral Sunset",
        url: "https://www.etsy.com/de-en/listing/4568372595/coral-sunset-accessory-pouch-orange",
      },
      {
        label: "Blue Geode",
        url: "https://www.etsy.com/de-en/listing/4568356628/abstract-geode-pattern-accessory",
      },
    ],
    themes: ["Abstract", "Microbial", "Geological"],
    shipping: "worldwide",
  },
  {
    name: "Matted prints",
    category: "Prints & Paper goods",
    description:
      "Square (15x15cm) and rectangular (15x20cm) prints with black matting",

    images: [
      {
        src: "/products/matted-prints-1.jpg",
        alt: "Front view of matted prints",
      },

      {
        src: "/products/matted-prints-2.jpg",
        alt: "Side view of matted prints",
      },
      {
        src: "/products/matted-prints-3.jpg",
        alt: "Closeup view of matted prints",
      },
      {
        src: "/products/matted-prints-back.jpeg",
        alt: "Back view of matted prints",
      },
      { src: "/products/matted-print-5.jpg", alt: "Matted print" },
      {
        src: "/products/matted-print-1.jpg",
        alt: "Back view of matted prints",
      },
      {
        src: "/products/matted-print-2.jpg",
        alt: "Back view of matted prints",
      },
      {
        src: "/products/matted-print-3.jpg",
        alt: "Back view of matted prints",
      },
      {
        src: "/products/matted-print-4.jpg",
        alt: "Back view of matted prints",
      },
      {
        src: "/products/matted-print-5.jpg",
        alt: "Back view of matted prints",
      },
      {
        src: "/products/matted-print-6.jpg",
        alt: "Back view of matted prints",
      },
      {
        src: "/products/matted-print-7.jpg",
        alt: "Back view of matted prints",
      },
      {
        src: "/products/matted-print-8.jpg",
        alt: "Back view of matted prints",
      },
    ],
    themes: ["Abstract", "Microbial", "Geological"],
    shipping: "germany",
  },
  {
    name: "Greeting cards - Abstract",
    category: "Prints & Paper goods",
    description: "Pack of illustrated greeting cards (6 or 12) with envelopes",
    images: [
      {
        src: "/products/cards-3.jpg",
        alt: "Greeting cards",
      },
      {
        src: "/products/cards-1.jpg",
        alt: "Greeting cards",
      },
      {
        src: "/products/card-1.jpg",
        alt: "Greeting card front",
      },
      {
        src: "/products/card-2.jpg",
        alt: "Greeting card back",
      },
      {
        src: "/products/card-3.jpg",
        alt: "Greeting card inside",
      },
    ],
    themes: ["Abstract", "Microbial", "Geological"],
    shipping: "germany",
  },
  {
    name: "Greeting cards - Flora & Fauna",
    category: "Prints & Paper goods",
    description: "Pack of illustrated greeting cards (6 or 12) with envelopes",
    images: [
      {
        src: "/products/creature-card.jpg",
        alt: "Creature cards",
      },
      {
        src: "/products/creature-cards.jpg",
        alt: "Creature cards",
      },

      {
        src: "/products/creature-card-1.jpg",
        alt: "Creature card closeup",
      },

      {
        src: "/products/creature-card-2.jpg",
        alt: "Creature card  front",
      },
      {
        src: "/products/creature-card-3.jpg",
        alt: "Creature card back",
      },
      {
        src: "/products/creature-card-4.jpg",
        alt: "Creature card inside",
      },
    ],
    themes: ["Animal", "Botanical", "Entomological", "Aquatic", "Fungal"],
    shipping: "germany",
  },
  {
    name: "Tote bags",
    category: "Bags & Containers",
    description: "Hand-printed (Direct-To-Film) cotton tote bags",
    images: [
      {
        src: "/products/tote-1.jpg",
        alt: "Tote bags",
      },

      {
        src: "/products/tote-3.jpg",
        alt: "Tote bag",
      },
      {
        src: "/products/tote-4.jpg",
        alt: "Tote bag",
      },
      {
        src: "/products/tote-5.jpg",
        alt: "Tote bag",
      },
      {
        src: "/products/tote-6.jpg",
        alt: "Tote bag",
      },
      {
        src: "/products/tote-7.jpg",
        alt: "Tote bag",
      },
    ],
    themes: ["Aquatic"],
    shipping: "germany",
  },
  {
    name: "Bookmarks",
    category: "Prints & Paper goods",
    description: "Bookmarks with abstract illustrations",
    images: [
      {
        src: "/products/bookmarks.jpg",
        alt: "Bookmarks",
      },
      {
        src: "/products/bookmark.jpg",
        alt: "Bookmark",
      },
    ],
    themes: ["Abstract", "Microbial", "Geological"],
    shipping: "germany",
  },
  {
    name: "Aquatic life stickers",
    category: "Stickers & Magnets",
    description: "Pack of 6 aquatic life stickers",
    images: [
      {
        src: "/products/stickers-aquatic-life.jpg",
        alt: "Aquatic life stickers",
      },
      {
        src: "/products/stickers-fish.jpg",
        alt: "Aquatic life stickers",
      },
      {
        src: "/products/stickers-jelly.jpg",
        alt: "Aquatic life stickers",
      },
      {
        src: "/products/stickers-algae-1.jpg",
        alt: "Aquatic life stickers",
      },
      {
        src: "/products/stickers-algae-2.jpg",
        alt: "Aquatic life stickers",
      },
      {
        src: "/products/stickers-bull-kelp-2.jpg",
        alt: "Aquatic life stickers",
      },
      {
        src: "/products/stickers-bull-kelp-1.jpg",
        alt: "Aquatic life stickers",
      },
    ],
    themes: ["Animal", "Aquatic"],
    shipping: "germany",
  },
  {
    name: "Framed prints (10x15)",
    category: "Prints & Paper goods",
    description: "Art print with black wood frame and plexiglass (10x15cm)",
    images: [
      {
        src: "/products/framed-print-black-10x15.jpeg",
        alt: "Framed prints (black 10x15cm)",
      },
      {
        src: "/products/framed-print-black-10x15-front.jpg",
        alt: "Framed prints (black 10x15cm)",
      },
      {
        src: "/products/framed-print-black-10x15-side.jpg",
        alt: "Framed prints (black 10x15cm)",
      },
      {
        src: "/products/framed-print-black-10x15-back.jpg",
        alt: "Framed prints (black 10x15cm)",
      },
    ],

    themes: ["Aquatic"],
    shipping: "germany",
  },
  {
    name: "Square framed prints (10x10)",
    printOptions: "/vivaria-square-prints.pdf",
    category: "Prints & Paper goods",
    description: "Art print with dark wood frame and glass (10x10cm)",
    images: [
      {
        src: "/products/dark-wood-frame-frog-perspective.jpg",
        alt: "Framed print perspective view",
      },
      {
        src: "/products/dark-wood-frame-side.jpg",
        alt: "Framed print side view",
      },
      {
        src: "/products/dark-wood-frame-back.jpg",
        alt: "Framed print back view",
      },
      {
        src: "/products/dark-wood-frame-chantrelle.jpg",
        alt: "Framed print with chantrelle mushroom",
      },
      {
        src: "/products/dark-wood-frame-fish.jpg",
        alt: "Framed print with chantrelle mushroom",
      },
      {
        src: "/products/dark-wood-frame-treasure-planet-1.jpg",
        alt: "Framed print with treasure planet",
      },
      {
        src: "/products/dark-wood-frame-treasure-planet-2.jpg",
        alt: "Framed print with treasure planet",
      },
    ],

    themes: ["Aquatic"],
    shipping: "germany",
  },
  {
    name: "Square inset frame prints (12x12)",
    printOptions: "/vivaria-square-prints.pdf",
    category: "Prints & Paper goods",
    description:
      "Art print with stained pinewood inset frame and no glass (12x12cm)",
    images: [
      {
        src: "/products/frame-pine.jpeg",
        alt: "Framed print front view",
      },
      {
        src: "/products/frame-pine-side.jpg",
        alt: "Framed print side view",
      },
      {
        src: "/products/frame-pine-back.jpg",
        alt: "Framed print back view",
      },
    ],

    themes: ["Aquatic"],
    shipping: "germany",
  },
  {
    name: "Wooden magnets",
    category: "Stickers & Magnets",
    description: "Set 6 small round wooden fridge magnets",
    images: [
      {
        src: "/products/magnets-wood.jpg",
        alt: "Wood magnets",
      },
      {
        src: "/products/magnet-wood-1.jpg",
        alt: "Wood magnets",
      },
      {
        src: "/products/magnets-wood-side.jpg",
        alt: "Wood magnets",
      },
      {
        src: "/products/magnets-wood-back.jpg",
        alt: "Wood magnets",
      },
    ],

    themes: ["Aquatic"],
    shipping: "germany",
  },
  {
    name: "Plastic magnets",
    category: "Stickers & Magnets",
    description: "Small round black plastic fridge magnets",
    images: [
      {
        src: "/products/magnets-plastic-1.jpg",
        alt: "Plastic magnets",
      },
      {
        src: "/products/magnets-plastic-2.jpg",
        alt: "Plastic magnets",
      },
      {
        src: "/products/magnets-plastic-3.jpg",
        alt: "Plastic magnets",
      },
    ],
    // TODO Get group photo of plastic magnets
    themes: ["Aquatic"],
    shipping: "germany",
  },
  {
    name: "Kiss-cut magnets",
    category: "Stickers & Magnets",
    description: "Fine kiss-cut magnetic vinyl fridge decor",
    images: [
      {
        src: "/products/magnets-kisscut.jpg",
        alt: "Kiss-cut magnets",
      },
      {
        src: "/products/magnets-kisscut-front.jpg",
        alt: "Kiss-cut magnets",
      },
      {
        src: "/products/magnets-kisscut-back.jpg",
        alt: "Kiss-cut magnets",
      },
    ],
    themes: ["Aquatic", "Entomological", "Botanical", "Animal"],
    shipping: "germany",
  },
  {
    name: "Round stickers",
    category: "Stickers & Magnets",
    description: "Set of 9 round vinyl stickers",
    images: [
      {
        src: "/products/stickers-celestial.jpg",
        alt: "Round stickers",
      },

      {
        src: "/products/stickers-celestial-front.jpg",
        alt: "Round stickers",
      },
      {
        src: "/products/stickers-celestial-back.jpg",
        alt: "Round stickers",
      },
    ],

    themes: ["Celestial", "Microbial", "Abstract"],
    shipping: "germany",
  },
  {
    name: "Fantasy stickers",
    category: "Stickers & Magnets",
    description: "Set of 4 sturdy fantastical vinyl stickers",
    images: [
      {
        src: "/products/stickers-creature.jpg",
        alt: "Fantasy stickers",
      },

      {
        src: "/products/stickers-creature-fish.jpg",
        alt: "Fantasy stickers",
      },
      {
        src: "/products/stickers-creature-fungus.jpg",
        alt: "Fantasy stickers",
      },
      {
        src: "/products/stickers-creature-dragon.jpg",
        alt: "Fantasy stickers",
      },
      {
        src: "/products/stickers-creature-chantrelle.jpg",
        alt: "Fantasy stickers",
      },
    ],

    themes: ["Fungal", "Abstract", "Animal", "Aquatic"],
    shipping: "germany",
  },
  {
    name: "Upcycled sweaters",
    category: "Clothing",
    description: "Second-hand sweaters enhanced with creature designs",
    images: [
      {
        src: "/products/sweaters.jpg",
        alt: "Upcycled sweaters",
      },
      {
        src: "/products/sweater-fish-black-hoodie-m.jpg",
        alt: "Upcycled sweaters",
      },
      {
        src: "/products/sweater-fish-black-hoodie-m-closeup.jpg",
        alt: "Upcycled sweaters",
      },

      {
        src: "/products/sweater-butterflies-gray-m.jpg",
        alt: "Upcycled sweaters",
        sold: true,
      },
      {
        src: "/products/sweater-butterflies-gray-m-closeup.jpg",
        alt: "Upcycled sweaters",
        sold: true,
      },
      {
        src: "/products/sweater-fish-gray-m.jpg",
        alt: "Upcycled sweaters",
        sold: true,
      },
      {
        src: "/products/sweater-fish-gray-m-closeup.jpg",
        alt: "Upcycled sweaters",
        sold: true,
      },
      {
        src: "/products/sweater-frog-black-m.jpg",
        alt: "Upcycled sweaters",
      },

      {
        src: "/products/sweater-frog-black-m-closeup.jpg",
        alt: "Upcycled sweaters",
      },
      {
        src: "/products/sweater-frog-gray-m.jpg",
        alt: "Upcycled sweaters",
        sold: true,
      },

      {
        src: "/products/sweater-frog-gray-m-closeup.jpg",
        alt: "Upcycled sweaters",
        sold: true,
      },
      {
        src: "/products/sweater-jelly-green-m.jpg",
        alt: "Upcycled sweaters",
      },
      {
        src: "/products/sweater-jelly-green-m-closeup.jpg",
        alt: "Upcycled sweaters",
      },

      {
        src: "/products/sweater-monarch-green-l.jpg",
        alt: "Upcycled sweaters",
      },
      {
        src: "/products/sweater-monarch-navy-s.jpg",
        alt: "Upcycled sweaters",
      },
      {
        src: "/products/sweater-monarch-navy-s-closeup.jpg",
        alt: "Upcycled sweaters",
      },
      {
        src: "/products/sweater-moth-brown-hoodie-m.jpg",
        alt: "Upcycled sweaters",
        sold: true,
      },
      {
        src: "/products/sweater-moth-brown-hoodie-m-closeup.jpg",
        alt: "Upcycled sweaters",
        sold: true,
      },
      {
        src: "/products/sweater-salamander-green-l.jpg",
        alt: "Upcycled sweaters",
      },

      {
        src: "/products/sweater-salamander-green-l-closeup.jpg",
        alt: "Upcycled sweaters",
      },
    ],
    themes: ["Aquatic"],
    shipping: "germany",
  },
  {
    name: "Planetary tote",
    category: "Bags & Containers",
    description: "Navy tote with three planets",
    images: [{ src: "/products/product-3.jpg", cutout: true, alt: "Planetary tote" }],
    url: "https://www.etsy.com/de-en/listing/4568358216/abstract-watercolor-planet-triptych-tote",
    themes: ["Celestial", "Abstract", "Microbial", "Geological"],
    shipping: "worldwide",
  },
  {
    name: "Miniature landscapes",
    category: "Prints & Paper goods",
    description: "Set of 5 illustrated cards",
    images: [
      { src: "/products/sticker-1.jpg", cutout: true, alt: "Miniature landscapes" },
    ],
    url: "https://www.etsy.com/de-en/listing/4568385239/abstract-watercolor-natural-topography",
    themes: ["Abstract", "Microbial", "Geological", "Aquatic"],
    shipping: "worldwide",
  },

  {
    name: "Luna moth T-shirt",
    category: "Clothing",
    description: "Black tee with a luna moth print",
    images: [
      { src: "/products/product-1.jpg", cutout: true, alt: "Luna moth T-shirt" },
      {
        src: "/protected/luna.webp",
        cutout: true,
        alt: "Detail of the green luna moth artwork",
      },
    ],
    url: "https://www.etsy.com/de-en/listing/4577215781/luna-moth-heavyweight-unisex-crewneck-t",
    themes: ["Entomological"],
    shipping: "worldwide",
  },
  {
    name: "Ocean Topography backpack",
    category: "Bags & Containers",
    description: "Green and blue contours with a front zip pocket",
    images: [
      {
        src: "/products/etsy/4577475666.jpg",
        alt: "Ocean Topography backpack",
        cutout: true,
      },
    ],
    url: "https://www.etsy.com/de-en/listing/4577475666/ocean-topography-backpack",
    themes: ["Abstract", "Geological", "Microbial", "Aquatic"],
    shipping: "worldwide",
  },
  {
    name: "Map print backpack",
    category: "Bags & Containers",
    description:
      "Water-resistant polyester with a laptop compartment and ergonomic straps",
    images: [
      { src: "/products/etsy/4576751409.jpg", alt: "Map print backpack", cutout: true },
    ],
    url: "https://www.etsy.com/de-en/listing/4576751409/backpack",
    themes: ["Abstract", "Geological", "Microbial"],
    shipping: "worldwide",
  },
  {
    name: "Goldrush",
    category: "Prints & Paper goods",
    description: "Canvas print in deep blue, teal and gold",
    images: [{ src: "/products/etsy/4577436083.jpg", alt: "Goldrush", cutout: true }],
    url: "https://www.etsy.com/de-en/listing/4577436083/goldrush-canvas-art-print",
    themes: ["Abstract", "Geological", "Microbial"],
    shipping: "worldwide",
  },
  {
    name: "Autumn Leaves",
    category: "Prints & Paper goods",
    description: "Canvas print with mirrored patterns in rust and ochre",
    images: [
      { src: "/products/etsy/4577459268.jpg", alt: "Autumn Leaves", cutout: true },
    ],
    url: "https://www.etsy.com/de-en/listing/4577459268/autumn-leaves-canvas-art-print",
    themes: ["Abstract", "Geological", "Microbial", "Botanical"],
    shipping: "worldwide",
  },
  {
    name: "Hawk moth & butterflies T-shirt",
    category: "Clothing",
    description: "Heavyweight unisex crewneck with three wing studies",
    images: [
      {
        src: "/products/etsy/4577700119.jpg",
        alt: "Hawk moth & butterflies T-shirt",
        cutout: true,
      },
    ],
    url: "https://www.etsy.com/de-en/listing/4577700119/hawk-moth-butterflies-heavyweight-unisex",
    themes: ["Entomological", "Animal"],
    shipping: "worldwide",
  },
  {
    name: "Blue jellyfish T-shirt",
    category: "Clothing",
    description: "Heavyweight unisex crewneck with a trailing jellyfish",
    images: [
      {
        src: "/products/etsy/4576372318.jpg",
        alt: "Blue jellyfish T-shirt",
        cutout: true,
      },
    ],
    url: "https://www.etsy.com/de-en/listing/4576372318/blue-jellyfish-heavyweight-unisex",
    themes: ["Aquatic", "Animal"],
    shipping: "worldwide",
  },
  {
    name: "Ocean Planet tote",
    category: "Bags & Containers",
    description: "Dark organic cotton tote with a single ocean planet",
    images: [
      { src: "/products/etsy/4568374653.jpg", alt: "Ocean Planet tote", cutout: true },
    ],
    url: "https://www.etsy.com/de-en/listing/4568374653/ocean-planet-circle-dark-organic-cotton",
    themes: ["Aquatic", "Celestial", "Abstract", "Geological", "Microbial"],
    shipping: "worldwide",
  },
  {
    name: "Colourful planets sticker sheet",
    category: "Stickers & Magnets",
    description: "Six round watercolour planets on one sheet",
    images: [
      {
        src: "/products/etsy/4568346542.jpg",
        alt: "Colourful planets sticker sheet",
        cutout: false,
      },
    ],
    url: "https://www.etsy.com/de-en/listing/4568346542/sticker-sheet-colourful-planets",
    themes: ["Celestial", "Abstract", "Geological", "Microbial"],
    shipping: "worldwide",
  },
  {
    name: "Pond dwellers sticker sheet",
    category: "Stickers & Magnets",
    description: "Six illustrations including a frog, beetle and butterfly",
    images: [
      {
        src: "/products/etsy/4566879291.jpg",
        alt: "Pond dwellers sticker sheet",
        cutout: false,
      },
    ],
    url: "https://www.etsy.com/de-en/listing/4566879291/sticker-sheet-pond-dwellers",
    themes: ["Animal", "Entomological", "Aquatic"],
    shipping: "worldwide",
  },
];
