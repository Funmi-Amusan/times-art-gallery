/** @typedef {{ label: string; value: string; position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }} ReportDataBlock */

/**
 * @typedef {{
 *   slug: string;
 *   hero: { image: string; imageAlt: string; subheader: string; title: string; metaLeft: [string, string]; metaRight: [string, string] };
 *   discovery: { title: string; paragraphs: [string, string] };
 *   current: { title: string; paragraphs: [string, string]; ctaHref: string; ctaLabel: string };
 *   layers: { src: string; compassRotation: number }[];
 *   dataBlocks: ReportDataBlock[][];
 * }} ReportVariant
 */

/** @type {Record<string, ReportVariant>} */
const REPORT_VARIANTS = {
  abstract: {
    slug: "abstract",
    hero: {
      image: "/images/abstract/img1.png",
      imageAlt: "Abstract study — Oríkì",
      subheader: "Collection",
      title: "Abstract",
      metaLeft: ["Lagos,", "Studio wing"],
      metaRight: ["2024", "Curated series"],
    },
    discovery: {
      title: "Gesture & ground",
      paragraphs: [
        "These works refuse literal description. They ask the eye to travel across rhythm, weight, and silence—the same way memory refuses a single caption. Color fields and marks accumulate like layers of conversation: what was said, what was held back, what returns in dreams.",
        "At Oríkì we present abstraction not as escape from story, but as another dialect of it. Each piece carries the heat of decision: when to stop, when to scar the surface, when to let the underpainting speak. The collection invites slow looking, the way one listens to an elder who measures each word.",
      ],
    },
    current: {
      title: "What remains visible",
      paragraphs: [
        "The studio process here is visible in ridges, scrapes, and translucent veils—evidence that the hand moved with conviction. There is courage in leaving a passage unfinished, or in placing a sharp chord of pigment beside a whisper of grey.",
        "Visitors often describe these canvases as sound made still: a hum you feel in the chest before language arrives. We keep them in this report so you can approach them twice—once with appetite, once with reverence.",
      ],
      ctaHref: "/chronicles",
      ctaLabel: "Walk the collection",
    },
    layers: [
      { src: "/images/abstract/img1.png", compassRotation: 0 },
      { src: "/images/abstract/img2.png", compassRotation: 72 },
      { src: "/images/abstract/img1.png", compassRotation: -24 },
      { src: "/images/nature/img1.jpg", compassRotation: 96 },
      { src: "/images/nature/img2.jpg", compassRotation: 118 },
    ],
    dataBlocks: [
      [
        { label: "Medium", value: "Acrylic & mixed media", position: "top-left" },
        { label: "Dimensions", value: "120cm × 95cm", position: "bottom-right" },
      ],
      [
        { label: "Series", value: "Ground / Sky / Breath", position: "top-right" },
      ],
      [
        { label: "Year", value: "2023–2024", position: "bottom-left" },
      ],
      [
        { label: "Condition", value: "Excellent", position: "top-left" },
        { label: "Framing", value: "Oak floater frame", position: "bottom-right" },
      ],
      [
        { label: "Curator", value: "Oríkì acquisitions", position: "top-right" },
      ],
    ],
  },

  acrylic: {
    slug: "acrylic",
    hero: {
      image: "/images/acrylic/img1.png",
      imageAlt: "Acrylic painting — Oríkì",
      subheader: "Collection",
      title: "Acrylic",
      metaLeft: ["Victoria Island,", "Gallery II"],
      metaRight: ["Contemporary", "Acquired 2022"],
    },
    discovery: {
      title: "Color with appetite",
      paragraphs: [
        "Acrylic rewards speed and revision: a surface can be opened, veiled, and opened again in a single afternoon. The works in this room carry that elasticity—thin glazes beside opaque passages, edges that were taped, torn, and rebuilt until the composition found its temper.",
        "We chose pieces where pigment behaves like light stored in matter. They speak to Lagos evenings when the air holds heat and the city hums—bright, insistent, and still capable of tenderness.",
      ],
    },
    current: {
      title: "What the surface admits",
      paragraphs: [
        "Look for the underdrawing ghosting through—a map the artist refused to erase—and for brush hairs caught in varnish, proof of proximity. These are not prints; they are decisions frozen at the last responsible moment.",
        "The report sequence below moves you through five focal works. Let each layer replace the last the way one song hands off to another on a long drive: same road, new weather.",
      ],
      ctaHref: "/chronicles",
      ctaLabel: "Walk the collection",
    },
    layers: [
      { src: "/images/acrylic/img1.png", compassRotation: 0 },
      { src: "/images/acrylic/img2.png", compassRotation: 84 },
      { src: "/images/acrylic/img3.png", compassRotation: -30 },
      { src: "/images/acrylic/img4.png", compassRotation: 105 },
      { src: "/images/acrylic/img1.png", compassRotation: 130 },
    ],
    dataBlocks: [
      [
        { label: "Medium", value: "Acrylic on canvas", position: "top-left" },
        { label: "Dimensions", value: "110cm × 90cm", position: "bottom-right" },
      ],
      [{ label: "Origin", value: "Lagos studio", position: "top-right" }],
      [{ label: "Period", value: "2021–2023", position: "bottom-left" }],
      [
        { label: "Condition", value: "Excellent", position: "top-left" },
        { label: "Provenance", value: "Artist estate", position: "bottom-right" },
      ],
      [{ label: "Style", value: "Contemporary figurative", position: "top-right" }],
    ],
  },

  fabric: {
    slug: "fabric",
    hero: {
      image: "/images/fabrics/img1.png",
      imageAlt: "Textile work — Oríkì",
      subheader: "Collection",
      title: "Fabric",
      metaLeft: ["Osogbo,", "Textile archive"],
      metaRight: ["Hand-dyed", "Community studio"],
    },
    discovery: {
      title: "Thread as witness",
      paragraphs: [
        "Cloth holds time differently from stone or pigment: it folds, frays, and carries the chemistry of indigo, camwood, and ash like a diary written in smell and touch. The pieces gathered here honor the long Yoruba conversation between pattern, proverbs, and the body that wears the work.",
        "We document them with the same care given to sculpture—measuring tension in weave, noting where repair becomes ornament, where the repeat breaks deliberately to mark a human decision.",
      ],
    },
    current: {
      title: "What the hands already knew",
      paragraphs: [
        "Irregularities are not flaws; they are signatures of breath and fatigue, of a loom obeyed and gently argued with. When you stand close, you meet a rhythm older than the room.",
        "Scroll through the sequence below as you would unfold a length of aso-oke: slowly, with respect for the weight of each section.",
      ],
      ctaHref: "/chronicles",
      ctaLabel: "Walk the collection",
    },
    layers: [
      { src: "/images/fabrics/img1.png", compassRotation: 0 },
      { src: "/images/fabrics/img2.png", compassRotation: 64 },
      { src: "/images/fabrics/img3.png", compassRotation: -28 },
      { src: "/images/fabrics/img4.png", compassRotation: 98 },
      { src: "/images/fabrics/img5.png", compassRotation: 122 },
    ],
    dataBlocks: [
      [
        { label: "Medium", value: "Cotton, indigo resist", position: "top-left" },
        { label: "Dimensions", value: "240cm × 120cm", position: "bottom-right" },
      ],
      [{ label: "Origin", value: "Osun region", position: "top-right" }],
      [{ label: "Period", value: "2019–2024", position: "bottom-left" }],
      [
        { label: "Condition", value: "Stable", position: "top-left" },
        { label: "Provenance", value: "Weaver cooperative", position: "bottom-right" },
      ],
      [{ label: "Technique", value: "Stitch-resist & stitch", position: "top-right" }],
    ],
  },

  furniture: {
    slug: "furniture",
    hero: {
      image: "/images/furniture/img1.png",
      imageAlt: "Furniture study — Oríkì",
      subheader: "Collection",
      title: "Furniture",
      metaLeft: ["Lagos,", "Design wing"],
      metaRight: ["Contemporary", "Limited editions"],
    },
    discovery: {
      title: "Lineage & care",
      paragraphs: [
        "These pieces treat wood and joinery as a language: quiet joints, honest grain, profiles that reference Yoruba interior life without pastiche. Furniture here is understood as something you live beside—weight, warmth, and the small sounds a chair makes when someone settles in to listen.",
        "Oríkì commissions and acquires works that age with dignity: oils from hands, sun at a window, the patina that proves a room was used with love.",
      ],
    },
    current: {
      title: "What the maker knew",
      paragraphs: [
        "Each object answers a question of posture and hospitality: how high a armrest, how deep a seat, how much air should circulate beneath a tabletop. The maker’s knowledge is practical philosophy.",
        "Move through the report layers below to see surfaces, corners, and details the way a conservator would—slowly, with attention to how material meets light.",
      ],
      ctaHref: "/chronicles",
      ctaLabel: "Walk the collection",
    },
    layers: [
      { src: "/images/furniture/img1.png", compassRotation: 0 },
      { src: "/images/furniture/img2.png", compassRotation: 84 },
      { src: "/images/furniture/img3.png", compassRotation: -30 },
      { src: "/images/furniture/img4.png", compassRotation: 105 },
      { src: "/images/furniture/img5.png", compassRotation: 130 },
    ],
    dataBlocks: [
      [
        { label: "Medium", value: "Teak & brass", position: "top-left" },
        { label: "Dimensions", value: "180cm × 45cm × 75cm", position: "bottom-right" },
      ],
      [{ label: "Origin", value: "Lagos workshop", position: "top-right" }],
      [{ label: "Period", value: "2020–2024", position: "bottom-left" }],
      [
        { label: "Condition", value: "Excellent", position: "top-left" },
        { label: "Provenance", value: "Studio commission", position: "bottom-right" },
      ],
      [{ label: "Style", value: "Contemporary African minimal", position: "top-right" }],
    ],
  },
};

export const REPORT_VARIANT_IDS = Object.keys(REPORT_VARIANTS);

/**
 * @param {string} id
 * @returns {ReportVariant}
 */
export function getReportVariant(id) {
  const config = REPORT_VARIANTS[id];
  if (!config) {
    throw new Error(
      `Unknown report variant "${id}". Expected one of: ${REPORT_VARIANT_IDS.join(", ")}`,
    );
  }
  return config;
}
