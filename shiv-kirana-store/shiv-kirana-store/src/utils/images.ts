/**
 * Centralised Unsplash image bank.
 * All images are royalty-free (Unsplash License) and loaded via the
 * images.unsplash.com CDN with responsive query params — no local
 * assets needed, and no placeholders.
 *
 * If any individual photo ID ever gets removed from Unsplash, simply
 * swap the ID here — every component reads from this single file.
 */

const u = (id: string, w = 1200, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const IMAGES = {
  heroGrocery: u("photo-1542838132-92c53300491e", 1920),
  heroGroceryAlt: u("photo-1601599963565-b7f49deb6c3f", 1920),
  storeShelf1: u("photo-1516684732162-798a0062be99"),
  storeShelf2: u("photo-1524179091875-bf99a9a6af57"),
  basket: u("photo-1533900298318-6b8da08a523e"),
  rice: u("photo-1601000937241-6bb7d1e75824"),
  sugar: u("photo-1610725664285-7c57e6eeac3f"),
  oil: u("photo-1474979266404-7eaacbcd87c5"),
  atta: u("photo-1509440159596-0249088772ff", 1200),
  wheat: u("photo-1568347355280-d33fdf40e8b8"),
  pulses: u("photo-1610441485546-0a7f4b25f923"),
  spicesBowls: u("photo-1596040033229-a9821ebd058d"),
  spicesMarket: u("photo-1596803244618-8dd7bd35f81a"),
  chickenMasala: u("photo-1596797038530-2c107aa7e1fd", 1400),
  muttonMasala: u("photo-1608198093002-ad4e005484ec", 1400),
  tea: u("photo-1610348725531-843dff563e2c"),
  coffee: u("photo-1447933601403-0c6688de566e"),
  biscuits: u("photo-1587049352846-4a222e784d38"),
  snacks: u("photo-1621939514649-280e2ee25f60"),
  chocolates: u("photo-1549007994-cb92caebd54b"),
  dryFruits: u("photo-1508061253366-f7da158b6d46"),
  pickles: u("photo-1621274790572-7c32596bc67f"),
  soap: u("photo-1585232351009-aa87416fca90"),
  shampoo: u("photo-1556228720-195a672e8a03"),
  toothpaste: u("photo-1607613009820-a29f7bb81c04"),
  detergent: u("photo-1585421514738-01798e348b17"),
  cleaning: u("photo-1563453392212-326f5e854473"),
  incense: u("photo-1602523961358-f9f03dd557db"),
  household: u("photo-1583845112203-29329902332e"),
  aboutOwner: u("photo-1600880292203-757bb62b4baf"),
  storeInterior: u("photo-1578916171728-46686eac8d58", 1600),
} as const;

export type ImageKey = keyof typeof IMAGES;
